// 대형마트의 겉모습(2026-12-15, 사용자가 초안 2번 「나무 지붕 시장 홀」을 고름. 구조와 층수는 맡김).
// 매장은 한 층(높이 8 m)이고, 나무 지붕이 남쪽(정면)으로 6 m 나와 그 밑에 나무 기둥과 바깥 매대가 있어요.
// 정면은 유리벽과 바람막이 출입구, 옆과 뒤는 콘크리트 받침에 나무 판 벽, 뒤(북쪽)에 짐 싣는 문,
// 지붕 위 동쪽에 유리 온실이 있어요. 회사 이름이나 로고 없이 이름(OUTSIDE.mart.sign, 지금은 라틴어 INITIUM) 글자만 달아요. 아직 안에는 들어갈 수 없어요.
// 자리(2026-12-16, 사용자: 「이니티움을 한강변으로」): 거주지에서 0.9 km 떨어진 한강 북쪽 기슭이에요. 정면이 강을 보게
// 물가 선과 나란히 돌려 놓아요: 건물은 가운데를 원점으로 한 제 좌표(+z가 정면·강 쪽, +x가 물가를 따라)로 짓고 통째로 돌려요.
// 강가 땅은 뭍 쪽으로 갈수록 높아져서, 바닥은 앞마당 땅에 맞추고 뒤쪽은 비탈에 묻혀요. 앞마당 끝 가운데의 나무 계단으로
// 강가(잔교)에 내려가요. 화면에 그려지는 땅 그물눈(멀리서는 성겨요) 위에 앉혀요. 치수는 OUTSIDE.mart예요.
import { BoxGeometry, CanvasTexture, Group, Matrix4, Mesh, MeshStandardMaterial, PlaneGeometry, Quaternion, SRGBColorSpace, Vector3 } from 'three';
import { createBlocks, look, MAT } from './blocks.js';

const WOOD = 0xa56f3e, WOOD_DARK = 0x7a4f2a, CONCRETE = 0x9d9a94, PAVING = 0xb3afa7, ROOF = 0x8f8d88;
const METAL = 0x3c3f42, GLASS = 0x2c3236;
const PRODUCE = [0xd0702a, 0x6f9a3a, 0xb8352c, 0xd9b23a, 0x8a5a9a];

/** 간판 글자 그림: 짙은 나무 바탕에 밝은 글자예요. */
// 간판 글자. 로마자(지금은 라틴어 INITIUM)는 옛 비석에 새긴 대문자처럼 세리프 글꼴로 넉넉히 띄워 쓰고,
// 한글이면 굵은 고딕으로 써요.
const LATIN = /^[\x20-\x7e]+$/;
const signFont = (text, px) =>
  LATIN.test(text)
    ? `600 ${px}px "Times New Roman", Georgia, "Liberation Serif", "DejaVu Serif", serif`
    : `700 ${px}px "Apple SD Gothic Neo", "Noto Sans KR", "Malgun Gothic", sans-serif`;
const spacingOf = (text) => (LATIN.test(text) ? 0.32 : 0.08); // 글자 사이(글자 크기에 대한 비율)
const LETTER = 0.62; // 글자 크기(간판 높이에 대한 비율)

/** 글자 줄의 너비(글자 크기를 1로 볼 때) */
function textEm(text) {
  const g = document.createElement('canvas').getContext('2d');
  g.font = signFont(text, 100);
  const chars = [...text];
  return chars.reduce((s, ch) => s + g.measureText(ch).width / 100, 0) + spacingOf(text) * (chars.length - 1);
}

function signTexture(text, wPx, hPx) {
  const c = document.createElement('canvas');
  c.width = wPx;
  c.height = hPx;
  const g = c.getContext('2d');
  g.fillStyle = '#3a2716';
  g.fillRect(0, 0, wPx, hPx);
  // 현판처럼 안쪽에 가는 테두리
  g.strokeStyle = 'rgba(255, 238, 205, 0.35)';
  g.lineWidth = Math.max(1, hPx * 0.03);
  const m = hPx * 0.1;
  g.strokeRect(m, m, wPx - 2 * m, hPx - 2 * m);
  g.fillStyle = '#fff6e4';
  const px = Math.round(hPx * LETTER);
  g.font = signFont(text, px);
  g.textAlign = 'left';
  g.textBaseline = 'middle';
  const chars = [...text];
  const sp = spacingOf(text) * px;
  const widths = chars.map((ch) => g.measureText(ch).width);
  let x = (wPx - (widths.reduce((s, w) => s + w, 0) + sp * (chars.length - 1))) / 2;
  chars.forEach((ch, i) => {
    g.fillText(ch, x, hPx * 0.54);
    x += widths[i] + sp;
  });
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

/**
 * @param {object} ctx
 * @param {{ site: object, groundAt: (x:number,z:number)=>number, material: import('three').Material, uniforms?: object }} opts
 *   site: 터(src/outside/ports.js의 planPorts가 정한 martAt), groundAt: 화면에 그려진 땅의 높이
 * @returns {{ object3d: Group, footprint: number[][], center: number[], update: (dt: number) => void } | null}
 */
export function createMart(ctx, { site, groundAt, material, uniforms = null }) {
  const M = ctx.layout.OUTSIDE.mart;
  if (!M || !site) return null;
  const { cx: wx, cz: wz, nx, nz } = site; // 세상 좌표의 매장 가운데, 정면(강 쪽) 방향
  const tx = nz, tz = -nx; // 제 좌표의 +x(물가를 따라)
  const world = (lx, lz) => [wx + tx * lx + nx * lz, wz + tz * lx + nz * lz];
  const local = (X, Z) => [(X - wx) * tx + (Z - wz) * tz, (X - wx) * nx + (Z - wz) * nz];
  const cx = 0, cz = 0; // 아래는 모두 제 좌표예요
  const W = M.width, D = M.depth, H = M.height, O = M.overhang, E = M.eave;
  const x0 = cx - W / 2, x1 = cx + W / 2, z0 = cz - D / 2, z1 = cz + D / 2; // 매장 벽(z1이 정면)
  const zf = z1 + O + M.yard; // 앞마당 끝

  // 바닥 높이: 정면 앞(처마 밑과 앞마당)의 그려진 땅보다 조금 높게. 뒤쪽은 비탈에 묻혀요. 받침은 터의 가장 낮은 땅보다 깊이 내려요.
  let hi = -Infinity, lo = Infinity;
  for (let x = x0 - 6; x <= x1 + 6.01; x += 4) {
    for (let z = z0 - 8; z <= zf + 2.01; z += 4) {
      const y = groundAt(...world(x, z));
      if (!Number.isFinite(y)) continue;
      lo = Math.min(lo, y);
      if (z >= z1 - 2) hi = Math.max(hi, y);
    }
  }
  if (!Number.isFinite(hi)) return null;
  const y0 = hi + 0.25; // 매장 바닥
  const foot = lo - 1.5;

  const k = createBlocks();
  const wood = look(MAT.wood, WOOD), woodDark = look(MAT.wood, WOOD_DARK);
  const concrete = look(MAT.concrete, CONCRETE), paving = look(MAT.concrete, PAVING), roofTop = look(MAT.concrete, ROOF);
  const metal = look(MAT.metal, METAL), glass = look(MAT.glass, GLASS), lamp = look(MAT.lamp, 0xfff2da);
  const shopGlass = look(MAT.glass, GLASS, true); // 매장 유리: 밤에는 안쪽 불빛이 고르게 비쳐요(칸마다 들쭉날쭉하지 않게)
  const top = (a, b) => (nx, ny) => (ny > 0.5 ? a : b);

  // ── 받침과 앞마당(포장): 땅이 조금 기울어도 뜨지 않게 땅속까지 내려요.
  k.box(x0 - 5, x1 + 5, foot, y0, z0 - 7, zf, top(paving, concrete));
  // 강가로 내려가는 나무 계단: 앞마당 끝 가운데에서 땅에 닿을 때까지 내려가요.
  const ST = M.steps;
  let nSteps = 0;
  while (nSteps < 60 && y0 - nSteps * ST.rise > groundAt(...world(0, zf + (nSteps + 0.5) * ST.tread)) + 0.02) nSteps++;
  for (let i = 0; i < nSteps; i++) {
    k.box(-ST.width / 2, ST.width / 2, foot, y0 - (i + 1) * ST.rise, zf + i * ST.tread, zf + (i + 1) * ST.tread, top(wood, woodDark));
  }
  const stairEnd = zf + nSteps * ST.tread;
  for (const sx of [-1, 1]) k.box(sx * ST.width / 2 - 0.12, sx * ST.width / 2 + 0.12, foot, y0 + 0.05, zf, zf + 0.5, concrete); // 계단 머리 양옆의 낮은 기둥

  // ── 옆벽과 뒷벽: 아래 1.2 m는 콘크리트, 그 위는 세로 나무 판이에요.
  const hallTop = y0 + H - 1.2; // 지붕판 밑면
  const T = 0.35;
  for (const [ax, a0, a1, at0, at1] of [
    ['x', x0, x1, z0, z0 + T], // 뒤(북)
    ['z', z0, z1, x0, x0 + T], // 서
    ['z', z0, z1, x1 - T, x1], // 동
  ]) {
    if (ax === 'x') {
      k.box(a0, a1, y0, y0 + 1.2, at0, at1, concrete);
      k.box(a0, a1, y0 + 1.2, hallTop, at0, at1, wood);
    } else {
      k.box(at0, at1, y0, y0 + 1.2, a0, a1, concrete);
      k.box(at0, at1, y0 + 1.2, hallTop, a0, a1, wood);
    }
  }
  // 옆벽의 높은 띠창(매장 안으로 빛이 들어요)
  for (const xs of [x0 - 0.02, x1 + 0.02]) {
    for (let z = z0 + 3; z < z1 - 3; z += 6) k.box(xs - 0.01, xs + 0.01, hallTop - 1.6, hallTop - 0.5, z, z + 4.2, shopGlass);
  }

  // ── 정면(남쪽) 유리벽: 3.5 m마다 짙은 쇠 문설주, 아래는 낮은 턱, 위는 나무 보예요.
  k.box(x0, x1, y0, y0 + 0.3, z1 - T, z1, concrete);
  k.box(x0, x1, hallTop - 0.4, hallTop, z1 - T, z1, woodDark);
  k.box(x0, x1, y0 + 0.3, hallTop - 0.4, z1 - 0.2, z1 - 0.14, shopGlass);
  for (let x = x0; x <= x1 + 0.01; x += 3.5) k.box(x - 0.06, x + 0.06, y0 + 0.3, hallTop - 0.4, z1 - 0.26, z1 - 0.06, metal);
  k.box(x0, x1, y0 + 3.4, y0 + 3.5, z1 - 0.26, z1 - 0.06, metal); // 가로 문설주
  // 바람막이 출입구(가운데, 3 m 앞으로 나옴)
  const ex0 = cx - 5, ex1 = cx + 5, ez = z1 + 3, eh = y0 + 3.3;
  k.box(ex0, ex1, eh, eh + 0.25, z1, ez + 0.1, metal);
  k.box(ex0, ex1, y0, eh, ez - 0.03, ez + 0.03, shopGlass);
  k.box(ex0 - 0.03, ex0 + 0.03, y0, eh, z1, ez, shopGlass);
  k.box(ex1 - 0.03, ex1 + 0.03, y0, eh, z1, ez, shopGlass);
  for (const x of [ex0, cx - 1.6, cx, cx + 1.6, ex1]) k.box(x - 0.07, x + 0.07, y0, eh, ez - 0.07, ez + 0.07, metal);

  // ── 나무 지붕판: 정면으로 O m, 나머지는 E m 나와요. 윗면은 회색 지붕 마감이에요.
  const ry0 = hallTop, ry1 = y0 + H;
  k.box(x0 - E, x1 + E, ry0, ry1, z0 - E, z1 + O, top(roofTop, wood));
  k.box(x0 - E - 0.05, x1 + E + 0.05, ry1, ry1 + 0.35, z1 + O - 0.3, z1 + O + 0.05, woodDark); // 정면 처마 끝 턱
  // 처마 밑 나무 기둥(정면 끝에서 0.8 m 안쪽)
  const colZ = z1 + O - 0.8;
  for (let x = x0; x <= x1 + 0.01; x += M.columnEvery) k.box(x - 0.24, x + 0.24, y0, ry0, colZ - 0.24, colZ + 0.24, woodDark);
  // 처마 밑 등: 기둥 사이마다 하나, 해 질 녘부터 켜져요.
  for (let x = x0 + M.columnEvery / 2; x < x1; x += M.columnEvery) {
    for (const z of [z1 + 1.8, z1 + O - 2.2]) k.box(x - 0.18, x + 0.18, ry0 - 0.04, ry0, z - 0.18, z + 0.18, lamp);
  }

  // ── 바깥 매대: 출입구 양옆 처마 밑에 나무 탁자와 채소·과일 상자예요.
  let seed = 1;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  for (const sx of [-27, -20, -13, 13, 20, 27]) {
    const tx = cx + sx, tz = z1 + 2.6;
    k.box(tx - 2.2, tx + 2.2, y0 + 0.75, y0 + 0.85, tz - 0.8, tz + 0.8, wood);
    for (const lx of [-2, 2]) for (const lz of [-0.7, 0.7]) k.box(tx + lx - 0.06, tx + lx + 0.06, y0, y0 + 0.75, tz + lz - 0.06, tz + lz + 0.06, woodDark);
    for (let i = 0; i < 6; i++) {
      const bx = tx - 1.9 + (i % 3) * 1.3, bz = tz - 0.65 + Math.floor(i / 3) * 0.7;
      const c = PRODUCE[Math.floor(rnd() * PRODUCE.length)];
      k.box(bx, bx + 1.1, y0 + 0.85, y0 + 1.05, bz, bz + 0.6, look(MAT.wood, 0xb98a52));
      k.box(bx + 0.05, bx + 1.05, y0 + 1.05, y0 + 1.15, bz + 0.05, bz + 0.55, look(MAT.plaster, c));
    }
  }

  // ── 뒤(북쪽) 짐 싣는 곳: 높은 턱과 짙은 쇠 문 셋, 짧은 차양
  const dockX0 = cx - 22, dockX1 = cx - 2;
  k.box(dockX0, dockX1, y0, y0 + 1.1, z0 - 4, z0, concrete);
  for (const dx of [-19, -12.5, -6]) k.box(cx + dx - 1.6, cx + dx + 1.6, y0 + 1.1, y0 + 4.3, z0 - 0.04, z0, metal);
  k.box(dockX0, dockX1, y0 + 4.7, y0 + 4.9, z0 - 3.5, z0, metal);

  // ── 지붕 위 온실(동쪽): 유리 상자에 짙은 쇠 틀, 삼각 지붕 셋이 나란해요.
  const [gw, gd, gh] = M.greenhouse;
  const gx0 = x1 - 4 - gw, gx1 = x1 - 4, gz0 = cz - gd / 2, gz1 = cz + gd / 2;
  const gy0 = ry1, gy1 = ry1 + gh;
  k.box(gx0, gx1, gy0, gy0 + 0.5, gz0, gz1, concrete);
  k.box(gx0 + 0.05, gx1 - 0.05, gy0 + 0.5, gy1, gz0 + 0.05, gz1 - 0.05, glass);
  for (let x = gx0; x <= gx1 + 0.01; x += 2.5) {
    k.box(x - 0.05, x + 0.05, gy0 + 0.5, gy1, gz0 - 0.03, gz0 + 0.07, metal);
    k.box(x - 0.05, x + 0.05, gy0 + 0.5, gy1, gz1 - 0.07, gz1 + 0.03, metal);
  }
  for (let z = gz0; z <= gz1 + 0.01; z += 3) {
    k.box(gx0 - 0.03, gx0 + 0.07, gy0 + 0.5, gy1, z - 0.05, z + 0.05, metal);
    k.box(gx1 - 0.07, gx1 + 0.03, gy0 + 0.5, gy1, z - 0.05, z + 0.05, metal);
  }
  // 삼각 지붕(남북으로 길게 셋): 비스듬한 유리판 두 장씩, 3 m마다 쇠 서까래
  const bays = 3, bw = gw / bays, rise = 1.6;
  const Z = new Vector3(0, 0, 1), one = new Vector3(1, 1, 1);
  const slant = (p, ya, q, yb, zc, thick, depth, lk) => {
    const len = Math.hypot(q - p, yb - ya);
    const m = new Matrix4().compose(new Vector3((p + q) / 2, (ya + yb) / 2, zc), new Quaternion().setFromAxisAngle(Z, Math.atan2(yb - ya, q - p)), one);
    k.geo(new BoxGeometry(len, thick, depth), m, lk);
  };
  for (let b = 0; b < bays; b++) {
    const a = gx0 + b * bw, mid = a + bw / 2, e = a + bw;
    slant(a, gy1, mid, gy1 + rise, cz, 0.04, gd, glass);
    slant(mid, gy1 + rise, e, gy1, cz, 0.04, gd, glass);
    for (let z = gz0; z <= gz1 + 0.01; z += 3) {
      slant(a, gy1 + 0.03, mid, gy1 + rise + 0.03, z, 0.08, 0.08, metal);
      slant(mid, gy1 + rise + 0.03, e, gy1 + 0.03, z, 0.08, 0.08, metal);
    }
    k.box(mid - 0.05, mid + 0.05, gy1 + rise - 0.05, gy1 + rise + 0.07, gz0, gz1, metal);
  }
  // 지붕 위 공조기 몇 개
  for (const [ux, uz] of [[-24, -8], [-16, 6], [-6, -4]]) k.box(cx + ux - 1.5, cx + ux + 1.5, ry1, ry1 + 1.3, cz + uz - 1, cz + uz + 1, look(MAT.metal, 0x7d8084));

  const group = new Group();
  group.name = 'mart';
  const body = new Mesh(k.build(), material);
  body.name = 'mart-body';
  body.userData.static = true;
  group.add(body);

  // ── 간판: 정면 처마 끝(나무 턱 위가 아니라 지붕판 앞면)에 붙여요. 밤에는 은은하게 빛나요.
  const signH = 1.0, signW = Math.max(6, textEm(M.sign) * LETTER * signH + 3.2); // 글자 줄 너비에 양옆 여백 1.6 m씩
  const tex = signTexture(M.sign, 1024, Math.round((1024 * signH) / signW));
  const signMat = new MeshStandardMaterial({ map: tex, emissiveMap: tex, emissive: 0xffffff, emissiveIntensity: 0, roughness: 0.8 });
  const sign = new Mesh(new PlaneGeometry(signW, signH), signMat);
  sign.name = 'mart-sign';
  sign.position.set(cx, (ry0 + ry1) / 2, z1 + O + 0.02);
  group.add(sign);

  // 통째로 돌려 제자리에 놓아요(제 좌표의 +z가 강 쪽을 보게).
  group.position.set(wx, 0, wz);
  group.rotation.y = Math.atan2(nx, nz);
  group.updateMatrixWorld(true);

  const footprint = [[x0 - E, z0 - E], [x1 + E, z0 - E], [x1 + E, z1 + O], [x0 - E, z1 + O]].map(([x, z]) => world(x, z));
  function update() {
    const on = uniforms?.uLampOn?.value ?? 0;
    signMat.emissiveIntensity = 0.15 + 0.85 * on; // 낮에도 조금 밝게(짙은 처마 그늘 속이라 글자가 묻혀요)
  }
  /** 나무를 심지 않는 터(받침, 앞마당, 계단)인지 */
  const inYard = (X, Z, pad = 0) => {
    const [x, z] = local(X, Z);
    return x > x0 - 5 - pad && x < x1 + 5 + pad && z > z0 - 7 - pad && z < stairEnd + 2 + pad;
  };
  /** 걸을 때 디디는 높이: 받침 윗면(앞마당)과 계단. 그 밖은 -Infinity(땅을 디뎌요). */
  const standAt = (X, Z) => {
    const [x, z] = local(X, Z);
    if (x >= x0 - 5 && x <= x1 + 5 && z >= z0 - 7 && z <= zf) return y0;
    if (Math.abs(x) <= ST.width / 2 && z > zf && z <= stairEnd) return y0 - ((z - zf) / ST.tread) * ST.rise;
    return -Infinity;
  };
  // 부딪히는 벽: 매장 네 벽과 바람막이 출입구, 바깥 매대. 선분의 두 끝과 두께(세상 좌표)예요.
  const seg = (ax, az, bx, bz, thickness) => {
    const [X0, Z0] = world(ax, az), [X1, Z1] = world(bx, bz);
    return { type: 'segment', x0: X0, z0: Z0, x1: X1, z1: Z1, thickness };
  };
  const walls = [
    seg(x0, z0, x1, z0, T), seg(x0, z0, x0, z1, T), seg(x1, z0, x1, z1, T), seg(x0, z1, x1, z1, T),
    seg(ex0, z1, ex0, ez, 0.2), seg(ex1, z1, ex1, ez, 0.2), seg(ex0, ez, ex1, ez, 0.2),
    ...[-27, -20, -13, 13, 20, 27].map((sx) => seg(sx - 2.2, z1 + 2.6, sx + 2.2, z1 + 2.6, 1.6)),
  ];
  return {
    object3d: group, footprint, inYard, standAt, walls, center: [wx, wz], floorY: y0, update,
    stairFoot: world(0, stairEnd + 0.6), // 계단을 다 내려온 자리
    front: [nx, nz],
  };
}

