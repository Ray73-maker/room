// 벽·가구·문짝에 부딪히는 계산을 시험해요.  실행: node --test
import test from 'node:test';
import assert from 'node:assert/strict';
import * as layout from '../src/layout.js';
import { createCollision } from '../src/player/collision.js';
import { verandaPlan } from '../src/outside/veranda.js';

const { ROOMS, WALLS, DOORS, DOOR_SPEC, FURNITURE, PLAYER, T_EXT } = layout;
const R = PLAYER.radius;
const SPEED = PLAYER.walkSpeed;
const D = ROOMS.desk;
const B = ROOMS.bed;
const EXIT = DOORS.find((d) => d.id === 'exit');
const BETWEEN = DOORS.find((d) => d.id === 'between');
const wallOf = (door) => WALLS.find((w) => w.id === door.wall);

const close = (a, b, eps = 1e-6) => Math.abs(a - b) <= eps;

/** 한 방향으로 seconds초 동안 걸어요. dt는 한 프레임 길이예요. */
function walk(col, from, dir, seconds, dt = 1 / 60) {
  const len = Math.hypot(dir[0], dir[1]);
  const vx = (dir[0] / len) * SPEED;
  const vz = (dir[1] / len) * SPEED;
  let p = { x: from.x, z: from.z };
  for (let t = 0; t < seconds - 1e-9; t += dt) {
    p = col.move(p.x, p.z, p.x + vx * dt, p.z + vz * dt, R);
  }
  return p;
}

/**
 * 문짝 선분. t = 0이면 닫힌 자리(문 자리 안), 1이면 다 열린 자리예요.
 * across: 벽 두께 안에서 문짝이 놓인 깊이(0 = 벽 상자의 낮은 쪽 면, 1 = 높은 쪽 면).
 */
function leaf(door, t = 0, across = 0.5) {
  const wall = wallOf(door);
  const alongX = wall.along === 'x';
  const depth = alongX ? wall.z0 + (wall.z1 - wall.z0) * across : wall.x0 + (wall.x1 - wall.x0) * across;
  const a0 = door.a0 + DOOR_SPEC.jamb;
  const a1 = door.a1 - DOOR_SPEC.jamb;
  const hinge = door.hingeAt === 'a0' ? a0 : a1;
  const closedDir = door.hingeAt === 'a0' ? 1 : -1;
  const width = a1 - a0;
  const ang = (t * door.openDeg * Math.PI) / 180;
  // 벽을 따라가는 성분과 문이 열리는 쪽(swing) 성분
  const along = Math.cos(ang) * width * closedDir;
  const out = Math.sin(ang) * width;
  const [sx, , sz] = door.swing;
  const h = alongX ? { x: hinge, z: depth } : { x: depth, z: hinge };
  const tip = alongX
    ? { x: hinge + along + sx * out, z: depth + sz * out }
    : { x: depth + sx * out, z: hinge + along + sz * out };
  return { type: 'segment', x0: h.x, z0: h.z, x1: tip.x, z1: tip.z, thickness: DOOR_SPEC.leafThickness };
}

/** 사람 중심이 건물 안(두 방, 또는 문 자리)에 있는지 */
function insideBuilding(p) {
  const inRect = (r) => p.x >= r.x0 && p.x <= r.x1 && p.z >= r.z0 && p.z <= r.z1;
  if (inRect(D) || inRect(B)) return true;
  return DOORS.some((door) => {
    const w = wallOf(door);
    return w.along === 'x'
      ? inRect({ x0: door.a0, x1: door.a1, z0: w.z0, z1: w.z1 })
      : inRect({ x0: w.x0, x1: w.x1, z0: door.a0, z1: door.a1 });
  });
}

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

test('시작 자리는 비어 있고, 막힌 자리에서 출발해도 첫걸음에 빠져나와요', () => {
  const col = createCollision(layout);
  assert.ok(col.isFree(PLAYER.start.x, PLAYER.start.z, R));
  // 화면 찍는 자리는 책상 위처럼 서 있을 수 없는 곳일 수도 있어요. 거기서 걷기 시작해도 괜찮아야 해요.
  for (const spot of layout.CAPTURE_SPOTS) {
    if (spot.outside) continue; // 건물 밖·계단실 자리
    const [x, , z] = spot.pos;
    const p = col.move(x, z, x + 0.01, z, R);
    assert.ok(col.isFree(p.x, p.z, R) && insideBuilding(p), `${spot.id}: (${p.x}, ${p.z})`);
    assert.ok(Math.hypot(p.x - x, p.z - z) < 0.6, `${spot.id}: 너무 멀리 옮겨졌어요`);
  }
});

test('책상 방의 네 벽으로 걸어가면 벽 앞에서 멈춰요', () => {
  const col = createCollision(layout);
  for (const dt of [1 / 60, 1 / 20, 0.25]) {
    // 북쪽 벽 앞(x 1.9~3.3)에는 주방이 있어서 그 앞면에서 멈춰요(2026-12-16).
    const north = walk(col, { x: 2.6, z: 1.5 }, [0, -1], 4, dt);
    assert.ok(close(north.z, FURNITURE.kitchen.z1 + R), `북쪽 주방 앞 dt=${dt}: z=${north.z}`);
    assert.ok(close(north.x, 2.6));

    const east = walk(col, { x: 3.0, z: 1.0 }, [1, 0], 4, dt);
    assert.ok(close(east.x, D.x1 - R), `동쪽 벽 dt=${dt}: x=${east.x}`);

    const south = walk(col, { x: 1.0, z: 3.0 }, [0, 1], 4, dt);
    assert.ok(close(south.z, D.z1 - R), `남쪽 벽 dt=${dt}: z=${south.z}`);

    const west = walk(col, { x: 1.0, z: 1.5 }, [-1, 0], 4, dt);
    assert.ok(close(west.x, D.x0 + R), `사이 벽 dt=${dt}: x=${west.x}`);
  }
});

test('침대 방의 네 벽으로 걸어가면 벽이나 그 앞 가구에서 멈춰요', () => {
  const col = createCollision(layout);
  for (const dt of [1 / 60, 1 / 20, 0.25]) {
    const west = walk(col, { x: -1.6, z: 3.0 }, [-1, 0], 4, dt);
    assert.ok(close(west.x, B.x0 + R), `서쪽 벽 dt=${dt}: x=${west.x}`);

    // 빨래 건조대는 들어 옮기는 물건이라(src/furniture/dryingRack.js가 자리를 알려 줘요) 고정 장애물에 없어요.
    // 남쪽 벽에는 베란다 문(2026-12-16)이 나 있어요. 문 서쪽의 벽 앞에서는 벽에서 멈춰요.
    const VD = DOORS.find((d) => d.id === 'veranda');
    const south = walk(col, { x: B.x0 + R + 0.01, z: 3.0 }, [0, 1], 4, dt);
    assert.ok(close(south.z, B.z1 - R), `남쪽 벽 dt=${dt}: z=${south.z}`);
    // 닫힌 베란다 문(유리 미닫이, src/outside/veranda.js가 넣어요) 앞에서 멈추고, 열면 서쪽 반으로 지나가요.
    const V3 = verandaPlan(layout).floors.find((f) => f.id === '3f');
    const shut = createCollision(layout);
    { const { id, ...shape } = V3.doorShape(false); shut.setDynamic(id, shape); }
    const atDoor = walk(shut, { x: (VD.a0 + VD.a1) / 2, z: 3.0 }, [0, 1], 4, dt);
    assert.ok(atDoor.z < B.z1 + T_EXT / 2 && atDoor.z > B.z1 - R - 0.2, `닫힌 베란다 문 dt=${dt}: z=${atDoor.z}`);
    const opened = createCollision(layout);
    { const { id, ...shape } = V3.doorShape(true); opened.setDynamic(id, shape); }
    const through = walk(opened, { x: VD.a0 + 0.45, z: 3.0 }, [0, 1], 3, dt);
    assert.ok(through.z > B.z1 + T_EXT, `열린 베란다 문 dt=${dt}: z=${through.z}`);
    const fixedHalf = walk(opened, { x: VD.a1 - 0.45, z: 3.0 }, [0, 1], 3, dt);
    assert.ok(fixedHalf.z < B.z1 + T_EXT / 2, `붙박이 짝 dt=${dt}: z=${fixedHalf.z}`);
    // 건조대를 벽에 기대어 세워 놓으면 그 앞에서 멈춰요.
    const K = layout.HOUSEHOLD.dryingRack;
    const spot = { x: -1.42, z: 4.4 };
    const placed = createCollision(layout);
    placed.setDynamic('dryingRack', { type: 'segment', thickness: K.leanDepth, above: -0.5, below: 1.2,
      x0: spot.x - K.w / 2, z0: spot.z + K.leanDepth / 2, x1: spot.x + K.w / 2, z1: spot.z + K.leanDepth / 2 });
    const rack = walk(placed, { x: spot.x, z: 3.0 }, [0, 1], 4, dt);
    assert.ok(close(rack.z, spot.z - R), `건조대 dt=${dt}: z=${rack.z}`);

    // 남쪽으로 더 나온 부분의 동쪽 벽
    const east = walk(col, { x: -1.6, z: 4.35 }, [1, 0], 4, dt);
    assert.ok(close(east.x, B.x1 - R), `동쪽 벽 dt=${dt}: x=${east.x}`);

    // 북쪽 벽은 침대가 가리고 있어서 침대 옆면에서 멈춰요.
    const north = walk(col, { x: -2.0, z: 3.0 }, [0, -1], 4, dt);
    assert.ok(close(north.z, FURNITURE.bed.z1 + R), `침대 dt=${dt}: z=${north.z}`);
    assert.ok(north.z >= B.z0 + R);
  }
});

test('사이 문: 문짝이 막지 않으면 지나가고, 닫힌 문짝이 있으면 못 지나가요', () => {
  const doorZ = (BETWEEN.a0 + BETWEEN.a1) / 2;
  const from = { x: 1.2, z: doorZ };

  // 문짝이 아예 없을 때
  let col = createCollision(layout);
  let p = walk(col, from, [-1, 0], 3);
  assert.ok(p.x < B.x1 - 0.5, `문짝 없음: x=${p.x}`);
  assert.ok(col.isFree(p.x, p.z, R));

  // 다 열린 문짝이 침대 방 쪽으로 서 있을 때 (비스듬히 들어가도 지나가요)
  for (const across of [0, 0.5, 1]) {
    col = createCollision(layout);
    col.setDynamic('door.between', leaf(BETWEEN, 1, across));
    p = walk(col, from, [-1, 0], 3);
    assert.ok(p.x < B.x1 - 0.5, `열린 문짝(across=${across}): x=${p.x}`);
    p = walk(col, { x: 1.0, z: 2.2 }, [-1, 0.45], 4);
    assert.ok(p.x < B.x1 - 0.3, `비스듬히(across=${across}): x=${p.x}`);
    // 침대 방에서 책상 방으로도 지나가요.
    p = walk(col, { x: -1.5, z: doorZ - 0.1 }, [1, 0], 3);
    assert.ok(p.x > D.x0 + 0.5, `돌아오기(across=${across}): x=${p.x}`);
  }

  // 닫힌 문짝: 양쪽에서 모두 막혀요. 프레임이 길어도 뚫지 못해요.
  for (const across of [0, 0.5, 1]) {
    const shape = leaf(BETWEEN, 0, across);
    for (const dt of [1 / 60, 0.1, 0.25]) {
      col = createCollision(layout);
      col.setDynamic('door.between', shape);
      p = walk(col, from, [-1, 0], 3, dt);
      assert.ok(close(p.x, shape.x0 + shape.thickness / 2 + R), `닫힘 dt=${dt} across=${across}: x=${p.x}`);
      p = walk(col, { x: -1.5, z: doorZ }, [1, 0], 3, dt);
      assert.ok(close(p.x, shape.x0 - shape.thickness / 2 - R), `닫힘(반대쪽) dt=${dt}: x=${p.x}`);
    }
  }

  // 문짝을 지우면 다시 지나가요.
  col = createCollision(layout);
  col.setDynamic('door.between', leaf(BETWEEN, 0));
  col.setDynamic('door.between', null);
  p = walk(col, from, [-1, 0], 3);
  assert.ok(p.x < B.x1 - 0.5);
});

test('나가는 문: 닫힌 문짝이 있으면 못 나가요', () => {
  const doorX = (EXIT.a0 + EXIT.a1) / 2;
  const from = { x: doorX, z: 1.0 };

  // 잠긴 문 뒤 막음판을 끄고 문짝만으로 시험해요.
  for (const across of [0, 0.5, 1]) {
    const shape = leaf(EXIT, 0, across);
    for (const dt of [1 / 60, 0.1, 0.25]) {
      const col = createCollision(layout, { guardLocked: false });
      col.setDynamic('door.exit', shape);
      const p = walk(col, from, [0, -1], 4, dt);
      assert.ok(close(p.z, shape.z0 + shape.thickness / 2 + R), `across=${across} dt=${dt}: z=${p.z}`);
      assert.ok(insideBuilding(p));
    }
  }

  // 막음판도 문짝도 없으면 문 자리는 뚫려 있어요(벽 조각이 문 자리를 비워 두었다는 뜻).
  const open = createCollision(layout, { guardLocked: false });
  assert.ok(walk(open, from, [0, -1], 4).z < -T_EXT - 1);

  // 잠긴 바깥문은 문짝이 등록되지 않았어도 건물 밖으로 못 나가요(지금 현관문은 풀려 있어서, 잠근 사본으로 시험해요).
  const lockedLayout = { ...layout, DOORS: layout.DOORS.map((d) => (d.id === 'exit' ? { ...d, locked: true } : d)) };
  const guarded = createCollision(lockedLayout);
  for (const dt of [1 / 60, 0.25]) {
    const p = walk(guarded, from, [0, -1], 4, dt);
    assert.ok(p.z > -T_EXT && insideBuilding(p), `막음판 dt=${dt}: z=${p.z}`);
  }
});

test('가구는 지나갈 수 없어요', () => {
  const col = createCollision(layout);
  const { desk, chair, wardrobe, bookshelf, bed } = FURNITURE;

  for (const [name, f] of Object.entries({ desk, wardrobe, bookshelf, bed })) {
    const cx = (f.x0 + f.x1) / 2;
    const cz = (f.z0 + f.z1) / 2;
    assert.equal(col.isFree(cx, cz, R), false, `${name} 한가운데`);
    assert.equal(col.isFree(f.x0 - R + 0.01, cz, R), false, `${name} 옆면에 겹친 자리`);
    const out = col.resolve(cx, cz, R);
    assert.ok(col.isFree(out.x, out.z, R), `${name}에서 밀려난 자리`);
  }
  assert.equal(col.isFree(chair.x, chair.z, R), false);
  assert.equal(col.isFree(chair.x - chair.radius - R + 0.01, chair.z, R), false);
  assert.ok(col.isFree(chair.x - chair.radius - R - 0.01, chair.z, R));

  // 책상: 북쪽에서 걸어가면 책상 앞에서 멈춰요.
  let p = walk(col, { x: 3.0, z: 1.2 }, [0, 1], 4);
  assert.ok(close(p.z, desk.z0 - R), `책상: z=${p.z}`);

  // 의자(원): 서쪽에서 똑바로 걸어가면 의자 앞에서 멈춰요.
  p = walk(col, { x: 1.0, z: chair.z }, [1, 0], 4);
  assert.ok(close(p.x, chair.x - chair.radius - R, 1e-4), `의자: x=${p.x}`);

  // 옷장과 책장: 서쪽에서 걸어가면 앞면에서 멈춰요.
  p = walk(col, { x: -2.0, z: 2.0 }, [1, 0], 4);
  assert.ok(close(p.x, wardrobe.x0 - R), `옷장: x=${p.x}`);
  p = walk(col, { x: -2.0, z: 1.3 }, [1, 0], 4);
  assert.ok(close(p.x, bookshelf.x0 - R), `책장: x=${p.x}`);

  // 침대와 책장 사이 좁은 틈(0.25 m)에는 들어가지 못하고, 그 앞에서 떨림 없이 서 있어요.
  p = walk(col, { x: -0.82, z: 3.0 }, [0, -1], 4);
  assert.ok(p.z > bed.z1, `틈: z=${p.z}`);
  const again = col.move(p.x, p.z, p.x, p.z - SPEED / 60, R);
  assert.ok(close(again.x, p.x, 1e-5) && close(again.z, p.z, 1e-5), '틈 앞에서 떨려요');
});

test('벽에 비스듬히 걸어가면 벽을 따라 미끄러지고, 벽과 나란한 움직임은 그대로예요', () => {
  const col = createCollision(layout);
  // 북동쪽으로 45° 걸어요. 주방 앞면(북쪽 벽 앞)에 닿은 뒤에는 동쪽 성분만 남아요.
  for (const dt of [1 / 120, 1 / 60, 1 / 24]) {
    const start = { x: 2.0, z: FURNITURE.kitchen.z1 + R };
    const seconds = 1;
    const p = walk(col, start, [1, -1], seconds, dt);
    const frames = Math.ceil((seconds - 1e-9) / dt);
    assert.ok(close(p.z, FURNITURE.kitchen.z1 + R), `주방에 붙어 있어요 dt=${dt}`);
    assert.ok(close(p.x - start.x, SPEED * Math.SQRT1_2 * dt * frames, 1e-6), `dt=${dt}: 이동 ${p.x - start.x}`);
  }

  // 벽에 붙은 채 벽과 나란히 걸으면 속도가 줄지 않아요.
  const along = walk(col, { x: D.x0 + R, z: 0.6 }, [0, 1], 1);
  assert.ok(close(along.z - 0.6, SPEED, 1e-6));
  assert.ok(close(along.x, D.x0 + R));

  // 서로 붙어 있는 책장과 옷장 앞면을 따라 걸어도 이음매에 걸리지 않아요.
  const seam = walk(col, { x: FURNITURE.wardrobe.x0 - R, z: 2.4 }, [0.2, -1], 0.6);
  assert.ok(close(seam.x, FURNITURE.wardrobe.x0 - R));
  assert.ok(close(2.4 - seam.z, (SPEED * 0.6) / Math.hypot(0.2, 1), 1e-6), `이음매: ${2.4 - seam.z}`);
});

test('구석에 갇히거나 튕겨 나오지 않아요', () => {
  const col = createCollision(layout);
  const corners = [
    { name: '냉장고와 동쪽 벽', from: { x: 3.0, z: 1.1 }, dir: [1, -1], at: { x: D.x1 - R, z: FURNITURE.fridge.z1 + R } },
    { name: '신발장과 북쪽 벽', from: { x: 0.9, z: 1.2 }, dir: [-1, -1.7], at: { x: FURNITURE.shoeCabinet.x1 + R, z: D.z0 + R } },
    { name: '책상과 동쪽 벽', from: { x: 3.0, z: 1.5 }, dir: [1.4, 1], at: { x: D.x1 - R, z: FURNITURE.desk.z0 - R } },
    { name: '침대 방 남서', from: { x: -2.2, z: 4.0 }, dir: [-1.3, 1], at: { x: B.x0 + R, z: B.z1 - R } },
    { name: '침대 방 남동', from: { x: -0.9, z: 4.2 }, dir: [1, 1], at: { x: B.x1 - R, z: B.z1 - R } },
  ];
  for (const c of corners) {
    for (const dt of [1 / 60, 0.1]) {
      const p = walk(col, c.from, c.dir, 3, dt);
      assert.ok(close(p.x, c.at.x) && close(p.z, c.at.z), `${c.name} dt=${dt}: (${p.x}, ${p.z})`);

      // 계속 밀어도 그 자리에 가만히 있어요(떨림 없음).
      let q = p;
      for (let i = 0; i < 120; i++) {
        const next = walk(col, q, c.dir, dt, dt);
        assert.ok(close(next.x, p.x, 1e-9) && close(next.z, p.z, 1e-9), `${c.name}: 구석에서 떨려요`);
        q = next;
      }

      // 한쪽 벽을 따라 바로 걸어 나올 수 있어요.
      const awayX = walk(col, q, [-Math.sign(c.dir[0]), 0], 0.5, dt);
      assert.ok(close(Math.abs(awayX.x - q.x), SPEED * 0.5, 1e-6), `${c.name}: x로 못 나와요`);
      assert.ok(close(awayX.z, q.z));
      const awayZ = walk(col, q, [0, -Math.sign(c.dir[1])], 0.5, dt);
      assert.ok(close(Math.abs(awayZ.z - q.z), SPEED * 0.5, 1e-6), `${c.name}: z로 못 나와요`);
      assert.ok(close(awayZ.x, q.x));
    }
  }
});

test('어느 쪽으로 계속 밀어도 막힌 자리에서는 가만히 서 있어요(떨림 없음)', () => {
  // 여러 자리에서 여러 방향으로 오래 걸은 뒤를 봐요. 아직 미끄러지는 중이면 방향이 뒤집히지 않아야 하고,
  // 더 나아가지 못하는 상태라면 한 프레임도 움직이지 않아야 해요.
  const starts = [
    { x: 0.8, z: 3.2 }, // 사이 문 앞
    { x: 2.6, z: 1.6 }, // 책상 앞
    { x: 2.4, z: 3.35 }, // 책상과 남쪽 벽 사이(의자 옆)
    { x: 1.0, z: 0.6 }, // 나가는 문 앞
    { x: -0.5, z: 3.3 }, // 사이 문 안쪽
    { x: -0.82, z: 2.9 }, // 옷장 모서리 앞
    { x: -1.6, z: 1.6 }, // 침대 앞
    { x: -0.9, z: 4.3 }, // 침대 방 남쪽
  ];
  const doorStates = [null, 0, 0.5, 1];
  for (const doorT of doorStates) {
    const col = createCollision(layout);
    col.setDynamic('door.exit', leaf(EXIT, 0));
    if (doorT != null) col.setDynamic('door.between', leaf(BETWEEN, doorT));
    for (const from of starts) {
      if (!col.isFree(from.x, from.z, R)) continue;
      for (let k = 0; k < 24; k++) {
        const a = (k / 24) * Math.PI * 2 + 0.05;
        const dir = [Math.cos(a), Math.sin(a)];
        for (const dt of [1 / 60, 1 / 20]) {
          let p = walk(col, from, dir, 6, dt);
          const first = p;
          let path = 0;
          let prev = null;
          const where = `문=${doorT} 출발=(${from.x}, ${from.z}) 방향=${k} dt=${dt.toFixed(3)}`;
          for (let i = 0; i < 61; i++) {
            const q = walk(col, p, dir, dt, dt);
            const d = [q.x - p.x, q.z - p.z];
            path += Math.hypot(d[0], d[1]);
            // 벽을 따라 미끄러지는 중이라면 방향이 뒤집히는 일은 없어요. 뒤집히면 떨리는 거예요.
            // 1마이크로미터보다 작은 되돌아감은 계산 오차라서 눈에 보이지 않아요. 그보다 큰 것만 떨림으로 봐요.
            const tiny = Math.hypot(d[0], d[1]) < 1e-6 || Math.hypot(prev?.[0] ?? 0, prev?.[1] ?? 0) < 1e-6;
            if (prev && !tiny) assert.ok(d[0] * prev[0] + d[1] * prev[1] >= -1e-12, `왔다 갔다 해요: ${where} (${q.x}, ${q.z}) 크기 ${Math.hypot(d[0], d[1]).toExponential(2)} m`);
            prev = d;
            p = q;
          }
          const net = Math.hypot(p.x - first.x, p.z - first.z);
          if (net < 1e-4) assert.ok(path < 1e-6, `막힌 자리에서 떨려요(${path}): ${where} (${p.x}, ${p.z})`);
        }
      }
    }
  }
});

test('resolve는 어디에서 불러도 장애물 밖의 자리를 돌려줘요', () => {
  const col = createCollision(layout);
  col.setDynamic('door.exit', leaf(EXIT, 0));
  col.setDynamic('door.between', leaf(BETWEEN, 0.35));
  const rnd = mulberry32(7);
  for (let i = 0; i < 4000; i++) {
    const x = B.x0 - 0.5 + rnd() * (D.x1 - B.x0 + 1);
    const z = -0.5 + rnd() * (B.z1 + 1);
    const p = col.resolve(x, z, R);
    assert.ok(Number.isFinite(p.x) && Number.isFinite(p.z));
    assert.ok(col.isFree(p.x, p.z, R), `(${x}, ${z}) -> (${p.x}, ${p.z})`);
    // 이미 빈자리였다면 그대로예요.
    if (col.isFree(x, z, R)) assert.ok(close(p.x, x, 1e-6) && close(p.z, z, 1e-6));
  }
});

test('잘못된 모양을 등록하면 바로 알려 줘요', () => {
  const col = createCollision(layout);
  assert.throws(() => col.setDynamic('x', { type: 'segment', x0: 0, z0: 0 }), TypeError);
  assert.throws(() => col.setDynamic('x', { type: 'blob' }), TypeError);
  assert.doesNotThrow(() => col.setDynamic('x', null));
});

test('아무렇게나 수천 걸음을 걸어도 장애물 안이나 건물 밖에 서지 않아요', () => {
  const frames = [1 / 120, 1 / 60, 1 / 30, 0.1, 0.25];
  for (const guardLocked of [true, false]) {
    for (const seed of [1, 2, 3, 4]) {
      const rnd = mulberry32(seed * 7919);
      const col = createCollision(layout, { guardLocked });
      col.setDynamic('door.exit', leaf(EXIT, 0));
      col.setDynamic('door.between', leaf(BETWEEN, 1));
      // 화장실 문(2026-12-16)은 닫아 둬요. 문짝과 화장실 벽은 실제로는 src/outside/bath.js가 넣어요.
      const bathDoor = DOORS.find((d) => d.id === 'bath');
      if (bathDoor) col.setDynamic('door.bath', leaf(bathDoor, 0));
      // 베란다 문(2026-12-16)도 닫아 둬요. 문짝과 베란다 유리는 실제로는 src/outside/veranda.js가 넣어요.
      { const { id, ...shape } = verandaPlan(layout).floors.find((f) => f.id === '3f').doorShape(false); col.setDynamic(id, shape); }

      let p = { x: PLAYER.start.x, z: PLAYER.start.z };
      let angle = rnd() * Math.PI * 2;
      let dt = 1 / 60;
      let doorT = 1;
      let doorGoal = 1;
      const visited = { desk: false, bed: false };

      for (let step = 0; step < 6000; step++) {
        if (step % 12 === 0) {
          angle = rnd() < 0.3 ? rnd() * Math.PI * 2 : angle + (rnd() - 0.5) * 1.6;
          dt = frames[Math.floor(rnd() * frames.length)];
        }
        // 사이 문이 가끔 여닫혀요. 사람이 문 자리에 서 있어도 움직여요.
        if (step % 400 === 0) doorGoal = rnd() < 0.3 ? 0 : 1;
        if (doorT !== doorGoal) {
          doorT = Math.max(0, Math.min(1, doorT + Math.sign(doorGoal - doorT) * dt * 1.6));
          col.setDynamic('door.between', leaf(BETWEEN, doorT));
        }

        const dist = SPEED * dt;
        p = col.move(p.x, p.z, p.x + Math.cos(angle) * dist, p.z + Math.sin(angle) * dist, R);

        const where = `seed=${seed} step=${step} (${p.x.toFixed(4)}, ${p.z.toFixed(4)})`;
        assert.ok(Number.isFinite(p.x) && Number.isFinite(p.z), where);
        assert.ok(col.isFree(p.x, p.z, R), `장애물 안: ${where}`);
        assert.ok(insideBuilding(p), `건물 밖: ${where}`);
        if (p.x > D.x0) visited.desk = true;
        if (p.x < B.x1) visited.bed = true;
      }
      // 걸음이 실제로 두 방을 모두 돌아다녔는지 확인해요.
      assert.ok(visited.desk && visited.bed, `seed=${seed}: 두 방을 다 돌지 못했어요`);
    }
  }
});

test('침대: 바닥에서는 막히고, 뛰어서 발이 올라가 있으면 지나가 그 위에 설 수 있어요', () => {
  const c = createCollision(layout);
  const bed = layout.FURNITURE.bed;
  const mx = (bed.x0 + bed.x1) / 2, mz = (bed.z0 + bed.z1) / 2;
  // 바닥에 선 채로는 침대 한가운데에 설 수 없어요.
  assert.equal(c.isFree(mx, mz, layout.PLAYER.radius, 0.06), false);
  // 발이 0.2 m 떠 있고 무릎을 끌어올리면(0.3 m) 침대(0.5 m)를 막지 않아요.
  assert.equal(c.isFree(mx, mz, layout.PLAYER.radius, 0.5), true);
  // 발밑 높이: 침대 위는 침대 윗면, 침대 밖은 바닥이에요. 디딜 수 있는 높이보다 높은 윗면은 디디지 않아요.
  assert.equal(c.groundAt(mx, mz, 0.56), bed.h);
  assert.equal(c.groundAt(mx, mz, 0.06), 0);
  assert.equal(c.groundAt(bed.x1 + 0.3, mz, 0.56), 0);
  // 책상(0.73 m)은 점프로 닿지 않아요(발 0.4 + 0.3 = 0.7).
  const desk = layout.FURNITURE.desk;
  assert.equal(c.groundAt((desk.x0 + desk.x1) / 2, (desk.z0 + desk.z1) / 2, 0.7), 0);
});

test('건물 밖: 땅과 계단실 바닥에 서고, 물에는 못 들어가요', () => {
  const col = createCollision(layout);
  assert.equal(col.inside(1, 1), true);
  assert.equal(col.inside(1, -1), false);
  // 바깥 땅을 받기 전에는 건물 밖에 설 수 없어요.
  assert.equal(col.canStand(1, -1), false);
  assert.equal(col.groundAt(1, 1), 0);
  // 땅은 -5.5, z < -40은 물. 계단실(x 0~2, z -6~-0.2) 안은 땅 대신 층마다 바닥판이 있어요.
  col.setOutside({
    terrain: () => -5.5,
    dry: (x, z) => z > -40,
    surfaces: [
      { x0: 0, x1: 2, z0: -2, z1: -0.2, y: 0 }, // 3층 계단참
      { x0: 0, x1: 2, z0: -2, z1: -0.2, y: -2.66 }, // 2층 계단참(같은 자리, 아래층)
      { x0: 0, x1: 1, z0: -6, z1: -2, h: (x, z) => -2.66 * ((-2 - z) / 4) }, // 비탈(계단)
    ],
    solids: [{ x0: 0, x1: 2, z0: -6, z1: -0.2 }],
  });
  assert.equal(col.canStand(5, -1), true);
  assert.equal(col.canStand(5, -50), false, '물');
  assert.ok(close(col.groundAt(5, -2, 0), -5.5), '땅');
  // 겹친 층: 발 높이 아래에서 가장 높은 바닥을 골라요.
  assert.ok(close(col.groundAt(1, -1, 0.06), 0), '3층 계단참');
  assert.ok(close(col.groundAt(1, -1, -2.6), -2.66), '2층 계단참');
  assert.equal(col.groundAt(1, -1, -3), -Infinity, '계단실 안에서는 땅이 아니라 바닥판만 디뎌요');
  assert.ok(close(col.groundAt(0.5, -4, 0.06), -1.33), '계단 중간');
  assert.equal(col.groundAt(1.5, -4, 0.06), -Infinity, '바닥판이 없는 곳(난간 너머)');
  assert.equal(col.groundAt(1, 1), 0, '건물 안은 늘 방 바닥');
});

test('층이 겹쳐요: 방(3층)의 벽과 가구는 3층 높이에서만 막고, 아래층 빈 집은 그 층에서만 막아요', async () => {
  const { unitPlan } = await import('../src/outside/units.js');
  const col = createCollision(layout);
  const plan = unitPlan(layout);
  col.setOutside({ surfaces: plan.floors.flatMap((F) => F.surfaces) });
  for (const F of plan.floors) for (const { id, ...shape } of F.shapes) col.setDynamic(id, shape);
  const y2 = layout.BUILDING.second, y1 = layout.BUILDING.ground;
  const desk = FURNITURE.desk, cx = (desk.x0 + desk.x1) / 2, cz = (desk.z0 + desk.z1) / 2;
  // 책상 자리: 3층에서는 막히고(높이를 안 줘도 방 높이로 봐요), 2층·1층에서는 비어 있어요.
  assert.equal(col.isFree(cx, cz, R, 0.06), false);
  assert.equal(col.isFree(cx, cz, R), false);
  assert.equal(col.isFree(cx, cz, R, y2 + 0.06), true);
  assert.equal(col.isFree(cx, cz, R, y1 + 0.06), true);
  // 발밑: 같은 자리라도 발 높이에 따라 그 층 바닥을 디뎌요.
  assert.equal(col.groundAt(1, 1, 0.06), 0);
  assert.ok(close(col.groundAt(1, 1, y2 + 0.06), y2));
  assert.ok(close(col.groundAt(1, 1, y1 + 0.06), y1));
  // 2층 현관문 자리(북쪽 벽의 문 구멍)는 2층에서 지나갈 수 있고, 그 옆 벽은 막혀요. 바깥벽 밖으로는 못 나가요.
  const mid = (EXIT.a0 + EXIT.a1) / 2;
  assert.equal(col.isFree(mid, -T_EXT / 2, R, y2 + 0.06), true);
  assert.equal(col.isFree(EXIT.a1 + 0.4, -T_EXT / 2, R, y2 + 0.06), false);
  const out = walk(col, { x: 2, z: 2 }, [1, 0], 6);
  assert.ok(out.x < D.x1 - R + 1e-3, '3층에서 동쪽 벽을 뚫었어요');
  let p = { x: 2, z: 2 };
  for (let i = 0; i < 400; i++) p = col.move(p.x, p.z, p.x + 0.03, p.z, R, y2 + 0.06);
  assert.ok(p.x < D.x1 - R + 1e-3, `2층에서 동쪽 벽을 뚫었어요 (${p.x})`);
  // 1층: 남쪽 유리벽에서 멈춰요(처마 밑으로 그냥 걸어 나가지 못해요).
  p = { x: 2, z: 2 };
  for (let i = 0; i < 400; i++) p = col.move(p.x, p.z, p.x, p.z + 0.03, R, y1 + 0.06);
  assert.ok(p.z < plan.lines.gzS1 - R + 0.07, `1층 유리벽을 뚫었어요 (${p.z})`);
});
