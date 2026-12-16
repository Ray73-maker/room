// 화장실(2026-12-16, 사용자가 고름·「모든 층에 화장실은 넣으세요」): 침대 방 서쪽 벽 바깥 남쪽 구석에 1~3층을 같은 자리로 쌓은 작은 탑이에요.
// 2·3층은 침대 방(2층은 빈 집의 침대 쪽) 서쪽 벽에 문을 내고, 1층은 처마 밑을 채워 1층 빈 집 서쪽 벽에서 바로 들어가요.
// 안쪽은 빈 집과 같은 방 안 재질(shading.room)로 그려요: 타일 바닥·벽, 변기, 세면대와 거울 수납장, 샤워기와 커튼,
// 수건걸이, 환풍기, 천장 등과 문 옆 스위치, 서쪽 벽 높은 곳의 작은 불투명 창. 바깥은 건물과 같은 콘크리트예요.
// 3층 문은 벽 구멍과 방 쪽 문틀을 방 코드(src/world/doors.js, DOORS의 'bath')가 만들고, 문짝과 화장실 쪽은 여기서 만들어요.
// 배치 값은 src/layout.js의 BUILDING.bath예요.
import { BoxGeometry, BufferAttribute, BufferGeometry, CircleGeometry, CylinderGeometry, Group, Matrix4, Mesh, MeshBasicMaterial, MeshStandardMaterial } from 'three';
import { createBlocks, look, MAT } from './blocks.js';
import { buildingLines } from './units.js';

const CONCRETE = 0x8e8c87; // 건물 겉과 같은 콘크리트
const FROST = 0xd3d7d8; // 불투명 유리(밖에서)
const WALL_TILE = 0xeeece6; // 벽 타일(흰색)
const FLOOR_TILE = 0xa9a8a3; // 바닥 타일(회색)
const CEIL = 0xf3f2ee;
const TRIM = 0xf5f3ee;
const PORCELAIN = 0xf7f7f4; // 변기·세면대
const CHROME = 0xc4c8cb;
const MIRROR = 0xc9d2d6; // 거울(비치지는 않고 밝은 은빛으로)
const CURTAIN = 0xc9d5d8; // 샤워 커튼
const TOWEL = 0xb8c9cf;
const STONE = 0xb9b4aa; // 문턱
const PLATE = 0xf2f0ea;
const DARK = 0x3a3c3e;
const LEAF = 0xf3f1ec; // 문짝(흰 칠)
const OPEN_SECONDS = 0.6;

const ease = (t) => t * t * (3 - 2 * t);

/** 화장실 배치를 숫자로만 만들어요(three 없이 시험할 수 있어요). */
export function bathPlan(L) {
  const B = L.BUILDING, BB = B.bath, U = B.units, I = BB.inner;
  const ln = buildingLines(L);
  const clad = B.clad, sh = U.shell;
  const X0 = I.x0 - BB.wall, Z0 = I.z0 - BB.wall, Z1 = I.z1 + BB.wall;
  const door = L.DOORS.find((d) => d.id === 'bath');
  const half = (B.second + B.ground) / 2;
  const R = L.ROOMS.bed;
  const floors = [
    { id: '3f', name: '3층', y: 0, ceil: L.CEILING_H, x1: I.x1, sideX: R.x0, a0: door.a0, a1: door.a1,
      band: { above: B.second / 2 }, doorKey: `door.${door.id}.open`, lightKey: 'bath.3f.light', sideLightKey: 'light.bed-ceiling.on', side: 'room' },
    { id: '2f', name: '2층', y: B.second, ceil: B.second + U.ceiling, x1: I.x1, sideX: R.x0, a0: door.a0, a1: door.a1,
      band: { above: half, below: B.second / 2 }, doorKey: 'bath.2f.door.open', lightKey: 'bath.2f.light', sideLightKey: 'unit.2f.light.bed', side: '2f' },
    { id: '1f', name: '1층', y: B.ground, ceil: ln.soffit, x1: ln.gx0 - BB.groundEast, sideX: ln.gx0, a0: BB.groundDoor.a0, a1: BB.groundDoor.a1,
      band: { below: half }, doorKey: 'bath.1f.door.open', lightKey: 'bath.1f.light', sideLightKey: 'unit.1f.light.hall', side: '1f' },
  ];
  const j = BB.door.jamb;
  for (const F of floors) {
    F.x0 = I.x0;
    F.z0 = I.z0;
    F.z1 = I.z1;
    F.floorY = F.y - BB.drop;
    // 동쪽 바깥 끝: 2·3층은 건물 서쪽 면, 1층은 1층 유리벽 자리
    F.eastOuter = F.id === '1f' ? ln.gx0 : ln.xW;
    F.box = { x0: I.x0, x1: F.x1, z0: I.z0, z1: I.z1 };
    // 디딤면: 화장실 바닥과 문 자리(문턱)까지
    F.surfaces = [{ x0: I.x0, x1: F.sideX, z0: I.z0, z1: I.z1, y: F.floorY }];
    const band = { ...(Number.isFinite(F.band.above) ? { above: F.band.above } : {}), ...(Number.isFinite(F.band.below) ? { below: F.band.below } : {}) };
    const box = (id, x0, x1, z0, z1) => ({ id: `bath:${F.id}:${id}`, type: 'box', x0, x1, z0, z1, ...band });
    const toilet = toiletAt(F, BB), sink = sinkAt(F);
    F.shapes = [
      box('west', X0 - clad, I.x0, Z0 - clad, Z1 + clad),
      box('north', X0 - clad, F.eastOuter, Z0 - clad, I.z0),
      box('south', X0 - clad, F.eastOuter, I.z1, Z1 + clad),
      box('east-n', F.x1, F.eastOuter, I.z0, F.a0 + j),
      box('east-s', F.x1, F.eastOuter, F.a1 - j, I.z1),
      box('toilet', I.x0, toilet.x + toilet.rx + 0.02, toilet.z - 0.2, toilet.z + 0.2),
      box('sink', I.x0, I.x0 + sink.depth, sink.z0, sink.z1),
    ];
  }
  return {
    X0, Z0, Z1, floors, lines: ln,
    // 땅이 없는 자리(탑이 선 곳): 1층은 처마 밑까지예요.
    solid: { x0: X0 - clad, x1: ln.gx0 + clad, z0: Z0 - clad, z1: Z1 + clad },
  };
}

// 물건 자리(층마다 같아요): 서쪽 벽에 변기와 세면대, 북쪽 끝은 샤워 자리예요.
const toiletAt = (F, BB) => ({ x: F.x0 + 0.44, z: (BB.window.a0 + BB.window.a1) / 2 - 0.05, rx: 0.2, rz: 0.18 });
const sinkAt = (F) => ({ z0: F.z1 - 0.65, z1: F.z1 - 0.15, depth: 0.42 });
const showerZ = (F) => F.z0 + 0.65; // 샤워 커튼 봉의 자리(z)

/**
 * @param {object} ctx
 * @param {{ room: () => import('three').ShaderMaterial, facade: import('three').Material, sides?: Record<string, import('three').Material> }} opts
 *   room(): 층마다 따로 쓰는 방 안 재질, facade: 바깥 콘크리트, sides: 문 바깥쪽(2층·1층 빈 집) 재질
 */
export function createBath(ctx, { room, facade, sides = {} }) {
  const L = ctx.layout;
  const B = L.BUILDING, BB = B.bath, U = B.units;
  const plan = bathPlan(L);
  const { X0, Z0, Z1, lines: ln } = plan;
  const clad = B.clad, sh = U.shell;
  const foot = B.ground - 1.2;
  const parapetTop = B.roofTop + B.parapet;
  const group = new Group();
  group.name = '화장실';
  const updaters = [];
  const api = { plan, floors: {} };

  // ── 바깥(1~3층을 한 번에): 서·북·남쪽 콘크리트 벽, 지붕, 난간 덮개, 1층 처마 밑 동쪽 면
  const kf = createBlocks();
  const concrete = look(MAT.concrete, CONCRETE);
  const W = BB.window;
  const winHoles = plan.floors.map((F) => ({ a0: W.a0, a1: W.a1, y0: F.y + W.y0, y1: F.y + W.y1 }));
  const dOut = clad + sh;
  kf.wall('z', X0 - clad, -1, Z0 - clad, Z1 + clad, foot, parapetTop, dOut, winHoles, concrete);
  // 북·남쪽 면은 서쪽 면이 덮은 모서리 뒤에서 시작해요(같은 면이 겹치면 빗금이 생겨요).
  const soffit = ln.soffit;
  for (const [at, out] of [[Z0 - clad, -1], [Z1 + clad, 1]]) {
    kf.wall('x', at, out, X0 + sh, ln.xW, soffit, parapetTop, dOut, [], concrete);
    // 1층: 처마 밑을 채워 1층 유리벽 자리까지(남쪽은 바깥으로 드러난 모서리까지 덮어요)
    kf.wall('x', at, out, X0 + sh, out > 0 ? ln.gx0 + clad : ln.gx0, foot, soffit, dOut, [], concrete);
  }
  // 1층 동쪽 면 가운데 1층 빈 집 밖으로 드러난 곳(처마 밑, 1층 남쪽 유리벽보다 남쪽)
  kf.wall('z', ln.gx0 + clad, 1, ln.gzS2, Z1 + clad - dOut, foot, soffit, dOut, [], concrete);
  // 지붕판(벽 안쪽만, 바깥 면과 겹치지 않게)과 난간 덮개
  kf.box(X0 + sh, ln.xW, L.CEILING_H + 0.03, B.roofTop, Z0 + sh, Z1 - sh, concrete);
  const coping = look(MAT.metal, 0x5b5d5f);
  kf.box(X0 - clad - 0.01, X0 + sh + 0.01, parapetTop, parapetTop + 0.03, Z0 - clad - 0.01, Z1 + clad + 0.01, coping);
  kf.box(X0 + sh + 0.01, ln.xW, parapetTop, parapetTop + 0.03, Z0 - clad - 0.01, Z0 + sh + 0.01, coping);
  kf.box(X0 + sh + 0.01, ln.xW, parapetTop, parapetTop + 0.03, Z1 - sh - 0.01, Z1 + clad + 0.01, coping);
  // 작은 창: 짙은 창틀과 불투명 유리(밖에서 보이는 면)
  const frost = look(MAT.plaster, FROST);
  const frameDark = look(MAT.metal, 0x2a2c2e);
  const paneX = X0 + sh; // 겉 콘크리트와 안쪽 타일 벽 사이(안팎 창 옆면이 제 빛을 받게)
  for (const h of winHoles) {
    kf.box(paneX - 0.03, paneX, h.y0, h.y1, h.a0, h.a1, (nx) => (nx < -0.5 ? frost : null));
    for (const [a0, a1] of [[h.a0, h.a0 + 0.035], [h.a1 - 0.035, h.a1]]) kf.box(paneX - 0.045, paneX, h.y0, h.y1, a0, a1, frameDark);
    for (const [y0, y1] of [[h.y0, h.y0 + 0.035], [h.y1 - 0.035, h.y1]]) kf.box(paneX - 0.045, paneX, y0, y1, h.a0, h.a1, frameDark);
  }
  const outside = new Mesh(kf.build(), facade);
  outside.name = '화장실 바깥';
  outside.userData.static = true;
  group.add(outside);

  for (const F of plan.floors) {
    const material = room();
    const node = new Group();
    node.name = `${F.name} 화장실`;
    group.add(node);
    const k = createBlocks();
    const wallTile = look(MAT.tile, WALL_TILE, true);
    const floorTile = look(MAT.tile, FLOOR_TILE, true);
    const ceilLook = look(MAT.plaster, CEIL, true);
    const trim = look(MAT.plaster, TRIM, true);
    const porcelain = look(MAT.plaster, PORCELAIN, true);
    const chrome = look(MAT.metal, CHROME, true);
    const dark = look(MAT.metal, DARK, true);
    const lampLook = look(MAT.lamp, 0xfffaf0, true);
    const { x0, x1, z0, z1, floorY: fy, ceil } = F;
    const j = BB.door.jamb, T = BB.door.thickness, head = F.y + BB.door.head;

    // ── 바닥·천장
    k.box(x0, x1, fy - 0.06, fy, z0, z1, (nx, ny) => (ny > 0.5 ? floorTile : null));
    k.box(x0, x1, ceil, ceil + 0.05, z0, z1, ceilLook);

    // ── 벽(타일): 서·북·남쪽은 겉 콘크리트 안쪽에 덧댄 벽, 동쪽은 문이 난 얇은 벽
    const inWall = BB.wall - sh;
    const doorHole = { a0: F.a0, a1: F.a1, y0: fy, y1: head, kind: 'door' };
    k.wall('z', x0, 1, z0 - inWall, z1 + inWall, fy, ceil, inWall, [{ a0: W.a0, a1: W.a1, y0: F.y + W.y0, y1: F.y + W.y1 }], wallTile);
    k.wall('x', z0, 1, x0, x1, fy, ceil, inWall, [], wallTile);
    k.wall('x', z1, -1, x0, x1, fy, ceil, inWall, [], wallTile);
    // 동쪽 벽: 3·2층은 침대 방 서쪽 벽 바깥면까지(그 바깥면과 맞닿는 면은 만들지 않아요), 1층은 빈 집 쪽 벽 뒤까지
    const eastIn = F.id === '1f' ? ln.gx0 - sh : ln.xW;
    k.wall('z', x1, -1, z0, z1, fy, ceil, eastIn - x1, [doorHole], (nx) => (nx > 0.5 ? null : wallTile));

    // ── 창: 안쪽에서 본 불투명 유리와 창턱
    const pane = look(MAT.plaster, 0xe8eced, true);
    k.box(paneX, paneX + 0.004, F.y + W.y0, F.y + W.y1, W.a0, W.a1, (nx) => (nx > 0.5 ? pane : null));
    k.box(paneX, x0 + 0.03, F.y + W.y0 - 0.02, F.y + W.y0 + 0.01, W.a0 - 0.02, W.a1 + 0.02, trim);

    // ── 문틀(화장실 쪽): 3층은 방 쪽 문틀이 벽 두께까지 덮어서, 그 바깥(덧댄 벽 두께)만 이어요.
    const sideMat = F.side === 'room' ? null : sides[F.side] ?? null;
    const ks = createBlocks(); // 문 바깥쪽(2·1층 빈 집 빛)
    const frameEnd = F.side === 'room' ? ln.xW - 0.012 : F.sideX + 0.012;
    // 닫힌 문짝의 바깥 면(x1 + T)에서 나눠요. 그 바깥쪽 문틀과 문턱은 옆방 빛을 받아야, 화장실 불이 꺼져 있어도
    // 문짝 앞에 검은 띠가 생기지 않아요(2026-12-16, 사용자 사진 「여기 이상」).
    const xm = x1 + T;
    const jambs = (kk, xa, xb) => {
      kk.box(xa, xb, fy, head, F.a0, F.a0 + j, trim);
      kk.box(xa, xb, fy, head, F.a1 - j, F.a1, trim);
      kk.box(xa, xb, head - j, head, F.a0 + j, F.a1 - j, trim);
    };
    jambs(k, x1 - 0.012, xm);
    if (sideMat) jambs(ks, xm, frameEnd);
    else {
      // 3층: 방 쪽 문틀(src/world/doors.js)과 같은 재질로 문짝 앞까지 이어요.
      const frameMat = ctx.materials?.get?.('doorFrame') ?? new MeshStandardMaterial({ color: TRIM, roughness: 0.5 });
      const piece = (xa, xb, ya, yb, za, zb) => {
        const m = new Mesh(new BoxGeometry(xb - xa, yb - ya, zb - za), frameMat);
        m.position.set((xa + xb) / 2, (ya + yb) / 2, (za + zb) / 2);
        m.receiveShadow = false; // 좁게 들어간 면이라 그림자 가장자리가 거칠게 보여서 받지 않아요(src/world/doors.js와 같아요)
        m.userData.static = true;
        node.add(m);
      };
      piece(xm, frameEnd, F.y, head, F.a0, F.a0 + j);
      piece(xm, frameEnd, F.y, head, F.a1 - j, F.a1);
      piece(xm, frameEnd, head - j, head, F.a0 + j, F.a1 - j);
    }
    // 문선(넓은 테): 화장실 쪽, 그리고 빈 집 쪽
    const casing = 0.05, ct = 0.012;
    const casings = (kk, xa, xb) => {
      kk.box(xa, xb, fy, head + casing, F.a0 - casing, F.a0, trim);
      kk.box(xa, xb, fy, head + casing, F.a1, F.a1 + casing, trim);
      kk.box(xa, xb, head, head + casing, F.a0, F.a1, trim);
    };
    casings(k, x1 - ct, x1);
    if (sideMat) casings(ks, F.sideX, F.sideX + ct);
    // 문턱(돌): 문 자리 바닥 전체. 방·빈 집 쪽 절반은 그쪽 빛을 받는 재질로 그려요(화장실 불이 꺼져 있어도 검게 보이지 않게).
    const stone = look(MAT.floor, STONE, true);
    k.box(x1 - 0.012, xm, fy - 0.02, F.y + BB.threshold, F.a0 + j, F.a1 - j, stone);
    if (sideMat) ks.box(xm, F.sideX, fy - 0.02, F.y + BB.threshold, F.a0 + j, F.a1 - j, stone);
    else {
      const sill = new Mesh(new BoxGeometry(F.sideX - xm, BB.threshold + 0.02, F.a1 - F.a0 - 2 * j), new MeshStandardMaterial({ color: STONE, roughness: 0.5 }));
      sill.position.set((xm + F.sideX) / 2, F.y + (BB.threshold - 0.02) / 2, (F.a0 + F.a1) / 2);
      sill.receiveShadow = true;
      sill.userData.static = true;
      node.add(sill);
    }

    // ── 걸레받이 대신 바닥 타일과 벽 타일이 만나요.
    // 천장 등: 볼록한 둥근 욕실등(회색 받침 테와 우윳빛 갓). 납작한 흰 판은 꺼져 있으면 흰 천장에 묻혀 안 보였어요(2026-12-16).
    const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2 + 0.2, S = BB.lamp.size / 2, drop = BB.lamp.drop;
    {
      const fitting = look(MAT.metal, 0x9a9da0, true);
      const ring = new CylinderGeometry(S, S, 0.018, 40);
      k.geo(ring, new Matrix4().makeTranslation(cx, ceil - 0.009, cz), fitting);
      ring.dispose();
      const shade = new CylinderGeometry(S * 0.9, S * 0.6, drop, 40);
      k.geo(shade, new Matrix4().makeTranslation(cx, ceil - 0.018 - drop / 2, cz), lampLook);
      shade.dispose();
    }

    // ── 환풍기(샤워 자리 위 천장): 흰 틀과 짙은 살
    const fx = x0 + 0.75, fz = z0 + 0.35;
    k.box(fx - 0.12, fx + 0.12, ceil - 0.012, ceil, fz - 0.12, fz + 0.12, trim);
    for (let i = -3; i <= 3; i++) k.box(fx - 0.09, fx + 0.09, ceil - 0.014, ceil - 0.012, fz + i * 0.025 - 0.006, fz + i * 0.025 + 0.006, dark);

    // ── 샤워: 북쪽 벽에 수전·세로 봉·샤워 머리, 바닥 배수구, 커튼 봉과 한쪽으로 모은 커튼
    const sx = x0 + 0.75, wallN = z0;
    const cyl = (r, h, at, rot = null, lk = chrome, sx2 = 1, sz2 = 1, seg = 16) => {
      const g = new CylinderGeometry(r, r, h, seg);
      const m = new Matrix4();
      if (rot) m.multiply(rot);
      m.premultiply(new Matrix4().makeTranslation(at[0], at[1], at[2]));
      g.scale(sx2, 1, sz2);
      k.geo(g, m, lk);
      g.dispose();
    };
    cyl(0.011, 1.1, [sx, fy + 1.45, wallN + 0.045]);
    k.box(sx - 0.09, sx + 0.09, fy + 0.95, fy + 1.05, wallN, wallN + 0.06, chrome);
    k.box(sx - 0.012, sx + 0.012, fy + 1.98, fy + 2.0, wallN, wallN + 0.25, chrome);
    cyl(0.085, 0.02, [sx, fy + 1.97, wallN + 0.26]);
    k.box(sx - 0.07, sx + 0.07, fy - 0.001, fy + 0.002, z0 + 0.25, z0 + 0.39, dark);
    const rodZ = showerZ(F);
    cyl(0.011, x1 - x0, [(x0 + x1) / 2, fy + 2.02, rodZ], new Matrix4().makeRotationZ(Math.PI / 2));
    // 커튼: 서쪽 끝에 모아 둔 주름(얇은 판 여러 장이 지그재그로)
    const curtain = look(MAT.plaster, CURTAIN, true);
    for (let i = 0; i < 6; i++) {
      const a = x0 + 0.02 + i * 0.07;
      const dz = (i % 2 ? 0.03 : -0.03);
      k.box(a, a + 0.075, fy + 0.25, fy + 2.0, rodZ + dz - 0.004, rodZ + dz + 0.004, curtain);
    }

    // ── 변기(서쪽 벽, 창 아래): 받침, 몸통, 닫힌 뚜껑, 물통, 누름단추
    const t = toiletAt(F, BB);
    cyl(1, 0.3, [t.x - 0.03, fy + 0.15, t.z], null, porcelain, 0.13, 0.11, 24);
    cyl(1, 0.1, [t.x, fy + 0.35, t.z], null, porcelain, t.rx, t.rz, 28);
    // 뚜껑 밑: 그릇 안쪽은 그늘진 사기 빛, 그 한가운데에 고인 물(그릇을 파지 않고 원판 두 장으로 깊이를 흉내 내요)
    cyl(1, 0.004, [t.x + 0.02, fy + 0.402, t.z], null, look(MAT.plaster, 0xdcdfdb, true), t.rx - 0.05, t.rz - 0.045, 24);
    cyl(1, 0.004, [t.x + 0.035, fy + 0.404, t.z], null, look(MAT.plaster, 0xb9cdd4, true), t.rx - 0.115, t.rz - 0.095, 20);
    k.box(x0, x0 + 0.2, fy + 0.4, fy + 0.8, t.z - 0.19, t.z + 0.19, porcelain);
    cyl(0.02, 0.01, [x0 + 0.1, fy + 0.805, t.z], null, chrome);
    // 수건걸이(변기 위, 창 아래)와 걸린 수건
    const barX = x0 + 0.06, barY = fy + 1.3;
    cyl(0.009, 0.5, [barX, barY, t.z], new Matrix4().makeRotationX(Math.PI / 2));
    for (const zz of [t.z - 0.25, t.z + 0.25]) k.box(x0, barX + 0.01, barY - 0.015, barY + 0.015, zz - 0.01, zz + 0.01, chrome);
    const towel = look(MAT.plaster, TOWEL, true);
    k.box(barX - 0.018, barX - 0.009, barY - 0.42, barY + 0.01, t.z - 0.17, t.z + 0.17, towel);
    k.box(barX + 0.009, barX + 0.018, barY - 0.32, barY + 0.01, t.z - 0.17, t.z + 0.17, towel);
    k.box(barX - 0.018, barX + 0.018, barY + 0.005, barY + 0.02, t.z - 0.17, t.z + 0.17, towel);

    // ── 세면대(벽에 단 수납장 위 상판과 우묵한 그릇), 수전, 그 위 거울 수납장
    const s = sinkAt(F), sz = (s.z0 + s.z1) / 2;
    k.box(x0, x0 + s.depth, fy + 0.45, fy + 0.8, s.z0, s.z1, porcelain);
    k.box(x0 + s.depth - 0.002, x0 + s.depth + 0.002, fy + 0.5, fy + 0.75, sz - 0.001, sz + 0.001, dark); // 두 짝 사이 틈
    // 상판은 그릇 둘레만 남기고(네 토막), 그 안에 비탈진 네 벽과 바닥으로 오목한 그릇을 만들어요
    // (처음에는 상판 위에 납작한 원판만 그려서 평평해 보였어요. 2026-12-16 사용자: 「세면대가 평평해보여요」).
    {
      const tx0 = x0, tx1 = x0 + s.depth + 0.01, tz0 = s.z0 - 0.01, tz1 = s.z1 + 0.01, ty0 = fy + 0.8, ty1 = fy + 0.84;
      const bx0 = x0 + 0.11, bx1 = x0 + s.depth - 0.025, bz0 = s.z0 + 0.045, bz1 = s.z1 - 0.045; // 그릇 입구
      const deep = 0.105, inX = 0.05, inZ = 0.06; // 깊이, 바닥이 입구보다 안으로 들어온 만큼
      k.box(tx0, bx0, ty0, ty1, tz0, tz1, porcelain);
      k.box(bx1, tx1, ty0, ty1, tz0, tz1, porcelain);
      k.box(bx0, bx1, ty0, ty1, tz0, bz0, porcelain);
      k.box(bx0, bx1, ty0, ty1, bz1, tz1, porcelain);
      const A = [[bx0, ty1, bz0], [bx1, ty1, bz0], [bx1, ty1, bz1], [bx0, ty1, bz1]]; // 입구 네 귀
      const yb = ty1 - deep;
      const Bq = [[bx0 + inX, yb, bz0 + inZ], [bx1 - inX, yb, bz0 + inZ], [bx1 - inX, yb, bz1 - inZ], [bx0 + inX, yb, bz1 - inZ]]; // 바닥 네 귀
      const quads = [];
      for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; quads.push([A[i], A[j], Bq[j], Bq[i]]); }
      quads.push([Bq[0], Bq[1], Bq[2], Bq[3]]);
      const pos = [];
      const centre = [(bx0 + bx1) / 2, ty1, (bz0 + bz1) / 2];
      for (const q of quads) {
        // 면이 그릇 안쪽(가운데 위)을 보게 감는 방향을 맞춰요.
        const [p, r, t] = q;
        const ux = r[0] - p[0], uy = r[1] - p[1], uz = r[2] - p[2], vx = t[0] - p[0], vy = t[1] - p[1], vz = t[2] - p[2];
        const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
        const toC = (centre[0] - p[0]) * nx + (centre[1] + 0.2 - p[1]) * ny + (centre[2] - p[2]) * nz;
        const o = toC >= 0 ? [0, 1, 2, 0, 2, 3] : [0, 2, 1, 0, 3, 2];
        for (const i of o) pos.push(...q[i]);
      }
      const g = new BufferGeometry();
      g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3));
      g.computeVertexNormals();
      k.geo(g, null, look(MAT.plaster, 0xeef0ef, true));
      cyl(0.02, 0.004, [(bx0 + bx1) / 2, yb + 0.002, sz], null, dark); // 물 빠지는 구멍
    }
    cyl(0.014, 0.14, [x0 + 0.06, fy + 0.91, sz], null, chrome);
    k.box(x0 + 0.06, x0 + 0.17, fy + 0.965, fy + 0.985, sz - 0.012, sz + 0.012, chrome);
    k.box(x0 + 0.04, x0 + 0.08, fy + 0.995, fy + 1.005, sz - 0.05, sz + 0.05, chrome); // 손잡이
    const cab0 = fy + 1.15, cab1 = fy + 1.8, cd = 0.13;
    k.box(x0, x0 + cd, cab0, cab1, s.z0, s.z1, (nx) => (nx > 0.5 ? null : trim));
    k.box(x0 + cd - 0.003, x0 + cd, cab0 + 0.012, cab1 - 0.012, s.z0 + 0.012, s.z1 - 0.012, look(MAT.metal, MIRROR, true));
    k.box(x0 + cd - 0.003, x0 + cd, cab0, cab0 + 0.012, s.z0, s.z1, trim);
    k.box(x0 + cd - 0.003, x0 + cd, cab1 - 0.012, cab1, s.z0, s.z1, trim);
    k.box(x0 + cd - 0.003, x0 + cd, cab0, cab1, s.z0, s.z0 + 0.012, trim);
    k.box(x0 + cd - 0.003, x0 + cd, cab0, cab1, s.z1 - 0.012, s.z1, trim);
    // 거울 위 가로 등: 천장 등과 함께 켜져 얼굴 쪽을 비춰요.
    const VL = BB.vanity, vy = cab1 + 0.05;
    k.box(x0, x0 + VL.depth, vy, vy + VL.h, s.z0 + 0.04, s.z1 - 0.04, look(MAT.metal, 0x9a9da0, true));
    k.box(x0 + VL.depth, x0 + VL.depth + 0.014, vy + 0.006, vy + VL.h - 0.006, s.z0 + 0.05, s.z1 - 0.05, lampLook);

    // ── 눌러 쓰는 것(2026-12-16, 점검 문제 6): 세면대 물, 샤워기 물, 변기 뚜껑과 물 내리기.
    // 물줄기는 빛을 받지 않는 옅은 색이고, 누르는 자리는 보이지 않는 판이에요. 손이 닿는 거리(PLAYER.reach)를 따라요.
    const waterMat = new MeshBasicMaterial({ color: 0xcfe4ee, transparent: true, opacity: 0.5, depthWrite: false });
    const unseen = new MeshBasicMaterial({ visible: false });
    const plate = (ax0, ax1, ay0, ay1, az0, az1) => {
      const m = new Mesh(new BoxGeometry(ax1 - ax0, ay1 - ay0, az1 - az0), unseen);
      m.position.set((ax0 + ax1) / 2, (ay0 + ay1) / 2, (az0 + az1) / 2);
      node.add(m);
      return m;
    };
    const toggle = (key) => () => ctx.state.set(key, !ctx.state.get(key));
    // 세면대 수도: 꼭지 끝에서 그릇으로 떨어지는 물줄기
    const tapKey = `bath.${F.id}.tap`;
    const tapStream = new Mesh(new CylinderGeometry(0.005, 0.007, 0.225, 8), waterMat); // 꼭지 끝에서 그릇 바닥까지
    tapStream.position.set(x0 + 0.165, fy + 0.8525, sz);
    tapStream.visible = !!ctx.state?.get(tapKey);
    node.add(tapStream);
    ctx.state?.on(tapKey, (v) => { tapStream.visible = !!v; });
    ctx.interact?.add(plate(x0 + 0.02, x0 + 0.2, fy + 0.845, fy + 1.03, sz - 0.07, sz + 0.07), {
      id: `bath.${F.id}.tap`, label: () => (ctx.state.get(tapKey) ? '물 잠그기' : '물 틀기'), onUse: toggle(tapKey),
    });
    // 샤워기: 머리에서 바닥까지 가는 물줄기 여러 가닥(틀면 천천히 돌아 반짝여요)
    const showerKey = `bath.${F.id}.shower`;
    const rain = new Group();
    rain.position.set(sx, 0, wallN + 0.26);
    const dropGeo = new CylinderGeometry(0.0022, 0.004, 1.95, 5);
    for (let i = 0; i < 14; i++) {
      const a = i * 2.4, r = 0.012 + 0.06 * (((i * 7) % 14) / 14);
      const drop = new Mesh(dropGeo, waterMat);
      drop.position.set(r * Math.cos(a), fy + 0.985, r * Math.sin(a));
      rain.add(drop);
    }
    rain.visible = !!ctx.state?.get(showerKey);
    node.add(rain);
    ctx.state?.on(showerKey, (v) => { rain.visible = !!v; });
    ctx.interact?.add(plate(sx - 0.11, sx + 0.11, fy + 0.9, fy + 1.1, wallN, wallN + 0.08), {
      id: `bath.${F.id}.shower`, label: () => (ctx.state.get(showerKey) ? '샤워기 잠그기' : '샤워기 틀기'), onUse: toggle(showerKey),
    });
    // 변기: 뚜껑(물통 쪽 경첩)을 눌러 여닫고, 물통 위 단추로 물을 내려요(고인 물이 돌며 빠졌다가 다시 차요).
    const lidKey = `bath.${F.id}.lid`;
    const kl = createBlocks();
    const hingeX = t.x + 0.01 - (t.rx + 0.01) - 0.005;
    {
      const g = new CylinderGeometry(1, 1, 0.025, 28);
      g.scale(t.rx + 0.01, 1, t.rz + 0.005);
      kl.geo(g, new Matrix4().makeTranslation(t.x + 0.01 - hingeX, 0.0125, 0), porcelain);
      g.dispose();
    }
    const lidPivot = new Group();
    lidPivot.position.set(hingeX, fy + 0.4, t.z);
    lidPivot.add(new Mesh(kl.build(), material));
    node.add(lidPivot);
    const LID_OPEN = (96 * Math.PI) / 180;
    let lidT = ctx.state?.get(lidKey) ? 1 : 0;
    lidPivot.rotation.z = ease(lidT) * LID_OPEN;
    ctx.interact?.add(plate(hingeX, t.x + t.rx + 0.03, fy + 0.1, fy + 0.45, t.z - t.rz - 0.01, t.z + t.rz + 0.01), {
      id: `bath.${F.id}.lid`, label: () => (ctx.state.get(lidKey) ? '변기 뚜껑 닫기' : '변기 뚜껑 열기'), onUse: toggle(lidKey),
    });
    const swirl = new Mesh(new CircleGeometry(1, 20), waterMat);
    swirl.rotation.x = -Math.PI / 2;
    swirl.position.set(t.x + 0.035, fy + 0.407, t.z);
    swirl.visible = false;
    node.add(swirl);
    let flush = 0; // 물 내리는 중이면 남은 시간(초)
    ctx.interact?.add(plate(x0, x0 + 0.21, fy + 0.72, fy + 0.84, t.z - 0.19, t.z + 0.19), {
      id: `bath.${F.id}.flush`, label: '물 내리기', onUse: () => { flush = 2.6; },
    });
    updaters.push((dt) => {
      if (rain.visible) rain.rotation.y += dt * 7;
      const goal = ctx.state.get(lidKey) ? 1 : 0;
      if (lidT !== goal) {
        lidT = goal > lidT ? Math.min(1, lidT + dt / 0.5) : Math.max(0, lidT - dt / 0.5);
        lidPivot.rotation.z = ease(lidT) * LID_OPEN;
      }
      if (flush > 0) {
        flush = Math.max(0, flush - dt);
        const q = flush / 2.6; // 1 → 0
        swirl.visible = flush > 0;
        swirl.scale.set((t.rx - 0.06) * (0.25 + 0.75 * q), (t.rz - 0.05) * (0.25 + 0.75 * q), 1);
        swirl.rotation.z += dt * 9;
      }
    });

    const body = new Mesh(k.build(), material);
    body.name = `${F.name} 화장실 안`;
    body.userData.static = true;
    node.add(body);
    if (sideMat) {
      const sideMesh = new Mesh(ks.build(), sideMat);
      sideMesh.name = `${F.name} 화장실 문틀(바깥쪽)`;
      node.add(sideMesh);
    }

    // ── 문짝: 남쪽 문틀에 경첩, 화장실 안쪽(서쪽)으로 열려요. 닫히면 바깥쪽 면은 옆방 빛을, 열리면 화장실 빛을 받아요.
    const width = F.a1 - F.a0 - 2 * j;
    const pivot = new Group();
    pivot.name = `${F.name} 화장실 문`;
    pivot.position.set(x1, 0, F.a1 - j);
    node.add(pivot);
    const y0 = F.y + BB.threshold + 0.004, y1 = head - j - 0.003;
    const leafWhite = look(MAT.plaster, LEAF, true);
    const handle = look(MAT.metal, CHROME, true);
    const leafPart = (faceSide, withHandle) => {
      const b = createBlocks();
      // 문짝 판: 닫힌 자리에서 x 0..T(바깥쪽이 +x), z -width..0
      b.box(0, T, y0, y1, -width + 0.003, -0.003, (nx) => (faceSide === 'bath' ? (nx < -0.5 ? leafWhite : null) : (nx < -0.5 ? null : leafWhite)));
      if (withHandle) {
        const sgn = faceSide === 'bath' ? -1 : 1;
        const xf = faceSide === 'bath' ? 0 : T;
        const zH = -width + 0.07;
        b.box(Math.min(xf, xf + sgn * 0.006), Math.max(xf, xf + sgn * 0.006), 0.96 + F.y, 1.04 + F.y, zH - 0.03, zH + 0.03, handle);
        b.box(Math.min(xf + sgn * 0.04, xf + sgn * 0.058), Math.max(xf + sgn * 0.04, xf + sgn * 0.058), 0.99 + F.y, 1.01 + F.y, zH - 0.0, zH + 0.13, handle);
        b.box(Math.min(xf + sgn * 0.006, xf + sgn * 0.045), Math.max(xf + sgn * 0.006, xf + sgn * 0.045), 0.985 + F.y, 1.015 + F.y, zH - 0.012, zH + 0.012, handle);
      }
      return b.build();
    };
    const inner = new Mesh(leafPart('bath', true), material);
    const outerGeo = leafPart('side', true);
    const outerBath = new Mesh(outerGeo, material);
    let outerSide;
    if (F.side === 'room') {
      // 3층: 방 쪽 면은 방의 문짝과 같은 재질(방의 빛)로 그려요.
      outerSide = new Group();
      const leafGeo = createBlocks();
      leafGeo.box(0, T, y0, y1, -width + 0.003, -0.003, (nx) => (nx < -0.5 ? null : leafWhite));
      const knobGeo = createBlocks();
      const zH = -width + 0.07;
      knobGeo.box(T, T + 0.006, 0.96, 1.04, zH - 0.03, zH + 0.03, handle);
      knobGeo.box(T + 0.04, T + 0.058, 0.99, 1.01, zH, zH + 0.13, handle);
      knobGeo.box(T + 0.006, T + 0.045, 0.985, 1.015, zH - 0.012, zH + 0.012, handle);
      outerSide.add(new Mesh(leafGeo.build(), ctx.materials?.get?.('doorLeaf') ?? material));
      outerSide.add(new Mesh(knobGeo.build(), ctx.materials?.get?.('metalHandle') ?? material));
    } else {
      outerSide = new Mesh(outerGeo, sideMat ?? material);
    }
    for (const m of [inner, outerBath, outerSide]) {
      m.name = `${F.name} 화장실 문짝`;
      pivot.add(m);
    }
    const openAngle = (BB.door.openDeg * Math.PI) / 180;
    let tNow = ctx.state?.get(F.doorKey) ? 1 : 0;
    const bandOf = { ...(Number.isFinite(F.band.above) ? { above: F.band.above } : {}), ...(Number.isFinite(F.band.below) ? { below: F.band.below } : {}) };
    const place = (atRest) => {
      const th = openAngle * ease(tNow);
      pivot.rotation.y = th;
      outerBath.visible = tNow > 0.4;
      outerSide.visible = !outerBath.visible;
      const id = `bath:${F.id}:door`;
      if (!atRest) {
        ctx.collision?.setDynamic?.(id, null);
        return;
      }
      // 문짝 판(두께 T)의 가운데 선: 경첩에서 문짝 방향(-sin, -cos)으로 width, 두께 방향(cos, -sin)으로 T/2
      const dx = -Math.sin(th), dz = -Math.cos(th), nx = Math.cos(th), nz = -Math.sin(th);
      const ox = pivot.position.x + nx * (T / 2), oz = pivot.position.z + nz * (T / 2);
      ctx.collision?.setDynamic?.(id, { type: 'segment', x0: ox, z0: oz, x1: ox + dx * width, z1: oz + dz * width, thickness: T, ...bandOf });
    };
    place(true);
    ctx.interact?.add(pivot, {
      id: `bath.${F.id}.door`,
      label: () => (ctx.state.get(F.doorKey) ? '문 닫기' : '문 열기'),
      onUse: () => ctx.state.set(F.doorKey, !ctx.state.get(F.doorKey)),
    });
    updaters.push((dt) => {
      const target = ctx.state.get(F.doorKey) ? 1 : 0;
      if (tNow === target) return;
      tNow = tNow < target ? Math.min(target, tNow + dt / OPEN_SECONDS) : Math.max(target, tNow - dt / OPEN_SECONDS);
      place(tNow === target);
    });

    // ── 스위치: 화장실 안 문 옆 벽, 그리고 문 밖 벽(한국 욕실처럼). 둘 다 같은 불을 켜고 꺼요.
    // 3층의 문 밖 스위치는 방의 스위치 목록(SWITCHES의 'sw-bath')이 방 재질로 만들고, 1·2층은 여기서 빈 집 재질로 만들어요.
    const addSwitch = (sw, mat, id, what) => {
      const holder = new Group();
      holder.name = '화장실 스위치';
      const m = new Matrix4().makeRotationY(Math.atan2(sw.face[0], sw.face[2])).setPosition(sw.x, sw.y, sw.z);
      const piece = (make) => {
        const b = createBlocks();
        make(b);
        const g = b.build();
        g.applyMatrix4(m);
        return new Mesh(g, mat);
      };
      const boxGeo = (bx0, bx1, by0, by1, bz0, bz1, rx = 0) => {
        const g = new BoxGeometry(bx1 - bx0, by1 - by0, bz1 - bz0);
        g.translate((bx0 + bx1) / 2, (by0 + by1) / 2, (bz0 + bz1) / 2);
        if (rx) g.rotateX(rx);
        return g;
      };
      holder.add(piece((b) => b.geo(boxGeo(-0.035, 0.035, -0.06, 0.06, 0, 0.008), null, look(MAT.plaster, PLATE, true))));
      const rockerOn = piece((b) => b.geo(boxGeo(-0.028, 0.028, -0.037, 0.037, 0.006, 0.014, -0.14), null, look(MAT.plaster, 0xfbfaf6, true)));
      const rockerOff = piece((b) => b.geo(boxGeo(-0.028, 0.028, -0.037, 0.037, 0.006, 0.014, 0.14), null, look(MAT.plaster, 0xfbfaf6, true)));
      holder.add(rockerOn, rockerOff);
      const apply = (on) => {
        rockerOn.visible = !!on;
        rockerOff.visible = !on;
      };
      apply(ctx.state?.get(F.lightKey));
      ctx.state?.on(F.lightKey, apply);
      ctx.interact?.add(holder, {
        id,
        label: () => (ctx.state.get(F.lightKey) ? `${what} 끄기` : `${what} 켜기`),
        onUse: () => ctx.state.set(F.lightKey, !ctx.state.get(F.lightKey)),
      });
      node.add(holder);
    };
    addSwitch({ x: x1, y: F.y + 1.2, z: F.a0 - BB.switchAt, face: [-1, 0, 0] }, material, `bath.${F.id}.switch`, '불');
    if (sideMat) addSwitch({ x: F.sideX, y: F.y + 1.2, z: F.a0 - BB.switchAt, face: [1, 0, 0] }, sideMat, `bath.${F.id}.switch.out`, '화장실 불');

    // ── 부딪힘(이 층 높이에서만)
    for (const s0 of F.shapes) {
      const { id, ...shape } = s0;
      ctx.collision?.setDynamic?.(id, shape);
    }

    // ── 빛: 등 하나와 작은 불투명 창 하나. 불투명 유리라 햇빛 자국은 없고(반 높이를 음수로), 하늘빛만 들어요.
    const un = material.uniforms;
    un.uRoomBox.value[0].set(F.box.x0, F.box.x1, F.box.z0, F.box.z1);
    un.uRoomBox.value[1].set(1, -1, 1, -1);
    un.uDoorway.value.set(0, 0, 0, 0);
    un.uLampPos.value[0].set(cx, ceil - 0.05 - drop, cz, BB.lamp.radius);
    un.uLampCol.value[0].set(...U.lamp.color, 0);
    un.uLampRoom.value[0] = 0;
    // 둘째 빛: 열린 문으로 옆방(침대 방·빈 집) 등빛이 새어 들어와요. 문이 열린 만큼, 옆방 등이 켜져 있을 때만 켜져요.
    const DS = BB.doorSpill, doorZ = (F.a0 + F.a1) / 2;
    const lamps = Math.min(2, un.uLampPos.value.length);
    if (lamps > 1) {
      un.uLampPos.value[1].set(x1 - 0.05, F.y + 1.7, doorZ, DS.radius);
      un.uLampCol.value[1].set(U.lamp.color[0] * DS.lamp, U.lamp.color[1] * DS.lamp, U.lamp.color[2] * DS.lamp, 0);
      un.uLampRoom.value[1] = 0;
    }
    for (let i = lamps; i < un.uLampPos.value.length; i++) un.uLampPos.value[i].set(0, 0, 0, 0);
    const hu = (W.a1 - W.a0) / 2, hv = (W.y1 - W.y0) / 2;
    un.uWinPos.value[0].set(x0, F.y + (W.y0 + W.y1) / 2, (W.a0 + W.a1) / 2, 4 * hu * hv);
    un.uWinNrm.value[0].set(1, 0, 0, BB.sky);
    un.uWinExt.value[0].set(hu, -1, 0, BB.wall);
    // 둘째 「창」: 열린 문. 낮에는 밝은 옆방의 빛이 문으로 들어와요(햇빛 자국은 없고, 문이 열린 만큼만).
    // 이것이 없으면 불 꺼진 화장실이 한낮에도 문 밖에서 새까맣게 보여요(2026-12-16).
    const dw = (F.a1 - F.a0) / 2 - j, dh = (BB.door.head - j) / 2;
    un.uWinPos.value[1].set(x1, F.y + dh, doorZ, 4 * dw * dh);
    un.uWinNrm.value[1].set(-1, 0, 0, 0);
    un.uWinExt.value[1].set(dw, -1, 0, 0.2);
    for (let i = 2; i < un.uWinPos.value.length; i++) un.uWinPos.value[i].set(0, 0, 0, 0);
    const area = 2 * (x1 - x0) * (z1 - z0) + 2 * ((x1 - x0) + (z1 - z0)) * (ceil - fy);
    let level = ctx.state?.get(F.lightKey) ? 1 : 0;
    updaters.push((dt) => {
      const target = ctx.state.get(F.lightKey) ? 1 : 0;
      if (level !== target) level = target > level ? Math.min(1, level + dt / 0.12) : Math.max(0, level - dt / 0.12);
      un.uLampCol.value[0].w = level;
      if (lamps > 1) un.uLampCol.value[1].w = tNow * (ctx.state.get(F.sideLightKey) ? 1 : 0);
      un.uWinNrm.value[1].w = DS.sky * tNow;
      const sun = un.uSunDir.value;
      const facing = Math.max(0, -sun.x); // 해가 창 바깥(서쪽)에 있는 정도
      un.uFill.value[0] = (U.bounce * 4 * hu * hv * BB.sky * facing) / area;
      un.uFill.value[1] = 0;
    });

    api.floors[F.id] = { plan: F, door: pivot, material, lampLevel: () => level, doorT: () => tNow };
  }

  return {
    object3d: group,
    plan,
    surfaces: plan.floors.flatMap((F) => F.surfaces),
    solid: plan.solid,
    update: (dt) => updaters.forEach((fn) => fn(dt)),
    api,
  };
}
