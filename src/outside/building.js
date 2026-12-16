// 방이 든 건물의 겉모습(2026-12-14, 사용자가 고른 참고 사진 4번): 회색 노출 콘크리트, 세로 나무 살(루버),
// 1층을 들여 지어 2층이 처마처럼 나오고, 그 밑면은 나무에 매입등이에요. 저녁에는 따뜻한 등과 아래층 창에 불이 켜져요.
// 방(3층)의 바깥벽 위에는 얇은 콘크리트 마감을 덧대요(방 안은 그대로예요). 2층과 1층은 여기서 겉(콘크리트, 창틀, 유리)만 만들고,
// 그 안쪽(빈 집)은 src/outside/units.js가 만들어요. 아래층 유리는 투명해서 안이 들여다보여요.
// 치수는 src/layout.js의 BUILDING과 방·벽·창 배치에서 가져와요.
import { BufferAttribute, BufferGeometry, Group, Mesh } from 'three';
import { createBlocks, look, MAT } from './blocks.js';
import { groundColumns } from './units.js';

const CONCRETE = 0x8e8c87;
const WOOD = 0x9a5f35;
const DARK = 0x2a2c2e;
const GLASS = 0x2f2b27;

/** @returns {{ object3d: Group, lamps: object[] }} glass: 아래층 창과 1층 유리벽에 쓰는 투명 유리 재질 */
export function createBuilding(ctx, { material, glass: glassMaterial = null }) {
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
  const W = B.windows, U = B.units;
  const sh = U.shell; // 아래층 겉 콘크리트 두께(그 안쪽 벽은 빈 집이 만들어요)
  const panes = []; // 투명 유리판: [axis, 자리, 바깥 쪽, a0, a1, y0, y1]
  // 화장실 탑(2026-12-16, src/outside/bath.js)이 서쪽 면 남쪽(z bathN부터)에 붙어서, 그 자리의 겉 마감·처마·유리벽은 비워요.
  const bathN = B.bath.inner.z0 - B.bath.wall - clad;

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
  const f2 = ([a0, a1]) => ({ a0, a1, y0: B.second + W.sill, y1: B.second + W.head, glass: true }); // 2층 가로로 긴 창
  const g1 = ([a0, a1]) => ({ a0, a1, y0: B.ground + W.sill, y1: B.ground + W.head, glass: true }); // 1층 창
  const w2 = W.second, w1 = W.ground;
  const VD = B.veranda?.door;
  const vd = (y) => ({ a0: VD.a0, a1: VD.a1, y0: y, y1: y + VD.head });

  // 면: axis(뻗은 축), at(바깥벽 면), out(바깥 방향), a0..a1, inset(1층을 들였는지), ground(1층 띠의 범위)
  const faces = [
    { axis: 'x', at: zN, out: -1, a0: xW - clad, a1: C.x0, ground: [xW + inset, C.x0], holes: [f2(w2.northWest), g1(w1.northWest)] },
    { axis: 'x', at: zN, out: -1, a0: C.x1, a1: xE + clad, ground: [C.x1, xE + clad], holes: [f2(w2.northEast)] },
    { axis: 'z', at: xE, out: 1, a0: zN - clad, a1: zS1 + clad, ground: [zN - clad, zS1 - inset], holes: [f2(w2.east), g1(w1.east)] },
    { axis: 'x', at: zS1, out: 1, a0: xStep + clad, a1: xE + clad, inset: true, holes: [...roomWin('desk-south'), f2(w2.southDesk)] },
    { axis: 'z', at: xStep, out: 1, a0: zS1 + clad, a1: zS2 + clad, inset: true, holes: [] },
    // 침대 방 남쪽 면: 베란다 문(2026-12-16) 자리만 뚫어요. 문과 베란다는 src/outside/veranda.js가 만들어요.
    { axis: 'x', at: zS2, out: 1, a0: xW, a1: xStep + clad, inset: true, holes: VD ? [vd(0), vd(B.second)] : [f2(w2.southBed)] },
    { axis: 'z', at: xW, out: -1, a0: zN - clad, a1: bathN, inset: true, holes: [...roomWin('bed-west'), f2(w2.west)] },
  ];
  const inBand = (h, y0, y1) => h.y0 >= y0 - 1e-6 && h.y1 <= y1 + 1e-6;
  for (const f of faces) {
    const at = f.at + f.out * clad;
    // 띠: [아래, 위, 안쪽 두께]. 방(3층) 높이에서는 방 벽 바깥에 마감만 덧대요.
    // 방 바닥(높이 0)까지 오는 아래 띠는 바깥벽 속에서 끝나야 해요. 벽(T_EXT)보다 깊으면 윗면이 방 안으로 나와
    // 방 바닥과 같은 높이에서 겹쳐, 아이패드에서 걸레받이 앞에 검은 점선이 보였어요(2026-12-15).
    // 2층 띠는 겉 콘크리트(sh)만이에요. 그 안쪽 벽과 창 구멍 안쪽 면은 빈 집(units.js)이 이어 붙여요.
    const bands = [[soffit, 0, clad + sh], [0, ceilTop, clad], [ceilTop, parapetTop, clad + Math.min(0.2, e - 0.01)]];
    for (const [y0, y1, depth] of bands) {
      k.wall(f.axis, at, f.out, f.a0, f.a1, y0, y1, depth, f.holes.filter((h) => inBand(h, y0, y1)), concrete);
    }
    if (f.ground) {
      const [ga, gb] = f.ground;
      k.wall(f.axis, at, f.out, ga, gb, foot, soffit, clad + sh, f.holes.filter((h) => inBand(h, foot, soffit)), concrete);
    }
    // 난간벽 위 덮개(짙은 쇠)
    const t0 = Math.min(at, at - f.out * (clad + 0.2)), t1 = Math.max(at, at - f.out * (clad + 0.2));
    if (f.axis === 'x') k.box(f.a0, f.a1, parapetTop, parapetTop + 0.03, t0 - 0.01, t1 + 0.01, look(MAT.metal, 0x5b5d5f));
    else k.box(t0 - 0.01, t1 + 0.01, parapetTop, parapetTop + 0.03, f.a0, f.a1, look(MAT.metal, 0x5b5d5f));
    // 내가 낸 창(2층·1층): 유리와 짙은 창틀
    for (const h of f.holes.filter((x) => x.glass)) {
      const gIn = at - f.out * 0.13;
      const frame = (a0, a1, y0, y1, t) => (f.axis === 'x' ? k.box(a0, a1, y0, y1, gIn - t, gIn + t, dark) : k.box(gIn - t, gIn + t, y0, y1, a0, a1, dark));
      panes.push([f.axis, gIn + f.out * 0.012, f.out, h.a0, h.a1, h.y0, h.y1]);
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
  // 집 안(유리벽 안쪽)은 바닥 마감 두께만큼 낮추고, 처마 밑과 벽 밑만 1층 바닥 높이까지 올려요.
  const plinth = (nx, ny) => (ny > 0.5 ? paving : concrete);
  const low = B.ground - U.groundFloor;
  k.box(xW, xE, foot, low, zN, zS1, plinth);
  k.box(xW, xStep, foot, low, zS1, zS2, plinth);

  // ── 1층: 남쪽·서쪽으로 들여 지은 유리 벽(검은 창살), 처마 밑면은 나무
  const gx0 = xW + inset, gzS1 = zS1 - inset, gzS2 = zS2 - inset, gxStep = xStep - inset;
  // 유리벽 끝은 1층 콘크리트 벽(두께 clad + 0.25)의 안쪽 면에서 멈춰요. 벽 속까지 넣으면 벽 끝면과 유리 면이 겹쳐요.
  const wallIn = e;
  const rt = U.groundReturn;
  // 1층 벽이 유리벽과 만나는 끝은 안쪽까지 콘크리트로 막아요(안쪽 벽의 끝면이 밖에서 보이지 않게).
  k.box(gx0, gx0 + rt, foot, soffit, zN + sh, zN + e, concrete);
  k.box(xE - e, xE - sh, foot, soffit, gzS1 - rt, gzS1, concrete);
  const store = [
    { axis: 'x', at: gzS1, out: 1, a0: gxStep, a1: xE - wallIn },
    { axis: 'z', at: gxStep, out: 1, a0: gzS1, a1: gzS2 },
    ...(VD ? [] : [{ axis: 'x', at: gzS2, out: 1, a0: gx0, a1: gxStep }]), // 베란다가 있으면 이 칸은 베란다 문이에요
    { axis: 'z', at: gx0, out: -1, a0: zN + wallIn, a1: bathN },
  ];
  for (const s of store) {
    // t: 유리 면에서 바깥(+)·안쪽(-)으로 잰 거리
    const pane = (a0, a1, y0, y1, t0, t1, lk) => {
      const p0 = s.at + s.out * t0, p1 = s.at + s.out * t1;
      if (s.axis === 'x') k.box(a0, a1, y0, y1, p0, p1, lk);
      else k.box(p0, p1, y0, y1, a0, a1, lk);
    };
    // 유리는 불투명하게 그려서 뒤판은 두지 않아요(유리 바로 뒤에 면이 있으면 아이패드에서 빗금이 생겨요).
    panes.push([s.axis, s.at - s.out * 0.01, s.out, s.a0, s.a1, B.ground, soffit]);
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
  const under = [[xW, gx0, zN, bathN], [gx0 + clad, xStep, gzS2, zS2], [gxStep, xStep, gzS1, gzS2], [xStep, xE, gzS1, zS1]];
  for (const [x0, x1, z0, z1] of under) k.box(x0, x1, soffit - 0.025, soffit, z0, z1, wood);
  // 기단 윗켜: 처마 밑과 벽 밑(집 안은 빈 집의 바닥이 덮어요)
  for (const [x0, x1, z0, z1] of [...under, [gx0, xE, zN, zN + e], [xE - e, xE, zN + e, gzS1]]) k.box(x0, x1, low, B.ground, z0, z1, plinth);
  const downlight = (x, z) => {
    k.box(x - 0.07, x + 0.07, soffit - 0.03, soffit - 0.02, z - 0.07, z + 0.07, lampLook);
    lamps.push({ x, y: soffit - 0.15, z, radius: 5, color: [1.4, 1.05, 0.65], inside: false });
  };
  for (const z of [0.8, 1.8]) downlight((xW + gx0) / 2, z);
  for (const x of [1.2, 3.2]) downlight(x, (gzS1 + zS1) / 2);
  downlight(-1.6, (gzS2 + zS2) / 2);
  // 기둥(처마 모서리)
  for (const c of groundColumns(L)) k.box(c.x0, c.x1, B.ground, soffit, c.z0, c.z1, concrete);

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
  // 투명 유리판(아래층 창, 1층 유리벽). 법선이 바깥을 봐요.
  if (glassMaterial && panes.length) {
    const pos = [], nor = [], idx = [];
    for (const [axis, at, o, a0, a1, y0, y1] of panes) {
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
    const paneMesh = new Mesh(g, glassMaterial);
    paneMesh.name = 'building-glass';
    paneMesh.renderOrder = 2; // 길·물결 같은 다른 반투명한 것 뒤에 그려요
    group.add(paneMesh);
  }
  // 지도(src/ui/map.js)에 그리는 건물 윤곽(위에서 본 모양, 장면 좌표 [x, z])
  // 위에서 본 건물 모양(지도, 나무 비키기). 서쪽 남쪽 구석에 화장실 탑이 붙어요.
  const bathW = B.bath.inner.x0 - B.bath.wall - clad;
  const footprint = [[xW, zN], [xE, zN], [xE, zS1], [xStep, zS1], [xStep, zS2], [bathW, zS2], [bathW, bathN], [xW, bathN]];
  return { object3d: group, lamps, footprint };
}
