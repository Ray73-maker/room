// 방이 든 건물의 겉모습(2026-12-14, 사용자가 고른 참고 사진 4번): 회색 노출 콘크리트, 세로 나무 살(루버),
// 1층을 들여 지어 2층이 처마처럼 나오고, 그 밑면은 나무에 매입등이에요. 저녁에는 따뜻한 등과 아래층 창에 불이 켜져요.
// 방(3층)의 바깥벽 위에는 얇은 콘크리트 마감을 덧대고(방 안은 그대로예요), 2층과 1층은 겉만 있어요(들어갈 수 없어요).
// 치수는 src/layout.js의 BUILDING과 방·벽·창 배치에서 가져와요.
import { Group, Mesh } from 'three';
import { createBlocks, look, MAT } from './blocks.js';

const CONCRETE = 0x8e8c87;
const WOOD = 0x9a5f35;
const DARK = 0x2a2c2e;
const GLASS = 0x2f2b27;

/** @returns {{ object3d: Group, lamps: object[] }} */
export function createBuilding(ctx, { material }) {
  const L = ctx.layout;
  const B = L.BUILDING;
  const C = B.core;
  const D = L.ROOMS.desk, R = L.ROOMS.bed;
  const e = L.T_EXT, clad = B.clad, inset = B.groundInset;
  const xW = R.x0 - e, xE = D.x1 + e, zN = (D.z0 ?? 0) - e, zS1 = D.z1 + e, zS2 = R.z1 + e;
  const xStep = -L.T_PART + e; // 침대 방이 남쪽으로 더 나온 곳의 동쪽 면
  const soffit = B.second - B.slab; // 2층 바닥판 밑면(처마 밑)
  const foot = B.ground - 1.2; // 땅속까지(땅이 기울어도 뜨지 않게)
  const parapetTop = B.roofTop + B.parapet;
  const ceilTop = L.CEILING_H;

  const concrete = look(MAT.concrete, CONCRETE);
  const wood = look(MAT.wood, WOOD);
  const dark = look(MAT.metal, DARK);
  const glass = look(MAT.glass, GLASS);
  const paving = look(MAT.concrete, 0xa19e98);
  const lampLook = look(MAT.lamp, 0xfff2da);
  const k = createBlocks();
  const lamps = [];

  // 방 창(3층)은 마감에 구멍만 내요. 창 자체는 src/world/windows.js가 그려요.
  const roomWin = (wallId) => (L.WINDOWS ?? []).filter((w) => w.wall === wallId).map((w) => ({ a0: w.a0, a1: w.a1, y0: w.sill, y1: w.head }));
  const f2 = (a0, a1) => ({ a0, a1, y0: B.second + 0.75, y1: B.second + 1.85, glass: true }); // 2층 가로로 긴 창
  const g1 = (a0, a1) => ({ a0, a1, y0: B.ground + 0.75, y1: B.ground + 1.85, glass: true }); // 1층 창

  // 면: axis(뻗은 축), at(바깥벽 면), out(바깥 방향), a0..a1, inset(1층을 들였는지), ground(1층 띠의 범위)
  const faces = [
    { axis: 'x', at: zN, out: -1, a0: xW - clad, a1: C.x0, ground: [xW + inset, C.x0], holes: [f2(-2.5, -0.9), g1(-2.2, -0.9)] },
    { axis: 'x', at: zN, out: -1, a0: C.x1, a1: xE + clad, ground: [C.x1, xE + clad], holes: [f2(3.0, 3.8)] },
    { axis: 'z', at: xE, out: 1, a0: zN - clad, a1: zS1 + clad, ground: [zN - clad, zS1 - inset], holes: [f2(1.0, 2.6), g1(1.2, 2.8)] },
    { axis: 'x', at: zS1, out: 1, a0: xStep + clad, a1: xE + clad, inset: true, holes: [...roomWin('desk-south'), f2(0.5, 3.7)] },
    { axis: 'z', at: xStep, out: 1, a0: zS1 + clad, a1: zS2 + clad, inset: true, holes: [] },
    { axis: 'x', at: zS2, out: 1, a0: xW - clad, a1: xStep + clad, inset: true, holes: [f2(-2.75, -0.45)] },
    { axis: 'z', at: xW, out: -1, a0: zN - clad, a1: zS2 + clad, inset: true, holes: [...roomWin('bed-west'), f2(0.4, 4.5)] },
  ];
  const inBand = (h, y0, y1) => h.y0 >= y0 - 1e-6 && h.y1 <= y1 + 1e-6;
  for (const f of faces) {
    const at = f.at + f.out * clad;
    // 띠: [아래, 위, 안쪽 두께]. 방(3층) 높이에서는 방 벽 바깥에 마감만 덧대요.
    // 방 바닥(높이 0)까지 오는 아래 띠는 바깥벽 속에서 끝나야 해요. 벽(T_EXT)보다 깊으면 윗면이 방 안으로 나와
    // 방 바닥과 같은 높이에서 겹쳐, 아이패드에서 걸레받이 앞에 검은 점선이 보였어요(2026-12-15).
    const sub = Math.min(0.25, e - 0.01);
    const bands = [[soffit, 0, clad + sub], [0, ceilTop, clad], [ceilTop, parapetTop, clad + Math.min(0.2, e - 0.01)]];
    for (const [y0, y1, depth] of bands) {
      k.wall(f.axis, at, f.out, f.a0, f.a1, y0, y1, depth, f.holes.filter((h) => inBand(h, y0, y1)), concrete);
    }
    if (f.ground) {
      const [ga, gb] = f.ground;
      k.wall(f.axis, at, f.out, ga, gb, foot, soffit, clad + 0.25, f.holes.filter((h) => inBand(h, foot, soffit)), concrete);
    }
    // 난간벽 위 덮개(짙은 쇠)
    const t0 = Math.min(at, at - f.out * (clad + 0.2)), t1 = Math.max(at, at - f.out * (clad + 0.2));
    if (f.axis === 'x') k.box(f.a0, f.a1, parapetTop, parapetTop + 0.03, t0 - 0.01, t1 + 0.01, look(MAT.metal, 0x5b5d5f));
    else k.box(t0 - 0.01, t1 + 0.01, parapetTop, parapetTop + 0.03, f.a0, f.a1, look(MAT.metal, 0x5b5d5f));
    // 내가 낸 창(2층·1층): 유리와 짙은 창틀
    for (const h of f.holes.filter((x) => x.glass)) {
      const gIn = at - f.out * 0.13;
      const frame = (a0, a1, y0, y1, t) => (f.axis === 'x' ? k.box(a0, a1, y0, y1, gIn - t, gIn + t, dark) : k.box(gIn - t, gIn + t, y0, y1, a0, a1, dark));
      if (f.axis === 'x') k.box(h.a0, h.a1, h.y0, h.y1, gIn + f.out * 0.012 - 0.004, gIn + f.out * 0.012 + 0.004, glass);
      else k.box(gIn + f.out * 0.012 - 0.004, gIn + f.out * 0.012 + 0.004, h.y0, h.y1, h.a0, h.a1, glass);
      const n = Math.max(1, Math.round((h.a1 - h.a0) / 1.2));
      for (let i = 0; i <= n; i++) {
        const a = h.a0 + ((h.a1 - h.a0) * i) / n;
        frame(Math.max(h.a0, a - 0.025), Math.min(h.a1, a + 0.025), h.y0, h.y1, 0.035);
      }
      frame(h.a0, h.a1, h.y0, h.y0 + 0.05, 0.035);
      frame(h.a0, h.a1, h.y1 - 0.05, h.y1, 0.035);
    }
  }

  // ── 지붕판(방 천장 위)
  k.box(xW, xE, ceilTop + 0.03, B.roofTop, zN, zS1, concrete);
  k.box(xW, xStep, ceilTop + 0.03, B.roofTop, zS1, zS2, concrete);
  // 2층 바닥판(처마) 두께는 면의 아래 띠가 맡아요. 1층 바닥(기단): 처마 밑까지 깔린 돌판
  k.box(xW, xE, foot, B.ground, zN, zS1, (nx, ny) => (ny > 0.5 ? paving : concrete));
  k.box(xW, xStep, foot, B.ground, zS1, zS2, (nx, ny) => (ny > 0.5 ? paving : concrete));

  // ── 1층: 남쪽·서쪽으로 들여 지은 유리 벽(검은 창살), 처마 밑면은 나무
  const gx0 = xW + inset, gzS1 = zS1 - inset, gzS2 = zS2 - inset, gxStep = xStep - inset;
  // 유리벽 끝은 1층 콘크리트 벽(두께 clad + 0.25)의 안쪽 면에서 멈춰요. 벽 속까지 넣으면 벽 끝면과 유리 면이 겹쳐요.
  const wallIn = clad + 0.25 - clad;
  const store = [
    { axis: 'x', at: gzS1, out: 1, a0: gxStep, a1: xE - wallIn },
    { axis: 'z', at: gxStep, out: 1, a0: gzS1, a1: gzS2 },
    { axis: 'x', at: gzS2, out: 1, a0: gx0, a1: gxStep },
    { axis: 'z', at: gx0, out: -1, a0: zN + wallIn, a1: gzS2 },
  ];
  for (const s of store) {
    // t: 유리 면에서 바깥(+)·안쪽(-)으로 잰 거리
    const pane = (a0, a1, y0, y1, t0, t1, lk) => {
      const p0 = s.at + s.out * t0, p1 = s.at + s.out * t1;
      if (s.axis === 'x') k.box(a0, a1, y0, y1, p0, p1, lk);
      else k.box(p0, p1, y0, y1, a0, a1, lk);
    };
    // 유리는 불투명하게 그려서 뒤판은 두지 않아요(유리 바로 뒤에 면이 있으면 아이패드에서 빗금이 생겨요).
    pane(s.a0, s.a1, B.ground, soffit, -0.02, 0.0, glass);
    const n = Math.max(1, Math.round((s.a1 - s.a0) / 1.25));
    for (let i = 0; i <= n; i++) {
      const a = s.a0 + ((s.a1 - s.a0) * i) / n;
      pane(Math.max(s.a0, a - 0.04), Math.min(s.a1, a + 0.04), B.ground, soffit, -0.05, 0.06, dark);
    }
    pane(s.a0, s.a1, B.ground, B.ground + 0.12, -0.05, 0.06, dark);
    pane(s.a0, s.a1, soffit - 0.08, soffit, -0.05, 0.06, dark);
    pane(s.a0, s.a1, B.ground + 2.2, B.ground + 2.26, -0.04, 0.05, dark); // 문틀 높이 가로살
  }
  // 처마 밑면(나무)과 매입등
  const under = [[xW, gx0, zN, zS2], [gx0, xStep, gzS2, zS2], [gxStep, xStep, gzS1, gzS2], [xStep, xE, gzS1, zS1]];
  for (const [x0, x1, z0, z1] of under) k.box(x0, x1, soffit - 0.025, soffit, z0, z1, wood);
  const downlight = (x, z) => {
    k.box(x - 0.07, x + 0.07, soffit - 0.03, soffit - 0.02, z - 0.07, z + 0.07, lampLook);
    lamps.push({ x, y: soffit - 0.15, z, radius: 5, color: [1.4, 1.05, 0.65], inside: false });
  };
  for (const z of [0.8, 2.5, 4.2]) downlight((xW + gx0) / 2, z);
  for (const x of [1.2, 3.2]) downlight(x, (gzS1 + zS1) / 2);
  downlight(-1.6, (gzS2 + zS2) / 2);
  // 기둥(처마 모서리)
  const col = (x0, x1, z0, z1) => k.box(x0, x1, B.ground, soffit, z0, z1, concrete);
  col(xW - clad, xW + 0.3, zS2 - 0.3, zS2 + clad);
  col(xStep - 0.3, xStep + clad, zS2 - 0.3, zS2 + clad);
  col(xE - 0.3, xE + clad, zS1 - 0.3, zS1 + clad);
  col(xW - clad, xW + 0.3, zN - clad, zN + 0.3);
  col(xW - clad, xW + 0.3, 2.3, 2.6);

  // ── 세로 나무 살: 책상 방 남쪽 벽(창 동쪽)과 계단실 북쪽 벽(창 앞)
  const lv = B.louver;
  const slats = (axis, at, out, a0, a1, y0, y1) => {
    for (let a = a0; a + lv.w <= a1 + 1e-6; a += lv.gap) {
      if (axis === 'x') k.box(a, a + lv.w, y0, y1, Math.min(at, at + out * lv.d), Math.max(at, at + out * lv.d), wood);
      else k.box(Math.min(at, at + out * lv.d), Math.max(at, at + out * lv.d), y0, y1, a, a + lv.w, wood);
    }
    const rail = (yy) => (axis === 'x'
      ? k.box(a0, a1, yy, yy + 0.04, Math.min(at, at + out * 0.03), Math.max(at, at + out * 0.03), wood)
      : k.box(Math.min(at, at + out * 0.03), Math.max(at, at + out * 0.03), yy, yy + 0.04, a0, a1, wood));
    rail(y0);
    rail(y1 - 0.04);
  };
  slats('x', zS1 + clad, 1, 2.3, xE - 0.15, 0.15, ceilTop - 0.05);
  const coreN = C.z1 - C.landing - (C.risers - 1) * C.tread - C.rest - C.wall;
  slats('x', coreN, -1, C.x0 + 0.3, C.x1 - 0.3, B.ground + 1.8, 1.05);

  const group = new Group();
  group.name = 'building';
  const mesh = new Mesh(k.build(), material);
  mesh.userData.static = true;
  group.add(mesh);
  // 지도(src/ui/map.js)에 그리는 건물 윤곽(위에서 본 모양, 장면 좌표 [x, z])
  const footprint = [[xW, zN], [xE, zN], [xE, zS1], [xStep, zS1], [xStep, zS2], [xW, zS2]];
  return { object3d: group, lamps, footprint };
}
