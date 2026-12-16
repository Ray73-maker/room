// 베란다(2026-12-16, 사용자: 「3면이 모두 유리인 베란다를 전 층에 설치」).
// 2·3층은 침대 방 남쪽 바깥벽에서 강 쪽으로 나온 유리 상자이고, 1층은 남쪽 유리벽(침대 방 아래 칸) 앞에 붙인 유리 상자예요.
// 1층이 들여 지어져 있어서 2층 베란다 바닥이 1층 베란다를 처마처럼 덮어요.
// 방과 사이에는 눌러 여닫는 유리 미닫이문이 있어요: 서쪽 짝이 동쪽으로 밀려 붙박이 짝과 겹쳐요.
// 3층 문은 벽 구멍과 방 쪽 문틀을 방 코드(src/world/doors.js, DOORS의 'veranda')가 만들고, 문짝과 베란다는 여기서 만들어요.
// 2층 벽 구멍은 빈 집(units.js의 'glassdoor' 구멍), 1층은 유리벽 한 칸(building.js가 비워 둬요)이 문 자리예요.
// 건물 겉과 같은 재질(shading.facade)로 그려서 햇빛과 하늘빛을 그대로 받아요. 숫자는 src/layout.js의 BUILDING.veranda에 있어요.
import { BoxGeometry, BufferAttribute, BufferGeometry, Group, Mesh, MeshBasicMaterial } from 'three';
import { createBlocks, look, MAT } from './blocks.js';
import { buildingLines } from './units.js';

const CONCRETE = 0xb4b1ab, DARK = 0x2c2d2f, WOOD = 0xb58a5c, TILE = 0xa9a69f, SASH = 0xeceae4, TRACK = 0xb9bbbd;
const ease = (t) => t * t * (3 - 2 * t);

/** 베란다 배치를 숫자로만 만들어요(three 없이 시험할 수 있어요). */
export function verandaPlan(L) {
  const B = L.BUILDING, V = B.veranda, U = B.units, clad = B.clad;
  const ln = buildingLines(L);
  const bed = L.ROOMS.bed;
  const half = (B.second + B.ground) / 2;
  const d = V.door, fr = V.frame;
  // 위층(2·3층): 침대 방 남쪽 바깥벽의 마감 면에서 강 쪽으로. 1층: 남쪽 유리벽(침대 방 아래 칸) 앞.
  const up = { x0: ln.xW, x1: ln.xStep + clad, z0: ln.zS2 + clad, z1: ln.zS2 + V.depth };
  const low = { x0: ln.gx0, x1: ln.gxStep, z0: ln.gzS2, z1: ln.gzS2 + V.depth };
  const floors = [
    { id: '3f', name: '3층', y: 0, ceil: L.CEILING_H, box: up, wall: [bed.z1, ln.zS2 + clad], door: { a0: d.a0, a1: d.a1 },
      band: { above: B.second / 2 }, doorKey: 'door.veranda.open', sideLightKey: 'light.bed-ceiling.on', frame: false },
    { id: '2f', name: '2층', y: B.second, ceil: B.second + U.ceiling, box: up, wall: [bed.z1, ln.zS2 + clad], door: { a0: d.a0, a1: d.a1 },
      band: { above: half, below: B.second / 2 }, doorKey: 'veranda.2f.door.open', sideLightKey: 'unit.2f.light.bed', frame: true },
    { id: '1f', name: '1층', y: B.ground, ceil: ln.soffit, box: low, wall: [ln.gzS2 - 0.05, ln.gzS2 + 0.06], door: { a0: ln.gx0, a1: ln.gxStep },
      band: { below: half }, doorKey: 'veranda.1f.door.open', sideLightKey: 'unit.1f.light.hall', frame: true },
  ];
  for (const F of floors) {
    const b = F.box, ground = F.id === '1f';
    const band = { ...(Number.isFinite(F.band.above) ? { above: F.band.above } : {}), ...(Number.isFinite(F.band.below) ? { below: F.band.below } : {}) };
    F.bandOf = band;
    F.head = d.head;
    F.doorZ = (F.wall[0] + F.wall[1]) / 2; // 미닫이 두 짝이 지나는 자리(벽 두께 한가운데)
    // 유리 면 셋: [이름, 축, 유리 바깥면의 자리, 바깥 쪽 부호, a0, a1]. 1층 서쪽은 화장실 탑 남쪽 벽이 끝나는 곳부터예요.
    const westFrom = ground ? ln.zS2 + clad : b.z0;
    F.sides = [
      ['west', 'z', b.x0, -1, westFrom, b.z1],
      ['south', 'x', b.z1, 1, b.x0, b.x1],
      ['east', 'z', b.x1, 1, b.z0, b.z1],
    ];
    // 디딤면: 베란다 바닥과 문 자리(벽 두께). 1층은 처마 밑(건물 기단)까지는 빈 집의 디딤면이 맡아요.
    F.surfaces = [{ x0: b.x0, x1: b.x1, z0: ground ? ln.zS2 : bed.z1, z1: b.z1, y: F.y }];
    const box = (id, x0, x1, z0, z1) => ({ id: `veranda:${F.id}:${id}`, type: 'box', x0, x1, z0, z1, ...band });
    F.shapes = [
      box('west', b.x0, b.x0 + fr, westFrom, b.z1),
      box('south', b.x0, b.x1, b.z1 - fr, b.z1),
      box('east', b.x1 - fr, b.x1, b.z0, b.z1),
    ];
    // 미닫이문: 닫히면 문 자리 전체를, 열리면 붙박이 짝이 선 동쪽 반만 막아요.
    const j = d.jamb, mid = (F.door.a0 + F.door.a1) / 2;
    F.doorShape = (open) => box('door', open ? mid - d.overlap / 2 : F.door.a0 + j, F.door.a1 - j, F.doorZ - 0.04, F.doorZ + 0.04);
  }
  return {
    floors, up, low, lines: ln,
    // 땅이 없는 자리: 1층 베란다가 선 곳(건물 기단 남쪽 끝부터)
    solid: { x0: low.x0, x1: low.x1, z0: ln.zS2, z1: low.z1 },
    // 위에서 본 테두리(지도, 나무 비키기): 위층 베란다
    footprint: [[up.x0, up.z0], [up.x1, up.z0], [up.x1, up.z1], [up.x0, up.z1]],
  };
}

/**
 * @param {object} ctx
 * @param {{ facade: import('three').Material, glass: import('three').Material }} opts
 * @returns {{ object3d: Group, surfaces: object[], solid: object, lamps: object[], footprint: number[][], update: (dt: number) => void, api: object }}
 */
export function createVeranda(ctx, { facade, glass }) {
  const L = ctx.layout, B = L.BUILDING, V = B.veranda;
  const P = verandaPlan(L), ln = P.lines;
  const d = V.door, fr = V.frame, rail = V.rail;
  const group = new Group();
  group.name = 'veranda';

  const concrete = look(MAT.concrete, CONCRETE), dark = look(MAT.metal, DARK), wood = look(MAT.wood, WOOD);
  const tile = look(MAT.tile, TILE), whiteSash = look(MAT.metal, SASH), track = look(MAT.metal, TRACK);
  const k = createBlocks();
  const panes = []; // 붙박이 유리판: [축, 자리, 바깥 쪽, a0, a1, y0, y1]
  const paneMesh = (list, name) => {
    const pos = [], nor = [], idx = [];
    for (const [axis, at, o, a0, a1, y0, y1] of list) {
      const b = pos.length / 3;
      for (const [a, y] of [[a0, y0], [a1, y0], [a1, y1], [a0, y1]]) {
        if (axis === 'x') { pos.push(a, y, at); nor.push(0, 0, o); } else { pos.push(at, y, a); nor.push(o, 0, 0); }
      }
      idx.push(b, b + 1, b + 2, b, b + 2, b + 3);
    }
    const g = new BufferGeometry();
    g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3));
    g.setAttribute('normal', new BufferAttribute(new Float32Array(nor), 3));
    g.setIndex(idx);
    const m = new Mesh(g, glass);
    m.name = name;
    m.renderOrder = 2; // 길·물결 같은 다른 반투명한 것 뒤에 그려요
    return m;
  };

  const up = P.up, low = P.low;
  const foot = B.ground - 1.2;
  // ── 판: 3층 지붕, 3층 바닥(2층 천장), 2층 바닥(1층 처마), 1층 기단
  const roofTop = L.CEILING_H + V.roof;
  k.box(up.x0, up.x1, L.CEILING_H, roofTop, up.z0, up.z1, concrete);
  k.box(up.x0 - 0.01, up.x1 + 0.01, roofTop, roofTop + 0.03, up.z0, up.z1 + 0.01, look(MAT.metal, 0x5b5d5f)); // 지붕 덮개(짙은 쇠)
  k.box(up.x0 + fr, up.x1 - fr, L.CEILING_H - 0.02, L.CEILING_H, up.z0, up.z1 - fr, wood);
  k.box(up.x0, up.x1, -V.slab, -V.floor, up.z0, up.z1, concrete);
  k.box(up.x0 + fr, up.x1 - fr, -V.slab - 0.02, -V.slab, up.z0, up.z1 - fr, wood);
  k.box(up.x0, up.x1, ln.soffit, B.second - V.floor, up.z0, up.z1, concrete);
  k.box(up.x0, up.x1, ln.soffit - 0.025, ln.soffit, up.z0, up.z1, wood); // 1층에서 올려다보이는 처마 밑면(건물 처마와 같은 나무)
  k.box(low.x0, low.x1, foot, B.ground - V.floor, ln.zS2, low.z1, concrete);

  const lamps = [];
  const updaters = [];
  const doors = {};
  const unseen = new MeshBasicMaterial({ visible: false });

  for (const F of P.floors) {
    const b = F.box, y = F.y, top = F.ceil;
    const ground = F.id === '1f';
    // 바닥 타일. 1층은 건물 기단(처마 밑)과 만나는 곳까지, 위층은 벽 마감 면까지 깔아요.
    k.box(b.x0 + (ground ? 0 : fr), b.x1 - (ground ? 0 : fr), y - V.floor, y, ground ? ln.zS2 : b.z0, b.z1 - fr, tile);
    if (ground) k.box(b.x0, b.x1, y, y + 0.004, F.wall[1], ln.zS2, tile); // 처마 밑(기단 위)에도 같은 타일을 얇게 덧깔아요

    // ── 유리 면 셋: 아래·위 가로살, 모서리와 사이 세로살(짙은 쇠), 그 사이에 바닥에서 천장까지 유리
    for (const [, axis, at, out, a0, a1] of F.sides) {
      const t0 = Math.min(at, at - out * fr), t1 = Math.max(at, at - out * fr);
      const put = (p0, p1, y0, y1) => (axis === 'x' ? k.box(p0, p1, y0, y1, t0, t1, dark) : k.box(t0, t1, y0, y1, p0, p1, dark));
      put(a0, a1, y, y + rail);
      put(a0, a1, top - rail, top);
      const n = Math.max(1, Math.round((a1 - a0) / V.bay));
      for (let i = 0; i <= n; i++) {
        const a = a0 + ((a1 - a0) * i) / n;
        put(Math.max(a0, a - fr / 2), Math.min(a1, a + fr / 2), y + rail, top - rail);
      }
      panes.push([axis, at - out * (fr / 2), out, a0, a1, y + rail, top - rail]);
    }

    // ── 미닫이 유리문
    // 3층은 방 문틀(DOOR_SPEC.jamb) 안쪽에, 2층은 여기서 만든 문틀 안쪽에 문짝이 서요. 1층은 유리벽과 같은 짙은 쇠 테예요.
    const D = F.door, j = F.frame || ground ? d.jamb : L.DOOR_SPEC?.jamb ?? d.jamb, s = d.sash, T = d.thickness;
    const sash = ground ? dark : whiteSash;
    const z0 = F.wall[0], z1 = F.wall[1], zc = F.doorZ, head = y + F.head;
    // 문지방(레일)과 바깥 쪽 문틀. 3층의 방 쪽 문틀은 방 코드가 만들었어요.
    k.box(D.a0, D.a1, y - 0.03, y + 0.003, z0, z1, track);
    if (F.frame) {
      k.box(D.a0, D.a0 + j, y, head, z0 - 0.012, z1, sash);
      k.box(D.a1 - j, D.a1, y, head, z0 - 0.012, z1, sash);
      k.box(D.a0, D.a1, head - j, head, z0 - 0.012, z1, sash);
    }
    if (ground) {
      // 1층은 유리벽 한 칸이 통째로 문이에요: 문 위는 천장(처마 밑)까지 유리 채광창으로 막아요.
      k.box(D.a0, D.a1, head, head + 0.05, zc - 0.035, zc + 0.035, dark);
      k.box(D.a0, D.a0 + 0.04, head, top, zc - 0.035, zc + 0.035, dark);
      k.box(D.a1 - 0.04, D.a1, head, top, zc - 0.035, zc + 0.035, dark);
      k.box(D.a0, D.a1, top - 0.08, top, zc - 0.035, zc + 0.035, dark);
      panes.push(['x', zc, 1, D.a0 + 0.04, D.a1 - 0.04, head + 0.05, top - 0.08]);
    }
    const w0 = D.a0 + j, w1 = D.a1 - j, mid = (w0 + w1) / 2, h0 = y + 0.004, h1 = head - j;
    const leafW = (w1 - w0) / 2 + d.overlap / 2; // 두 짝이 가운데에서 overlap만큼 겹쳐요
    // 문짝 하나: 테(흰 샷시) 네 변과 유리. kb에 x는 0..leafW, z는 가운데 0으로 만들어요.
    const leaf = (kb, list, handleAt) => {
      kb.box(0, s, h0, h1, -T / 2, T / 2, sash);
      kb.box(leafW - s, leafW, h0, h1, -T / 2, T / 2, sash);
      kb.box(s, leafW - s, h0, h0 + s, -T / 2, T / 2, sash);
      kb.box(s, leafW - s, h1 - s, h1, -T / 2, T / 2, sash);
      list.push(['x', 0, 1, s, leafW - s, h0 + s, h1 - s]);
      if (handleAt != null) {
        for (const o of [-1, 1]) kb.box(handleAt - 0.012, handleAt + 0.012, y + 0.95, y + 1.15, o * (T / 2), o * (T / 2 + 0.018), dark);
      }
    };
    // 붙박이 짝(동쪽, 바깥 쪽 레일)
    {
      const kb = createBlocks(), list = [];
      leaf(kb, list, null);
      const g = new Group();
      g.position.set(w1 - leafW, 0, zc + T / 2 + 0.004);
      g.add(new Mesh(kb.build(), facade), paneMesh(list, `${F.name} 베란다 문 유리(붙박이)`));
      g.name = `${F.name} 베란다 문 붙박이 짝`;
      group.add(g);
    }
    // 미는 짝(서쪽, 안쪽 레일): 동쪽으로 밀려 붙박이 짝 뒤에 겹쳐요.
    const slide = new Group();
    {
      const kb = createBlocks(), list = [];
      leaf(kb, list, leafW - s / 2);
      slide.add(new Mesh(kb.build(), facade), paneMesh(list, `${F.name} 베란다 문 유리`));
      slide.name = `${F.name} 베란다 문짝`;
      group.add(slide);
    }
    const travel = w1 - leafW - w0; // 다 열리면 붙박이 짝과 같은 자리
    let tNow = ctx.state?.get(F.doorKey) ? 1 : 0;
    const place = () => {
      slide.position.set(w0 + travel * ease(tNow), 0, zc - T / 2 - 0.004);
      const { id, ...shape } = F.doorShape(tNow > 0.5);
      // 움직이는 동안에는 막지 않아요(문 사이에 끼지 않게). 다 움직이면 그 자리대로 막아요.
      ctx.collision?.setDynamic?.(id, tNow === 0 || tNow === 1 ? shape : null);
    };
    place();
    // 누르는 판: 문 자리 전체(문짝 어디를 눌러도 여닫혀요)
    const hit = new Mesh(new BoxGeometry(w1 - w0, h1 - h0, T * 2 + 0.03), unseen);
    hit.position.set((w0 + w1) / 2, (h0 + h1) / 2, zc);
    hit.name = `${F.name} 베란다 문`;
    group.add(hit);
    ctx.interact?.add(hit, {
      id: `veranda.${F.id}.door`,
      label: () => (ctx.state.get(F.doorKey) ? '베란다 문 닫기' : '베란다 문 열기'),
      onUse: () => ctx.state.set(F.doorKey, !ctx.state.get(F.doorKey)),
    });
    updaters.push((dt) => {
      const target = ctx.state.get(F.doorKey) ? 1 : 0;
      if (tNow === target) return;
      tNow = tNow < target ? Math.min(target, tNow + dt / d.seconds) : Math.max(target, tNow - dt / d.seconds);
      place();
    });
    doors[F.id] = { key: F.doorKey, t: () => tNow, clear: [w0, mid - d.overlap / 2], z: zc, mid };

    // ── 부딪힘(이 층 높이에서만)
    for (const s0 of F.shapes) {
      const { id, ...shape } = s0;
      ctx.collision?.setDynamic?.(id, shape);
    }

    // ── 밤에 옆방 등이 켜져 있으면 유리문으로 새어 나오는 빛(해가 진 뒤에만 보여요)
    const lamp = { x: mid, y: y + V.spill.y, z: z1 + 0.2, radius: V.spill.radius, color: [0, 0, 0], inside: false, live: true };
    lamps.push(lamp);
    let level = 0;
    updaters.push((dt) => {
      const target = ctx.state.get(F.sideLightKey) ? 1 : 0;
      if (level !== target) level = level < target ? Math.min(target, level + dt * 3) : Math.max(target, level - dt * 3);
      for (let i = 0; i < 3; i++) lamp.color[i] = V.spill.color[i] * level;
    });
  }

  const mesh = new Mesh(k.build(), facade);
  mesh.name = 'veranda-body';
  mesh.userData.static = true;
  mesh.castShadow = true; // 지붕과 바닥판이 침대 방으로 드는 햇빛을 가려요(높은 여름 해)
  group.add(mesh);
  group.add(paneMesh(panes, 'veranda-glass'));

  return {
    object3d: group,
    surfaces: P.floors.flatMap((F) => F.surfaces),
    solid: P.solid,
    lamps,
    footprint: P.footprint,
    update(dt) { for (const u of updaters) u(dt); },
    api: { plan: P, doors },
  };
}
