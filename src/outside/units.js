// 1·2층 빈 집(2026-12-15 사용자 요청 「문열어주세요(1,2층)」, 「빈 집」을 고름).
// 계단실의 층 계단참에서 현관문을 열면 들어가는 빈 집이에요: 바닥, 흰 벽, 창, 천장 등과 스위치만 있어요.
//  · 2층은 방(3층)과 같은 평면이에요(책상 방 자리와 침대 방 자리, 그 사이 벽에는 문짝 없는 문틀).
//  · 1층은 남쪽·서쪽을 유리벽으로 들여 지은 한 칸이에요.
// 건물 겉(콘크리트, 창틀, 유리)은 src/outside/building.js가 그리고, 여기서는 그 안쪽을 만들어요:
// 겉 콘크리트 안쪽에 덧댄 벽, 바닥과 천장, 걸레받이와 창턱, 천장 등과 스위치, 현관문.
// 빛은 층마다 따로 만든 재질(shading.room)이 계산해요: 창으로 드는 하늘빛과 햇빛, 그 방의 천장 등.
// 같은 자리에 층이 겹치므로, 벽은 그 층 높이에서만 막아요(src/player/collision.js의 above·below).
// 치수는 src/layout.js의 BUILDING(units, windows)과 방·벽·문 배치에서 가져와요.
import { BoxGeometry, Group, Matrix4, Mesh } from 'three';
import { createBlocks, look, MAT } from './blocks.js';

const WHITE = 0xe9e6df; // 칠한 벽
const CEIL = 0xf1efea; // 천장
const TRIM = 0xf5f3ee; // 걸레받이·창턱·문틀(흰 칠)
const OAK = 0xc9aa80; // 밝은 나무 바닥
const STONE = 0xb9b4aa; // 문턱(계단참과 같은 돌)
const STEEL = 0x8f9295; // 철문틀
const LEAF_OUT = 0x5d5953; // 철문의 계단실 쪽 면(3층 현관문 바깥 면과 같아요)
const LEAF_IN = 0xdcd8ce; // 철문의 집 쪽 면
const HANDLE = 0xc9c9c6;
const PLATE = 0xf2f0ea; // 스위치 판

const OPEN_SECONDS = 0.85;
const ease = (t) => t * t * (3 - 2 * t);

/** 건물 평면에서 자주 쓰는 자리들(바깥벽 면 기준) */
export function buildingLines(L) {
  const B = L.BUILDING;
  const D = L.ROOMS.desk, R = L.ROOMS.bed, e = L.T_EXT, p = L.T_PART, inset = B.groundInset;
  const xW = R.x0 - e, xE = D.x1 + e, zN = (D.z0 ?? 0) - e, zS1 = D.z1 + e, zS2 = R.z1 + e, xStep = -p + e;
  return {
    xW, xE, zN, zS1, zS2, xStep,
    // 1층은 남쪽·서쪽으로 inset만큼 들여 지어요(유리벽이 서는 자리).
    gx0: xW + inset, gzS1: zS1 - inset, gzS2: zS2 - inset, gxStep: xStep - inset,
    soffit: B.second - B.slab, // 2층 바닥판 밑면 = 1층 천장
  };
}

/** 1층 처마 밑 기둥(위에서 본 사각형). 건물 겉(building.js)과 부딪힘 계산이 함께 써요. */
export function groundColumns(L) {
  const { xW, xE, zN, zS1, zS2, xStep } = buildingLines(L);
  const c = L.BUILDING.clad;
  return [
    { x0: xStep - 0.3, x1: xStep + c, z0: zS2 - 0.3, z1: zS2 + c },
    { x0: xE - 0.3, x1: xE + c, z0: zS1 - 0.3, z1: zS1 + c },
    { x0: xW - c, x1: xW + 0.3, z0: zN - c, z1: zN + 0.3 },
    // 서쪽 남단과 z 2.3~2.6의 기둥은 화장실 탑(src/outside/bath.js)이 대신 받쳐요(2026-12-16).
  ];
}

/**
 * 빈 집의 배치를 숫자로만 만들어요(three를 쓰지 않아서 Node에서 바로 시험할 수 있어요).
 * 벽 하나: { id, axis, at, out, a0, a1, depth, block, room, holes }
 *   axis 'x'면 x 방향으로 뻗은 벽. at은 방에서 보이는 면의 자리, out은 그 면이 바라보는 쪽(방 안쪽),
 *   depth는 그 면에서 벽 속으로 들어간 두께, block은 부딪힘 계산에서 막는 두께(바깥벽은 겉면까지)예요.
 *   holes: { a0, a1, y0, y1, kind: 'window' | 'door' | 'way' }
 */
export function unitPlan(L) {
  const B = L.BUILDING, C = B.core, U = B.units, W = B.windows;
  const D = L.ROOMS.desk, R = L.ROOMS.bed, e = L.T_EXT, p = L.T_PART, clad = B.clad;
  const ln = buildingLines(L);
  const { xW, xE, xStep, gx0, gzS1, gzS2, gxStep, soffit } = ln;
  const sh = U.shell; // 겉 콘크리트가 바깥벽 면에서 안쪽으로 차지하는 두께
  const t = e - sh; // 그 안쪽에 덧대는 벽 두께
  const exit = L.DOORS.find((d) => d.id === 'exit');
  const between = L.DOORS.find((d) => d.id === 'between');
  const half = (B.second + B.ground) / 2;
  const out = e + clad; // 바깥벽을 막는 두께(겉 마감까지)

  const win = (y, [a0, a1], open = 0.9) => ({ a0, a1, y0: y + W.sill, y1: y + W.head, kind: 'window', open });
  const doorHole = (y) => ({ a0: exit.a0, a1: exit.a1, y0: y, y1: y + exit.head, kind: 'door', jamb: U.door.jamb });
  const centre = (r) => ({ x: (r.x0 + r.x1) / 2, z: (r.z0 + r.z1) / 2 });
  // 스위치는 방(3층)과 같은 자리에 둬요.
  const switchLike = (light) => L.SWITCHES.find((s) => s.light === light);
  // 화장실 문 구멍(2026-12-16): 2층은 방과 같은 자리, 1층은 빈 집 서쪽 벽(src/outside/bath.js가 문틀과 문짝을 만들어요)
  const BB = B.bath;
  const bathDoor = L.DOORS.find((d) => d.id === 'bath');
  const bathHole = (y, d) => ({ a0: d.a0, a1: d.a1, y0: y, y1: y + BB.door.head, kind: 'door', jamb: BB.door.jamb });
  const bathZ0 = BB.inner.z0 - BB.wall; // 화장실 탑 북쪽 벽 바깥면(마감 전)
  // 베란다 문 구멍(2026-12-16): 2층은 방(3층)과 같은 자리의 유리 미닫이문이에요(문틀과 문짝은 src/outside/veranda.js).
  // 처마(위층 베란다 바닥) 밑이라 하늘이 덜 보여요.
  const VD = B.veranda?.door;
  const verandaHole = (y) => ({ a0: VD.a0, a1: VD.a1, y0: y, y1: y + VD.head, kind: 'glassdoor', jamb: VD.jamb, open: 0.6 });

  // ── 2층: 방(3층)과 같은 평면
  const second = (() => {
    const y = B.second, ceil = y + U.ceiling, w = W.second;
    const desk = { x0: D.x0, x1: D.x1, z0: D.z0 ?? 0, z1: D.z1 };
    const bed = { x0: R.x0, x1: R.x1, z0: R.z0 ?? 0, z1: R.z1 };
    const way = { a0: between.a0, a1: between.a1, y0: y, y1: y + between.head, kind: 'way', jamb: U.wayJamb };
    const walls = [
      { id: 'n-west', axis: 'x', at: bed.z0, out: 1, a0: xW + sh, a1: C.x0, depth: t, block: out, room: 1, holes: [win(y, w.northWest)] },
      { id: 'n-core', axis: 'x', at: desk.z0, out: 1, a0: C.x0, a1: C.x1, depth: e, block: e, room: 0, holes: [doorHole(y)] },
      { id: 'n-east', axis: 'x', at: desk.z0, out: 1, a0: C.x1, a1: xE - sh, depth: t, block: out, room: 0, holes: [win(y, w.northEast)] },
      { id: 'east', axis: 'z', at: desk.x1, out: -1, a0: desk.z0, a1: desk.z1, depth: t, block: out, room: 0, holes: [win(y, w.east)] },
      { id: 's-desk', axis: 'x', at: desk.z1, out: -1, a0: xStep - sh, a1: xE - sh, depth: t, block: out, room: 0, holes: [win(y, w.southDesk)] },
      { id: 'partition', axis: 'z', at: desk.x0, out: 1, a0: desk.z0, a1: desk.z1, depth: p, block: p, room: 0, both: 1, holes: [way] },
      { id: 'e-bed', axis: 'z', at: bed.x1, out: -1, a0: desk.z1, a1: bed.z1, depth: t, block: out, room: 1, holes: [] },
      { id: 'west', axis: 'z', at: bed.x0, out: 1, a0: bed.z0, a1: bed.z1, depth: t, block: out, room: 1, holes: [win(y, w.west), bathHole(y, bathDoor)] },
      { id: 's-bed', axis: 'x', at: bed.z1, out: -1, a0: xW + sh, a1: xStep - sh, depth: t, block: out, room: 1, holes: [VD ? verandaHole(y) : win(y, w.southBed)] },
    ];
    const sd = switchLike('desk-ceiling'), sb = switchLike('bed-ceiling');
    return {
      id: '2f', name: '2층', y, ceil, floorT: 0.05,
      band: { above: half, below: B.second / 2 },
      rooms: [{ id: 'desk', box: desk }, { id: 'bed', box: bed }],
      lamps: [
        { id: 'desk', room: 0, ...centre(desk), key: 'unit.2f.light.desk' },
        { id: 'bed', room: 1, ...centre(bed), key: 'unit.2f.light.bed' },
      ],
      switches: [
        { id: 'unit.2f.sw.desk', x: sd.x, y: y + sd.y, z: sd.z, face: sd.face, key: 'unit.2f.light.desk' },
        { id: 'unit.2f.sw.bed', x: sb.x, y: y + sb.y, z: sb.z, face: sb.face, key: 'unit.2f.light.bed' },
      ],
      walls,
      glass: [],
      columns: [],
      door: { a0: exit.a0, a1: exit.a1, head: exit.head, z0: desk.z0 - e, z1: desk.z0, key: 'unit.2f.door.open', name: '2층 현관문' },
      way: { x0: desk.x0 - p, x1: desk.x0, a0: between.a0, a1: between.a1, head: between.head },
      // 바닥·천장 판(위에서 본 사각형). 사이 벽 밑(문틀 자리)까지 책상 방 쪽 판이 덮어요.
      floors: [{ x0: desk.x0 - p, x1: desk.x1, z0: desk.z0, z1: desk.z1 }, bed],
      ceilings: [{ x0: desk.x0 - p, x1: desk.x1, z0: desk.z0, z1: desk.z1 }, bed],
      surfaces: [
        { x0: bed.x0, x1: desk.x1, z0: desk.z0, z1: desk.z1, y },
        { x0: bed.x0, x1: bed.x1, z0: desk.z1, z1: bed.z1, y },
        { x0: exit.a0, x1: exit.a1, z0: desk.z0 - e, z1: desk.z0, y },
      ],
    };
  })();

  // ── 1층: 남쪽·서쪽이 유리벽인 한 칸(처마 밑으로 inset만큼 들여 지었어요)
  const ground = (() => {
    const y = B.ground, ceil = soffit, w = W.ground, rt = U.groundReturn;
    const z0 = D.z0 ?? 0;
    const hall = { x0: gx0, x1: D.x1, z0, z1: gzS2 }; // 한 칸을 감싸는 사각형(남동쪽 귀퉁이는 바깥이에요)
    const walls = [
      { id: 'n-west', axis: 'x', at: z0, out: 1, a0: gx0 + rt, a1: C.x0, depth: t, block: out, room: 0, holes: [win(y, w.northWest)] },
      { id: 'n-core', axis: 'x', at: z0, out: 1, a0: C.x0, a1: C.x1, depth: e, block: e, room: 0, holes: [doorHole(y)] },
      { id: 'n-east', axis: 'x', at: z0, out: 1, a0: C.x1, a1: xE - sh, depth: t, block: out, room: 0, holes: [] },
      { id: 'east', axis: 'z', at: D.x1, out: -1, a0: z0, a1: gzS1 - rt, depth: t, block: out, room: 0, holes: [win(y, w.east)] },
      // 화장실 쪽 벽: 서쪽 유리벽이 끝나는 곳부터 남쪽 유리벽까지, 화장실 문이 나 있어요.
      { id: 'bath', axis: 'z', at: gx0, out: 1, a0: bathZ0 + sh, a1: gzS2, depth: sh, block: sh, room: 0, holes: [bathHole(y, BB.groundDoor)] },
    ];
    // 유리벽: 바닥에서 천장까지. out은 방 안쪽을 보는 쪽이에요. open은 처마에 가려 하늘이 덜 보이는 만큼 낮춰요.
    const glass = [
      { id: 'g-south', axis: 'x', at: gzS1, out: -1, a0: gxStep, a1: D.x1 },
      { id: 'g-step', axis: 'z', at: gxStep, out: -1, a0: gzS1, a1: gzS2 },
      // 침대 방 아래 칸의 남쪽 유리벽은 통째로 베란다 문이에요(pass: 부딪힘은 문짝이 맡아요. src/outside/veranda.js).
      { id: 'g-south-bed', axis: 'x', at: gzS2, out: -1, a0: gx0, a1: gxStep, pass: !!VD },
      { id: 'g-west', axis: 'z', at: gx0, out: 1, a0: z0, a1: bathZ0 - clad },
    ].map((g) => ({ ...g, y0: y, y1: ceil, open: 0.7, depth: B.groundInset }));
    const sd = switchLike('desk-ceiling');
    return {
      id: '1f', name: '1층', y, ceil, floorT: U.groundFloor,
      band: { above: -Infinity, below: half },
      rooms: [{ id: 'hall', box: hall }],
      lamps: [
        { id: 'east', room: 0, x: (C.x1 + D.x1) / 2 - 0.4, z: (z0 + gzS1) / 2, key: 'unit.1f.light.hall' },
        { id: 'west', room: 0, x: (gx0 + C.x0) / 2 - 0.1, z: (z0 + gzS2) / 2, key: 'unit.1f.light.hall' },
      ],
      switches: [{ id: 'unit.1f.sw.hall', x: sd.x, y: y + sd.y, z: z0, face: [0, 0, 1], key: 'unit.1f.light.hall' }],
      walls,
      glass,
      columns: groundColumns(L),
      door: { a0: exit.a0, a1: exit.a1, head: exit.head, z0: z0 - e, z1: z0, key: 'unit.1f.door.open', name: '1층 현관문' },
      way: null,
      floors: [{ x0: gx0, x1: D.x1, z0, z1: gzS1 }, { x0: gx0, x1: gxStep, z0: gzS1, z1: gzS2 }],
      ceilings: [{ x0: gx0, x1: D.x1, z0, z1: gzS1 }, { x0: gx0, x1: gxStep, z0: gzS1, z1: gzS2 }],
      // 기단 윗면 전체(집 안과 처마 밑)를 디뎌요.
      // 화장실 탑 자리(처마 밑 서쪽 z bathZ0~)는 화장실 바닥이 맡아요.
      surfaces: [
        { x0: xW, x1: xE, z0: ln.zN, z1: bathZ0 - clad, y },
        { x0: gx0, x1: xE, z0: bathZ0 - clad, z1: ln.zS1, y },
        { x0: gx0, x1: xStep, z0: ln.zS1, z1: ln.zS2, y },
      ],
    };
  })();

  const floors = [second, ground];
  for (const F of floors) {
    F.windows = lightWindows(F, e + clad);
    F.shapes = floorShapes(F);
  }
  return { floors, lines: ln };
}

/** 빛이 드는 창 목록: 방 안쪽 면의 가운데, 안쪽을 보는 방향, 반 너비·반 높이, 벽 두께(해가 비스듬하면 창턱에 가려요) */
function lightWindows(F, wallDepth) {
  const list = [];
  const add = (axis, at, o, a0, a1, y0, y1, depth, open, room) => list.push({
    x: axis === 'x' ? (a0 + a1) / 2 : at, y: (y0 + y1) / 2, z: axis === 'x' ? at : (a0 + a1) / 2,
    n: axis === 'x' ? [0, o] : [o, 0], halfU: (a1 - a0) / 2, halfV: (y1 - y0) / 2, depth, open, room,
  });
  for (const w of F.walls) {
    for (const h of w.holes) if (h.kind === 'window' || h.kind === 'glassdoor') add(w.axis, w.at, w.out, h.a0, h.a1, h.y0, h.y1, wallDepth, h.open, w.room);
  }
  for (const g of F.glass) add(g.axis, g.at, g.out, g.a0, g.a1, g.y0, g.y1, g.depth, g.open, 0);
  return list;
}

/** 부딪힘 모양(위에서 본 것). 벽은 드나드는 구멍(문, 문틀)만 비우고, 유리벽과 기둥도 막아요. */
function floorShapes(F) {
  const shapes = [];
  for (const w of F.walls) {
    const gaps = w.holes.filter((h) => h.kind !== 'window').map((h) => [h.a0 + (h.jamb ?? 0), h.a1 - (h.jamb ?? 0)])
      .filter(([a, b]) => b > a).sort((p, q) => p[0] - q[0]);
    const t0 = Math.min(w.at, w.at - w.out * w.block), t1 = Math.max(w.at, w.at - w.out * w.block);
    let from = w.a0, i = 0;
    const add = (a, b) => {
      if (b - a <= 1e-6) return;
      const id = `unit:${F.id}:${w.id}:${i++}`;
      shapes.push(w.axis === 'x' ? { id, type: 'box', x0: a, x1: b, z0: t0, z1: t1 } : { id, type: 'box', x0: t0, x1: t1, z0: a, z1: b });
    };
    for (const [a, b] of gaps) {
      add(from, Math.min(a, w.a1));
      from = Math.max(from, b);
    }
    add(from, w.a1);
  }
  for (const g of F.glass) {
    if (g.pass) continue;
    shapes.push(g.axis === 'x'
      ? { id: `unit:${F.id}:${g.id}`, type: 'segment', x0: g.a0, z0: g.at, x1: g.a1, z1: g.at, thickness: 0.12 }
      : { id: `unit:${F.id}:${g.id}`, type: 'segment', x0: g.at, z0: g.a0, x1: g.at, z1: g.a1, thickness: 0.12 });
  }
  F.columns.forEach((c, i) => shapes.push({ id: `unit:${F.id}:column:${i}`, type: 'box', ...c }));
  for (const s of shapes) {
    if (Number.isFinite(F.band.above)) s.above = F.band.above;
    if (Number.isFinite(F.band.below)) s.below = F.band.below;
  }
  return shapes;
}

/**
 * @param {object} ctx
 * @param {{ room: () => import('three').ShaderMaterial, facade: import('three').Material }} opts
 *   room(): 층마다 따로 쓰는 방 안 재질(shading.room), facade: 계단실 쪽 면에 쓰는 건물 재질
 */
export function createUnits(ctx, { room, facade }) {
  const L = ctx.layout;
  const U = L.BUILDING.units;
  const plan = unitPlan(L);
  const group = new Group();
  group.name = 'units';
  const updaters = [];
  const api = { plan, floors: {} };

  for (const F of plan.floors) {
    const material = room();
    const node = new Group();
    node.name = `빈 집 ${F.name}`;
    group.add(node);

    const white = look(MAT.plaster, WHITE, true);
    const ceilLook = look(MAT.plaster, CEIL, true);
    const trim = look(MAT.plaster, TRIM, true);
    const oak = look(MAT.wood, OAK, true);
    const stone = look(MAT.floor, STONE, true);
    const steel = look(MAT.metal, STEEL, true);
    const lampLook = look(MAT.lamp, 0xfffaf0, true);
    const k = createBlocks(); // 이 층의 방 안 빛을 받는 것
    const kc = createBlocks(); // 계단실 빛을 받는 것(문틀의 계단실 쪽)

    // ── 바닥과 천장
    for (const r of F.floors) k.box(r.x0, r.x1, F.y - F.floorT, F.y, r.z0, r.z1, (nx, ny) => (ny > 0.5 ? oak : white));
    for (const r of F.ceilings) k.box(r.x0, r.x1, F.ceil, F.ceil + 0.05, r.z0, r.z1, ceilLook);

    // ── 벽(겉 콘크리트 안쪽에 덧댄 벽, 사이 벽)
    for (const w of F.walls) k.wall(w.axis, w.at, w.out, w.a0, w.a1, F.y, F.ceil, w.depth, w.holes, white);

    // ── 걸레받이: 벽의 보이는 면마다, 드나드는 구멍은 비워요.
    const BASE_H = 0.07, BASE_T = 0.009;
    const baseboard = (axis, at, o, a0, a1, holes) => {
      let from = a0;
      const cuts = holes.filter((h) => h.kind !== 'window').map((h) => [h.a0, h.a1]).sort((p, q) => p[0] - q[0]);
      const put = (a, b) => {
        if (b - a < 0.02) return;
        const t0 = Math.min(at, at + o * BASE_T), t1 = Math.max(at, at + o * BASE_T);
        if (axis === 'x') k.box(a, b, F.y, F.y + BASE_H, t0, t1, trim);
        else k.box(t0, t1, F.y, F.y + BASE_H, a, b, trim);
      };
      for (const [a, b] of cuts) {
        put(from, a);
        from = Math.max(from, b);
      }
      put(from, a1);
    };
    for (const w of F.walls) {
      // 벽이 방 구석 너머 벽 속까지 뻗어 있어도, 걸레받이는 그 방 안에서만 보여요(남는 끝은 벽 속에 묻혀요).
      baseboard(w.axis, w.at, w.out, w.a0, w.a1, w.holes);
      if (w.both) baseboard(w.axis, w.at - w.out * w.depth, -w.out, w.a0, w.a1, w.holes);
    }

    // ── 창턱(흰 선반): 창 구멍 아랫면을 덮고 방 쪽으로 조금 나와요.
    for (const w of F.walls) {
      for (const h of w.holes) {
        if (h.kind !== 'window') continue;
        const n0 = w.at + w.out * 0.025, n1 = w.at - w.out * (w.depth - 0.035); // 창틀 아랫살에 닿을 때까지
        const t0 = Math.min(n0, n1), t1 = Math.max(n0, n1);
        if (w.axis === 'x') k.box(h.a0 - 0.02, h.a1 + 0.02, h.y0 - 0.025, h.y0 + 0.012, t0, t1, trim);
        else k.box(t0, t1, h.y0 - 0.025, h.y0 + 0.012, h.a0 - 0.02, h.a1 + 0.02, trim);
      }
    }

    // ── 두 방 사이 문틀(문짝 없이 열려 있어요)
    if (F.way) {
      const v = F.way, j = U.wayJamb;
      k.box(v.x0 - 0.012, v.x1 + 0.012, F.y, F.y + v.head, v.a0, v.a0 + j, trim);
      k.box(v.x0 - 0.012, v.x1 + 0.012, F.y, F.y + v.head, v.a1 - j, v.a1, trim);
      k.box(v.x0 - 0.012, v.x1 + 0.012, F.y + v.head - j, F.y + v.head, v.a0 + j, v.a1 - j, trim);
    }

    // ── 천장 등: 네모난 판 등(흰 테 안에 빛나는 판)
    const S = U.lamp.size / 2, FR = 0.015;
    for (const lamp of F.lamps) {
      const low = F.ceil - 0.04;
      k.box(lamp.x - S, lamp.x + S, low, F.ceil, lamp.z - S, lamp.z - S + FR, trim);
      k.box(lamp.x - S, lamp.x + S, low, F.ceil, lamp.z + S - FR, lamp.z + S, trim);
      k.box(lamp.x - S, lamp.x - S + FR, low, F.ceil, lamp.z - S + FR, lamp.z + S - FR, trim);
      k.box(lamp.x + S - FR, lamp.x + S, low, F.ceil, lamp.z - S + FR, lamp.z + S - FR, trim);
      k.box(lamp.x - S + FR, lamp.x + S - FR, F.ceil - 0.032, F.ceil, lamp.z - S + FR, lamp.z + S - FR, lampLook);
    }

    // ── 현관문: 철문틀과 문턱. 집 쪽을 보는 면은 이 층의 빛을, 나머지는 계단실 빛을 받아요.
    const d = F.door, j = U.door.jamb, T = U.door.thickness;
    const inFace = (lk) => (nx, ny, nz) => (nz > 0.5 ? lk : null);
    const outFace = (lk) => (nx, ny, nz) => (nz > 0.5 ? null : lk);
    const frame = (x0, x1, y0, y1) => {
      k.box(x0, x1, y0, y1, d.z0 - 0.03, d.z1 + 0.012, inFace(steel));
      kc.box(x0, x1, y0, y1, d.z0 - 0.03, d.z1 + 0.012, outFace(steel));
    };
    frame(d.a0, d.a0 + j, F.y, F.y + d.head);
    frame(d.a1 - j, d.a1, F.y, F.y + d.head);
    frame(d.a0 + j, d.a1 - j, F.y + d.head - j, F.y + d.head);
    // 문턱: 돌 바닥 위에 낮은 쇠 턱
    // 계단실 벽의 문 구멍 아래 윗면(돌)과 같은 높이에 놓으면 두 면이 겹쳐 아이패드에서 줄무늬로 깨져 보여요(2026-12-16, 사용자 사진). 4 mm 올려요.
    kc.box(d.a0 + j, d.a1 - j, F.y - 0.05, F.y + 0.004, d.z0 - 0.02, d.z1, (nx, ny) => (ny > 0.5 ? stone : null));
    kc.box(d.a0 + j, d.a1 - j, F.y, F.y + 0.015, d.z1 - T - 0.02, d.z1 - T + 0.02, outFace(steel));
    k.box(d.a0 + j, d.a1 - j, F.y, F.y + 0.015, d.z1 - T - 0.02, d.z1 - T + 0.02, inFace(steel));

    const body = new Mesh(k.build(), material);
    body.name = `${F.name} 빈 집`;
    body.userData.static = true;
    node.add(body);
    const coreSide = new Mesh(kc.build(), facade);
    coreSide.name = `${F.name} 현관문 틀`;
    node.add(coreSide);

    // ── 문짝: 경첩(서쪽 문틀)을 축으로 집 안쪽으로 열려요.
    const width = d.a1 - d.a0 - 2 * j;
    const pivot = new Group();
    pivot.name = d.name;
    pivot.position.set(d.a0 + j, F.y, d.z1);
    node.add(pivot);
    const leafH = d.head - j - 0.004;
    const leafGeo = (lookFn, hardware) => {
      const b = createBlocks();
      b.box(0.003, width - 0.003, 0.012, leafH, -T, 0, lookFn);
      hardware(b);
      return b.build();
    };
    const handle = look(MAT.metal, HANDLE, true);
    // 집 쪽 면(방의 현관문 안쪽처럼 밝은 철판)과 손잡이
    const inner = new Mesh(leafGeo((nx, ny, nz) => (nz > 0.5 ? look(MAT.metal, LEAF_IN, true) : null), (b) => {
      b.box(width - 0.105, width - 0.04, 0.96, 1.04, 0, 0.006, handle);
      b.box(width - 0.2, width - 0.06, 0.99, 1.01, 0.04, 0.058, handle);
      b.box(width - 0.085, width - 0.06, 0.985, 1.015, 0.006, 0.045, handle);
      b.box(width - 0.135, width - 0.06, 1.12, 1.34, 0, 0.04, look(MAT.metal, 0x2c2d2f, true)); // 도어락 안쪽 몸체
    }), material);
    // 계단실 쪽 면과 옆면. 닫혀 있을 때는 계단실 빛을, 열려서 집 안으로 들어오면 집 안 빛을 받아요.
    const outerGeo = leafGeo((nx, ny, nz) => (nz > 0.5 ? null : look(MAT.metal, LEAF_OUT, true)), (b) => {
      b.box(width - 0.115, width - 0.065, 0.9, 1.15, -T - 0.01, -T, handle);
      b.box(width - 0.2, width - 0.06, 0.99, 1.02, -T - 0.07, -T - 0.04, handle);
      b.box(width - 0.102, width - 0.078, 0.99, 1.02, -T - 0.05, -T - 0.01, handle);
    });
    const outerCore = new Mesh(outerGeo, facade);
    const outerRoom = new Mesh(outerGeo, material);
    for (const m of [inner, outerCore, outerRoom]) {
      m.name = `${d.name} 문짝`;
      pivot.add(m);
    }

    const openAngle = (U.door.openDeg * Math.PI) / 180;
    let tNow = ctx.state?.get(d.key) ? 1 : 0;
    const place = (atRest) => {
      pivot.rotation.y = -openAngle * ease(tNow);
      // 문이 반쯤 넘게 열리면 문짝 바깥 면도 집 안에 들어와 있어요.
      outerRoom.visible = tNow > 0.4;
      outerCore.visible = !outerRoom.visible;
      const id = `unit:${F.id}:door`;
      if (!atRest) {
        ctx.collision?.setDynamic?.(id, null); // 움직이는 동안에는 밀어내지 않아요(문 뒤에 갇히지 않게)
        return;
      }
      const cos = Math.cos(pivot.rotation.y), sin = Math.sin(pivot.rotation.y);
      ctx.collision?.setDynamic?.(id, {
        type: 'segment', x0: pivot.position.x, z0: pivot.position.z - T / 2,
        x1: pivot.position.x + width * cos, z1: pivot.position.z - T / 2 - width * sin,
        thickness: T, ...bandOf(F),
      });
    };
    place(true);
    ctx.interact?.add(pivot, {
      id: `unit.${F.id}.door`,
      label: () => (ctx.state.get(d.key) ? '문 닫기' : '문 열기'),
      onUse: () => ctx.state.set(d.key, !ctx.state.get(d.key)),
    });
    updaters.push((dt) => {
      const target = ctx.state.get(d.key) ? 1 : 0;
      if (tNow === target) return;
      tNow = tNow < target ? Math.min(target, tNow + dt / OPEN_SECONDS) : Math.max(target, tNow - dt / OPEN_SECONDS);
      place(tNow === target);
    });

    // 센서등(2026-12-16, 사용자 요청 「조명 추가」: 밤에 빈 집이 캄캄해 스위치를 못 찾았어요): 어두울 때 들어가면 등이 저절로 켜지고,
    // 나가서 몇 초 지나면 꺼져요. 스위치를 직접 누르면 그 뒤로는 손대지 않아요.
    const sensor = { auto: false, away: 0 };

    // ── 스위치: 판과 누름판(켜짐·꺼짐 두 모양을 만들어 두고 바꿔 보여요)
    for (const sw of F.switches) {
      const holder = new Group();
      holder.name = '스위치';
      // 판의 앞면(+z)이 face를 보게 돌린 틀. 모양은 돌린 채로 구워 넣어서, 재질이 장면 좌표로 빛을 계산해요.
      const m = new Matrix4().makeRotationY(Math.atan2(sw.face[0], sw.face[2])).setPosition(sw.x, sw.y, sw.z);
      const piece = (make) => {
        const b = createBlocks();
        make(b);
        const g = b.build();
        g.applyMatrix4(m);
        return new Mesh(g, material);
      };
      const boxGeo = (x0, x1, y0, y1, z0, z1, rx = 0) => {
        const g = new BoxGeometry(x1 - x0, y1 - y0, z1 - z0);
        g.translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
        if (rx) g.rotateX(rx);
        return g;
      };
      const plate = look(MAT.plaster, PLATE, true);
      holder.add(piece((b) => b.geo(boxGeo(-0.035, 0.035, -0.06, 0.06, 0, 0.008), null, plate)));
      const rockerOn = piece((b) => b.geo(boxGeo(-0.028, 0.028, -0.037, 0.037, 0.006, 0.014, -0.14), null, look(MAT.plaster, 0xfbfaf6, true)));
      const rockerOff = piece((b) => b.geo(boxGeo(-0.028, 0.028, -0.037, 0.037, 0.006, 0.014, 0.14), null, look(MAT.plaster, 0xfbfaf6, true)));
      holder.add(rockerOn, rockerOff);
      const apply = (on) => {
        rockerOn.visible = !!on;
        rockerOff.visible = !on;
      };
      apply(ctx.state?.get(sw.key));
      ctx.state?.on(sw.key, apply);
      ctx.interact?.add(holder, {
        id: sw.id,
        label: () => (ctx.state.get(sw.key) ? '불 끄기' : '불 켜기'),
        onUse: () => {
          sensor.auto = false;
          ctx.state.set(sw.key, !ctx.state.get(sw.key));
        },
      });
      node.add(holder);
    }

    // ── 부딪힘: 이 층 높이에서만 막아요.
    for (const s of F.shapes) {
      const { id, ...shape } = s;
      ctx.collision?.setDynamic?.(id, shape);
    }

    // ── 빛: 등과 창을 재질에 알려 줘요.
    const un = material.uniforms;
    const boxes = [F.rooms[0]?.box, F.rooms[1]?.box];
    boxes.forEach((b, i) => {
      if (b) un.uRoomBox.value[i].set(b.x0, b.x1, b.z0, b.z1);
      else un.uRoomBox.value[i].set(1, -1, 1, -1); // 없는 방
    });
    if (F.way) un.uDoorway.value.set((F.way.x0 + F.way.x1) / 2, F.y + F.way.head / 2, (F.way.a0 + F.way.a1) / 2, 1);
    else un.uDoorway.value.set(0, 0, 0, 0);
    const lampY = F.ceil - 0.06;
    F.lamps.slice(0, un.uLampPos.value.length).forEach((lamp, i) => {
      un.uLampPos.value[i].set(lamp.x, lampY, lamp.z, U.lamp.radius);
      un.uLampCol.value[i].set(...U.lamp.color, 0);
      un.uLampRoom.value[i] = lamp.room;
    });
    F.windows.slice(0, un.uWinPos.value.length).forEach((w, i) => {
      un.uWinPos.value[i].set(w.x, w.y, w.z, 4 * w.halfU * w.halfV);
      un.uWinNrm.value[i].set(w.n[0], 0, w.n[1], w.open);
      un.uWinExt.value[i].set(w.halfU, w.halfV, w.room, w.depth);
    });
    if (F.windows.length > un.uWinPos.value.length) console.warn(`${F.name} 빈 집: 창이 재질의 자리(${un.uWinPos.value.length})보다 많아요.`);
    // 방마다: 벽·바닥·천장 넓이(햇빛이 한 번 되비쳐 방을 채우는 양을 어림하는 데 써요)
    const areas = F.rooms.map(({ box: b }) => {
      const w = b.x1 - b.x0, dp = b.z1 - b.z0, h = F.ceil - F.y;
      return 2 * w * dp + 2 * (w + dp) * h;
    });
    const level = F.lamps.map((lamp) => (ctx.state?.get(lamp.key) ? 1 : 0));
    const SENSOR = U.sensor;
    updaters.push((dt) => {
      const pl = ctx.player;
      if (pl && SENSOR && !ctx.params?.capture) {
        const p = pl.getPose(), m = 0.1;
        const here = Math.abs((pl.feet ?? 0) - F.y) < 0.6 && F.rooms.some(({ box: b }) => p.x > b.x0 - m && p.x < b.x1 + m && p.z > b.z0 - m && p.z < b.z1 + m);
        const dark = (ctx.sun?.elevation ?? 90) < SENSOR.darkBelowDeg;
        if (here && dark && !sensor.auto && F.lamps.every((l) => !ctx.state.get(l.key))) {
          sensor.auto = true;
          for (const l of F.lamps) ctx.state.set(l.key, true);
        }
        if (sensor.auto) {
          if (here) sensor.away = 0;
          else if ((sensor.away += dt) > SENSOR.offAfter) {
            sensor.auto = false;
            for (const l of F.lamps) ctx.state.set(l.key, false);
          }
        }
      }
      // 등은 스위치를 누르면 0.12초쯤에 걸쳐 켜지고 꺼져요.
      F.lamps.forEach((lamp, i) => {
        if (i >= un.uLampCol.value.length) return;
        const target = ctx.state.get(lamp.key) ? 1 : 0;
        if (level[i] !== target) level[i] = target > level[i] ? Math.min(1, level[i] + dt / 0.12) : Math.max(0, level[i] - dt / 0.12);
        un.uLampCol.value[i].w = level[i];
      });
      // 창으로 든 햇빛이 바닥과 벽에 한 번 되비쳐 방을 채우는 양(방마다)
      const sun = un.uSunDir.value;
      const fill = [0, 0];
      for (const w of F.windows) {
        const facing = -(sun.x * w.n[0] + sun.z * w.n[1]); // 해가 창 바깥쪽에 있는 정도
        if (facing <= 0) continue;
        fill[w.room] += 4 * w.halfU * w.halfV * w.open * facing;
      }
      for (let i = 0; i < 2; i++) un.uFill.value[i] = areas[i] ? (U.bounce * fill[i]) / areas[i] : 0;
    });

    api.floors[F.id] = { plan: F, door: pivot, material, lampLevel: () => [...level], doorT: () => tNow };
  }

  return {
    object3d: group,
    plan,
    surfaces: plan.floors.flatMap((F) => F.surfaces),
    update: (dt) => updaters.forEach((fn) => fn(dt)),
    api,
  };
}

const bandOf = (F) => ({
  ...(Number.isFinite(F.band.above) ? { above: F.band.above } : {}),
  ...(Number.isFinite(F.band.below) ? { below: F.band.below } : {}),
});
