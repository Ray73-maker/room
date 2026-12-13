// 창: 흰 샷시 틀, 유리, 창턱, 가로 블라인드. 블라인드 날개가 실제 그림자를 드리워요.
//
// 블라인드는 눌러서 한 칸씩 올리고 내려요(사용자가 정함. 멈추는 자리는 src/layout.js의 BLIND.stops).
//   - 날개가 걸린 부분을 누르면 한 칸 올리고, 그 아래 빈 창을 누르면 한 칸 내려요.
//   - 다 올렸으면 어디를 눌러도 내리고, 다 내렸으면 어디를 눌러도 올려요.
//   - 다 내리면 날개가 누워서 창을 가려요. 걷어 올린 날개는 아래 막대 위에 겹쳐 쌓여요.
// 상태 값: blind.<창>.raised 는 가려는 자리(올린 정도 0~1), blind.<창>.t 는 지금 움직이는 중의 값이에요.
import { Group, InstancedMesh, MathUtils, MeshBasicMaterial, Object3D, PlaneGeometry } from 'three';
import { box, wallMapper, wallsById } from './util.js';

const FRAME = 0.06;
const SLAT_PITCH = 0.0215; // 날개 사이 간격
const SLAT_WIDTH = 0.025; // 날개 폭
const SLAT_SAG = 0.0022; // 날개가 위로 볼록하게 휜 높이
const SLAT_STACKED = 0.002; // 걷어 올린 날개 한 장이 겹쳐서 차지하는 두께
const RAIL_H = 0.022; // 아래 막대 높이
const BASE_TILT_DEG = 24; // 열어 둔 날개의 기본 기울기
const TILT_BELOW = 0.12; // 올린 정도가 이보다 낮아지면 날개가 눕기 시작해요
const { clamp, lerp, smoothstep } = MathUtils;

/**
 * 날개 한 장: 실제 블라인드처럼 폭 방향으로 살짝 휜 얇은 판이에요. 휘어 있어야 날개마다 빛이 다르게 닿아서,
 * 다 내려 눕혔을 때도 밋밋한 판이 아니라 가로 줄이 있는 블라인드로 보여요.
 */
function slatGeometry(length) {
  const g = new PlaneGeometry(length, SLAT_WIDTH, 1, 6);
  g.rotateX(-Math.PI / 2); // 눕혀요(폭이 z 방향)
  const pos = g.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const u = pos.getZ(i) / (SLAT_WIDTH / 2);
    pos.setY(i, SLAT_SAG * (1 - u * u));
  }
  g.computeVertexNormals();
  return g;
}

export function create(ctx) {
  const L = ctx.layout;
  const walls = wallsById(L);
  const group = new Group();
  group.name = '창';
  const frameMat = ctx.materials.get('windowFrame');
  const hitMat = new MeshBasicMaterial({ visible: false }); // 누르는 자리만 잡는 보이지 않는 판
  const dummy = new Object3D();
  dummy.rotation.order = 'YXZ';
  const updaters = [];

  for (const w of L.WINDOWS) {
    const wall = walls[w.wall];
    const m = wallMapper(wall, w.facing);
    const b = (u0, u1, v0, v1, n0, n1, material, o) => box(group, ...m(u0, u1, v0, v1, n0, n1), material, { name: w.name, ...o });
    const mid = (w.a0 + w.a1) / 2;
    b(w.a0, w.a1, w.sill, w.sill + FRAME, 0.06, 0.17, frameMat);
    b(w.a0, w.a1, w.head - FRAME, w.head, 0.06, 0.17, frameMat);
    b(w.a0, w.a0 + FRAME, w.sill, w.head, 0.06, 0.17, frameMat);
    b(w.a1 - FRAME, w.a1, w.sill, w.head, 0.06, 0.17, frameMat);
    b(mid - 0.035, mid + 0.035, w.sill + FRAME, w.head - FRAME, 0.07, 0.15, frameMat);
    // 유리는 구석 그늘 계산에서 빼요(안 그러면 유리 전체가 그늘진 벽처럼 어두워져요).
    b(w.a0 + FRAME, w.a1 - FRAME, w.sill + FRAME, w.head - FRAME, 0.105, 0.11, ctx.materials.get('glass'), { cast: false, recv: false }).userData.noAO = true;
    // 창턱 판은 창 아래 벽 윗면보다 2 mm 높여서, 두 면이 같은 높이에서 겹쳐 깜빡이지 않게 해요.
    b(w.a0 - 0.03, w.a1 + 0.03, w.sill - 0.03, w.sill + 0.002, -0.05, 0.06, frameMat);
    if (!w.blind) continue;

    // ── 블라인드
    const keyTarget = `blind.${w.id}.raised`, keyNow = `blind.${w.id}.t`;
    const height = w.head - w.sill;
    const top = w.head - 0.045; // 맨 위 날개의 높이
    // 다 내렸을 때 걸리는 날개 수. 아래 막대는 창턱 바로 위에 놓여요.
    const lowest = 0.003 / height;
    const total = Math.floor((top - (w.sill + 0.003 + RAIL_H + 0.004)) / SLAT_PITCH) + 1;
    // 다 올리면 날개가 모두 아래 막대 위에 쌓여서 위 막대 밑에 붙어요.
    const highest = (w.head - 0.033 - (RAIL_H + total * SLAT_STACKED) - w.sill) / height;
    const limit = (raised) => clamp(raised, lowest, highest);
    const bottomY = (raised) => w.sill + height * raised;
    // 걸려 있는 날개 수: 맨 아래 날개가 쌓인 날개 더미 위에 있어야 해요.
    const hanging = (raised) => clamp(Math.floor((top + SLAT_PITCH - bottomY(raised) - RAIL_H - 0.004 - total * SLAT_STACKED) / (SLAT_PITCH - SLAT_STACKED)), 0, total);

    b(w.a0 + 0.01, w.a1 - 0.01, w.head - 0.03, w.head, 0.005, 0.04, frameMat);
    // 아래 막대와 그 위에 쌓인 날개(높이 1짜리 상자를 늘이고 옮겨요)
    const stack = b(w.a0 + 0.012, w.a1 - 0.012, 0, 1, 0.006, 0.035, frameMat, { moving: true });
    const alongX = wall.along === 'x';
    const slats = new InstancedMesh(slatGeometry(w.a1 - w.a0 - 0.024), ctx.materials.get('blindSlat'), total);
    slats.name = `${w.name} 블라인드`;
    slats.castShadow = true;
    slats.receiveShadow = true;
    const [x0, x1, , , z0, z1] = m(w.a0, w.a1, 0, 1, 0.008, 0.033);
    const baseTilt = (ctx.state.get(`blind.${w.id}.tiltDeg`) ?? w.blind.tiltDeg) + BASE_TILT_DEG;
    const tiltSign = alongX ? w.facing[2] : -w.facing[0];
    group.add(slats);

    let now = limit(ctx.state.get(keyTarget) ?? w.blind.raised);
    const place = () => {
      const n = hanging(now);
      const stackH = RAIL_H + (total - n) * SLAT_STACKED;
      stack.scale.y = stackH;
      stack.position.y = bottomY(now) + stackH / 2;
      // 거의 다 내리면 날개가 누워서 창을 가려요.
      const closing = 1 - smoothstep(now, lowest, TILT_BELOW);
      dummy.rotation.y = alongX ? 0 : Math.PI / 2;
      dummy.rotation.x = MathUtils.degToRad(lerp(baseTilt, L.BLIND.closedTiltDeg, closing)) * tiltSign;
      for (let i = 0; i < n; i++) {
        dummy.position.set((x0 + x1) / 2, top - i * SLAT_PITCH, (z0 + z1) / 2);
        dummy.updateMatrix();
        slats.setMatrixAt(i, dummy.matrix);
      }
      slats.count = n;
      slats.visible = n > 0;
      slats.instanceMatrix.needsUpdate = true;
      slats.boundingSphere = null; // 다음에 쓸 때 다시 계산돼요
      slats.boundingBox = null;
    };
    place();
    ctx.state.set(keyNow, now);

    // 누르는 자리: 창 전체를 덮는 보이지 않는 판(날개 사이 틈을 눌러도 잡히게)
    const stops = L.BLIND.stops;
    const stopIndex = () => {
      const target = ctx.state.get(keyTarget) ?? w.blind.raised;
      let best = 0;
      for (let i = 1; i < stops.length; i++) if (Math.abs(stops[i] - target) < Math.abs(stops[best] - target)) best = i;
      return best;
    };
    /** 누른 높이에 따라 갈 자리: 날개 쪽을 누르면 한 칸 위, 빈 창을 누르면 한 칸 아래 */
    const nextStop = (point) => {
      const i = stopIndex();
      if (i >= stops.length - 1) return i - 1;
      if (i <= 0) return i + 1;
      return point && point.y < bottomY(now) ? i - 1 : i + 1;
    };
    const hit = b(w.a0, w.a1, w.sill, w.head, -0.004, 0.045, hitMat, { cast: false, recv: false, moving: true });
    hit.name = `${w.name} 블라인드 누르는 자리`;
    hit.userData.noAO = true;
    ctx.interact.add(hit, {
      id: `blind.${w.id}`,
      label: ({ point } = {}) => (nextStop(point) > stopIndex() ? '블라인드 올리기' : '블라인드 내리기'),
      onUse: ({ point } = {}) => ctx.state.set(keyTarget, stops[nextStop(point)]),
    });

    let frame = 0;
    updaters.push((dt) => {
      const target = limit(ctx.state.get(keyTarget) ?? w.blind.raised);
      if (now === target) return;
      const step = dt / L.BLIND.seconds;
      now = now < target ? Math.min(target, now + step) : Math.max(target, now - step);
      place();
      ctx.state.set(keyNow, now);
      // 날개가 움직이면 창으로 드는 빛과 그림자가 달라져요.
      if (now === target) ctx.invalidate('all');
      else if (frame++ % 3 === 0) ctx.invalidate('shadows');
    });
  }
  return { object3d: group, update: (dt) => updaters.forEach((fn) => fn(dt)) };
}
