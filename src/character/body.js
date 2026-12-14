// 사람 몸을 코드로 만들어요(사용자 결정 21번: 사진·모형 파일 없이, 키 173 cm, 얼굴 없는 기본 모형).
// 마을 주민도 같은 코드로 만들 수 있게, 키·체형·옷·머리 모양은 모두 값(look)으로 받아요.
// - 뼈대(Skeleton): 엉덩이 → 허리 → 가슴 → 목 → 머리, 가슴 → 빗장 → 위팔 → 아래팔 → 손, 엉덩이 → 넓적다리 → 정강이 → 발.
//   움직임(src/character/poses.js)은 이 뼈를 돌려서 만들고, 여러 사람이 함께 써요.
// - 살갗과 옷: 관절에서 두 뼈를 섞어 따라가는 한 벌의 겉면(SkinnedMesh)이라 팔다리를 굽혀도 이어져 보여요.
// - 머리와 머리카락은 머리 뼈에 붙은 따로 된 덩어리예요(나중에 기기 안에서 고른 얼굴 사진을 입힐 자리).
// 좌표: 발바닥 가운데가 원점, +Y가 위, 얼굴은 -Z(카메라와 같은 쪽)를 봐요. 오른손이 +X 쪽이에요. 길이는 미터예요.
import {
  Bone, BufferGeometry, Color, Float32BufferAttribute, Group, Mesh, MeshStandardMaterial, Skeleton, SkinnedMesh,
  Uint16BufferAttribute, Vector3,
} from 'three';
import { buildMannequin, mannequinGeometry } from './mannequin.js';

/** 기본 모습(키 173 cm). 마을 주민은 이 값을 바꿔서 만들어요. */
export const DEFAULT_LOOK = {
  // model: 'tube'(고리를 이은 몸, 옷을 입힐 수 있어요) | 'mannequin'(덩어리를 녹여 붙인 매끈한 마네킹, 옷 없음: mannequin.js)
  model: 'tube',
  height: 1.73,
  // 체형 배율: 어깨·가슴·허리·엉덩이 너비와 팔다리 굵기
  build: { shoulders: 1, chest: 1, waist: 1, hips: 1, limbs: 1 },
  skin: '#d9b294',
  // style: 'tee'(둥근 목 티셔츠) | 'suit'(양복 윗도리: 앞이 V로 트여 흰 셔츠와 넥타이가 보이고, 소매 끝에 셔츠 소맷부리)
  top: { color: '#5b6f86', sleeves: 'short', style: 'tee', shirt: '#f1f0ec', tie: '#101012' }, // sleeves: 'short' | 'long'
  bottom: { color: '#3a3d44' },
  shoes: '#d8d8d4', // 신발 윗부분
  soles: '#f4f3ef', // 밑창
  hair: { style: 'short', color: '#2a221d' }, // style: 'short' | 'none'
  ears: true,
  // 길이 배율: 팔(어깨~손목), 손가락. 키는 그대로예요.
  proportions: { arms: 1, fingers: 1 },
};

const SIDES = 16; // 둘레를 나누는 수

// 뼈: [이름, 부모, 키 173 cm일 때의 자리(서 있는 자세)]
function boneTable(k, b, pr) {
  const sh = 0.178 * b.shoulders, hp = 0.09 * b.hips;
  const elbowY = 1.405 - 0.3 * pr.arms, wristY = elbowY - 0.243 * pr.arms;
  const t = [
    ['root', null, [0, 0, 0]],
    ['hips', 'root', [0, 0.95, 0]],
    ['spine', 'hips', [0, 1.06, 0]],
    ['chest', 'spine', [0, 1.24, 0]],
    ['neck', 'chest', [0, 1.46, 0]],
    ['head', 'neck', [0, 1.555, 0.004]],
  ];
  for (const [s, n] of [[1, 'R'], [-1, 'L']]) {
    t.push(
      [`clavicle${n}`, 'chest', [s * 0.03, 1.42, 0]],
      [`upperArm${n}`, `clavicle${n}`, [s * sh, 1.405, 0]],
      [`foreArm${n}`, `upperArm${n}`, [s * (sh + 0.03 * pr.arms), elbowY, 0.012]],
      [`hand${n}`, `foreArm${n}`, [s * (sh + 0.05 * pr.arms), wristY, 0.004]],
      [`thigh${n}`, 'hips', [s * hp, 0.9, 0]],
      [`shin${n}`, `thigh${n}`, [s * (hp + 0.005), 0.49, 0]],
      [`foot${n}`, `shin${n}`, [s * (hp + 0.01), 0.08, 0.005]],
    );
  }
  return t.map(([name, parent, p]) => ({ name, parent, p: new Vector3(p[0] * k, p[1] * k, p[2] * k) }));
}

/** 겉면을 모아 두는 곳 */
function sink() {
  return { pos: [], col: [], idx: [], si: [], sw: [] };
}

/**
 * 고리를 이어 만든 관(팔, 다리, 몸통). rings: [{ p, rx, rz, cz, w: [[뼈 번호, 무게], ...], color }]
 * front: 고리의 앞쪽을 정하는 방향. rz가 그쪽 반지름, rx가 옆쪽 반지름이에요. 양 끝은 막아요.
 */
function tube(out, rings, front, colorAt = null, opts = {}) {
  const n = opts.sides || SIDES;
  const base = out.pos.length / 3;
  const axis = new Vector3(), side = new Vector3(), fr = new Vector3(), v = new Vector3();
  rings.forEach((r, i) => {
    const a = rings[Math.max(0, i - 1)].p, b = rings[Math.min(rings.length - 1, i + 1)].p;
    axis.subVectors(b, a).normalize();
    side.crossVectors(front, axis).normalize();
    fr.crossVectors(axis, side).normalize();
    for (let k = 0; k < n; k++) {
      const ang = (k / n) * Math.PI * 2;
      // 옷 주름: 둘레 자리마다 반지름을 조금 늘이고 줄여요. 들어간 곳은 조금 어둡게 칠해요.
      const m = r.fold ? r.fold(ang) : 1;
      // ang = 0이 옆(side), 90°가 앞(front)이에요. cz는 +가 뒤쪽이에요.
      v.copy(r.p).addScaledVector(side, r.rx * m * Math.cos(ang)).addScaledVector(fr, r.rz * m * Math.sin(ang) - (r.cz || 0));
      if (opts.warp) opts.warp(v, ang);
      out.pos.push(v.x, v.y, v.z);
      const c = colorAt ? colorAt(r, k, v) : r.color;
      const shade = m === 1 ? 1 : Math.min(1.07, Math.max(0.74, 1 + (m - 1) * 3));
      out.col.push(c.r * shade, c.g * shade, c.b * shade);
      pushWeights(out, r.w);
    }
  });
  // 옆면
  const flip = windingOutward(out, base, n) ? 0 : 1;
  for (let i = 0; i < rings.length - 1; i++) {
    for (let k = 0; k < n; k++) {
      const a = base + i * n + k, b = base + i * n + ((k + 1) % n);
      const c = a + n, d = b + n;
      if (flip) out.idx.push(a, c, b, b, c, d);
      else out.idx.push(a, b, c, b, d, c);
    }
  }
  // 두 끝 막기(가운데 점 하나로 부채꼴)
  for (const [ri, dir] of [[0, -1], [rings.length - 1, 1]]) {
    const r = rings[ri];
    const ci = out.pos.length / 3;
    const nb = rings[Math.max(0, Math.min(rings.length - 1, ri - dir))].p;
    v.subVectors(r.p, nb).normalize().multiplyScalar(Math.min(r.rx, r.rz) * (ri === 0 && opts.startCap != null ? opts.startCap : 0.5)).add(r.p);
    out.pos.push(v.x, v.y, v.z);
    const c = r.color;
    out.col.push(c.r, c.g, c.b);
    pushWeights(out, r.w);
    for (let k = 0; k < n; k++) {
      const a = base + ri * n + k, b = base + ri * n + ((k + 1) % n);
      // 옆면과 같은 방향으로 돌게 맞춰요.
      const outward = (dir > 0) !== !!flip;
      if (outward) out.idx.push(a, b, ci);
      else out.idx.push(b, a, ci);
    }
  }
}

/** 옆면 첫 네모의 면 방향이 바깥을 보는지 */
function windingOutward(out, base, sides) {
  const P = (i) => new Vector3(out.pos[i * 3], out.pos[i * 3 + 1], out.pos[i * 3 + 2]);
  const a = P(base), b = P(base + 1), c = P(base + sides);
  const n = new Vector3().subVectors(b, a).cross(new Vector3().subVectors(c, a));
  const centre = new Vector3();
  for (let k = 0; k < sides; k++) centre.add(P(base + k));
  centre.divideScalar(sides);
  return n.dot(new Vector3().subVectors(a, centre)) > 0;
}

/**
 * 같은 개수의 점으로 된 고리 줄(rows)을 차례로 이어 겉면을 만들어요(옷깃, 머리카락).
 * rows: [{ pts: Vector3[], cols: Color[], w: 뼈 무게 }]. inside: 안쪽에 있는 점(면 방향을 맞춰요).
 * top: 첫 줄을 막을 꼭짓점(없으면 열어 둬요).
 */
function sheet(out, rows, inside, top = null, closed = true) {
  const base = out.pos.length / 3, n = rows[0].pts.length;
  for (const row of rows) {
    row.pts.forEach((p, j) => {
      out.pos.push(p.x, p.y, p.z);
      const c = row.cols[j];
      out.col.push(c.r, c.g, c.b);
      pushWeights(out, row.w);
    });
  }
  const P = (i) => new Vector3(out.pos[i * 3], out.pos[i * 3 + 1], out.pos[i * 3 + 2]);
  const a0 = P(base), b0 = P(base + 1), c0 = P(base + n);
  const nrm = new Vector3().subVectors(b0, a0).cross(new Vector3().subVectors(c0, a0));
  const flip = nrm.dot(new Vector3().subVectors(a0, inside)) < 0;
  for (let i = 0; i < rows.length - 1; i++) {
    for (let j = 0; j < (closed ? n : n - 1); j++) {
      const a = base + i * n + j, b = base + i * n + ((j + 1) % n), c = a + n, d = b + n;
      if (flip) out.idx.push(a, c, b, b, c, d);
      else out.idx.push(a, b, c, b, d, c);
    }
  }
  if (top) {
    const ci = out.pos.length / 3;
    out.pos.push(top.p.x, top.p.y, top.p.z);
    out.col.push(top.col.r, top.col.g, top.col.b);
    pushWeights(out, rows[0].w);
    for (let j = 0; j < n; j++) {
      const a = base + j, b = base + ((j + 1) % n);
      if (flip) out.idx.push(a, b, ci);
      else out.idx.push(b, a, ci);
    }
  }
}

function pushWeights(out, w) {
  const list = (w || [[0, 1]]).slice(0, 4);
  const total = list.reduce((s, [, x]) => s + x, 0) || 1;
  for (let i = 0; i < 4; i++) {
    out.si.push(list[i] ? list[i][0] : 0);
    out.sw.push(list[i] ? list[i][1] / total : 0);
  }
}

function toGeometry(out, skinned) {
  const g = new BufferGeometry();
  g.setAttribute('position', new Float32BufferAttribute(out.pos, 3));
  g.setAttribute('color', new Float32BufferAttribute(out.col, 3));
  if (skinned) {
    g.setAttribute('skinIndex', new Uint16BufferAttribute(out.si, 4));
    g.setAttribute('skinWeight', new Float32BufferAttribute(out.sw, 4));
  }
  g.setIndex(out.idx);
  g.computeVertexNormals();
  return g;
}

const lerp = (a, b, t) => a + (b - a) * t;
const clamp01 = (x) => Math.min(1, Math.max(0, x));
const smooth = (a, b, x) => { const t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const gauss = (x, w) => Math.exp(-(x * x) / (w * w));
/** 두 각의 차이(-π~π) */
const angDist = (a, b) => Math.atan2(Math.sin(a - b), Math.cos(a - b));

/**
 * 사람 하나를 만들어요. 돌려주는 것:
 *   root: 장면에 넣을 묶음(발바닥 가운데가 원점), bones: 이름 → 뼈, eye: 머리 뼈에서 본 두 눈 사이 자리,
 *   meshes: 겉면들(층을 바꿀 때 써요), ankle: 서 있을 때 발목 높이
 */
export function createBody(lookIn = {}) {
  const look = {
    ...DEFAULT_LOOK, ...lookIn,
    build: { ...DEFAULT_LOOK.build, ...(lookIn.build || {}) },
    top: { ...DEFAULT_LOOK.top, ...(lookIn.top || {}) },
    bottom: { ...DEFAULT_LOOK.bottom, ...(lookIn.bottom || {}) },
    hair: { ...DEFAULT_LOOK.hair, ...(lookIn.hair || {}) },
    proportions: { ...DEFAULT_LOOK.proportions, ...(lookIn.proportions || {}) },
  };
  const suit = look.top.style === 'suit';
  const k = look.height / 1.73;
  const B = look.build;
  const skin = new Color(look.skin), top = new Color(look.top.color), bottom = new Color(look.bottom.color);
  const shoes = new Color(look.shoes), hair = new Color(look.hair.color);
  const shirt = new Color(look.top.shirt), tie = new Color(look.top.tie), PR = look.proportions;

  // ── 뼈대
  const table = boneTable(k, B, PR);
  const bones = {}, list = [], index = {};
  for (const t of table) {
    const bone = new Bone();
    bone.name = t.name;
    index[t.name] = list.length;
    list.push(bone);
    bones[t.name] = bone;
    if (t.parent) {
      const parent = table.find((x) => x.name === t.parent);
      bone.position.subVectors(t.p, parent.p);
      bones[t.parent].add(bone);
    } else bone.position.copy(t.p);
  }
  const at = (name) => table.find((x) => x.name === name).p;
  const W = (...pairs) => pairs.map(([n, w]) => [index[n], w]);
  const V = (x, y, z) => new Vector3(x * k, y * k, z * k);
  const ring = (p, rx, rz, w, color, cz = 0) => ({ p, rx: rx * k, rz: rz * k, cz: cz * k, w, color });

  if (look.model === 'mannequin') {
    const parentOf = (name) => table.find((x) => x.name === name)?.parent || null;
    // 팔을 9°쯤 벌린 자세에서 겉면을 만들고 뼈에 묶어요(벌리지 않으면 아래팔과 엉덩이 겉면이 이어 붙어요).
    // 묶은 뒤에는 뼈를 원래대로 돌려놓아요. 자세는 뼈의 원래 방향을 기준으로 정하므로 그대로 맞아요.
    const ABD = 0.16;
    bones.upperArmR.rotation.z += ABD;
    bones.upperArmL.rotation.z -= ABD;
    list[0].updateMatrixWorld(true);
    const atBind = (name) => bones[name].getWorldPosition(new Vector3());
    const m = buildMannequin({ look, k, at: atBind, index, parent: parentOf });
    const material = new MeshStandardMaterial({ vertexColors: true, roughness: 0.5, metalness: 0 });
    material.name = '마네킹';
    const skinned = new SkinnedMesh(mannequinGeometry(m.body, skin, true), material);
    skinned.name = '몸';
    skinned.frustumCulled = false;
    skinned.add(list[0]);
    skinned.updateMatrixWorld(true);
    skinned.bind(new Skeleton(list));
    bones.upperArmR.rotation.z -= ABD;
    bones.upperArmL.rotation.z += ABD;
    skinned.updateMatrixWorld(true);
    const headP = at('head');
    const hg = mannequinGeometry(m.head, skin, false);
    hg.translate(-headP.x, -headP.y, -headP.z);
    const headMat = material.clone();
    headMat.name = '마네킹 머리';
    const headMesh = new Mesh(hg, headMat);
    headMesh.name = '머리';
    bones.head.add(headMesh);
    const root = new Group();
    root.name = '사람';
    root.add(skinned);
    return { root, bones, meshes: [skinned, headMesh], look, eye: V(0, 1.612, -0.07).sub(headP), ankle: at('footR').y };
  }

  const body = sink();
  const FRONT = new Vector3(0, 0, -1);

  // ── 몸통(엉덩이부터 목 밑까지). 허리띠 자리(1.0 m)에서 윗옷 자락이 바지 위로 살짝 덮여요.
  // 어깨는 목에서 비스듬히 내려오는 등세모근 선을 따라 둥글게 이어지고, 엉덩이는 뒤로 조금 나와요.
  const torso = [
    // y, 옆 반지름, 앞뒤 반지름, 앞뒤 치우침(+는 뒤), 뼈 무게, 어느 너비 배율을 따르는지, 윗옷이면 true
    [0.795, 0.02, 0.02, 0.012, W(['hips', 1]), 'hips', false],
    [0.81, 0.065, 0.062, 0.006, W(['hips', 1]), 'hips', false],
    [0.835, 0.12, 0.08, 0.008, W(['hips', 1]), 'hips', false],
    [0.87, 0.16, 0.095, 0.014, W(['hips', 1]), 'hips', false],
    [0.92, 0.17, 0.106, 0.016, W(['hips', 1]), 'hips', false],
    [0.965, 0.167, 0.106, 0.01, W(['hips', 0.8], ['spine', 0.2]), 'hips', false],
    [0.995, 0.162, 0.102, 0.006, W(['hips', 0.7], ['spine', 0.3]), 'hips', false],
    [0.997, 0.169, 0.108, 0.006, W(['hips', 0.7], ['spine', 0.3]), 'hips', true],
    [1.02, 0.164, 0.104, 0.004, W(['hips', 0.5], ['spine', 0.5]), 'waist', true],
    [1.07, 0.149, 0.097, 0, W(['spine', 1]), 'waist', true],
    [1.13, 0.152, 0.1, -0.002, W(['spine', 1]), 'waist', true],
    [1.2, 0.163, 0.108, -0.006, W(['spine', 0.5], ['chest', 0.5]), 'chest', true],
    [1.27, 0.173, 0.115, -0.01, W(['chest', 1]), 'chest', true],
    [1.33, 0.177, 0.112, -0.008, W(['chest', 1]), 'shoulders', true],
    [1.38, 0.18, 0.102, -0.002, W(['chest', 1]), 'shoulders', true],
    [1.41, 0.172, 0.09, 0.004, W(['chest', 1]), 'shoulders', true],
    [1.435, 0.145, 0.077, 0.008, W(['chest', 1]), 'shoulders', true],
    [1.455, 0.108, 0.068, 0.008, W(['chest', 0.7], ['neck', 0.3]), 'shoulders', true],
    [1.468, 0.08, 0.063, 0.006, W(['chest', 0.5], ['neck', 0.5]), 'shoulders', true],
    [1.478, 0.064, 0.06, 0.006, W(['chest', 0.4], ['neck', 0.6]), 'shoulders', true],
  ].map(([y, rx, rz, cz, w, zone, isTop]) => ring(V(0, y, 0), rx * B[zone], rz * (zone === 'shoulders' ? 1 : B[zone]), w, isTop ? top : bottom, cz));
  // 윗옷 주름: 자락은 물결지고, 겨드랑이에서 허리 앞쪽으로 비스듬한 주름이 져요(ang 0 = 오른쪽 옆, 90° = 앞).
  const drape = (a, a0, amt) => amt * (gauss(angDist(a, a0), 0.2) + gauss(angDist(a, Math.PI - a0), 0.2));
  const torsoFold = {
    0.997: (a) => 1 + 0.03 * Math.sin(5 * a + 0.7),
    1.02: (a) => 1 + 0.018 * Math.sin(5 * a + 0.7),
    1.07: (a) => 1 + 0.006 * Math.sin(5 * a + 0.7) - drape(a, 1.0, 0.024),
    1.13: (a) => 1 - drape(a, 0.72, 0.022),
    1.2: (a) => 1 - drape(a, 0.42, 0.016),
  };
  if (!suit) torso.forEach((r) => { const f = torsoFold[+(r.p.y / k).toFixed(3)]; if (f) r.fold = f; });
  // 등세모근: 목 뒤에서 어깨로 내려오는 근육이라 몸통 꼭대기의 뒤쪽을 조금 올려요.
  const trap = (v, a) => { v.y += 0.012 * k * smooth(1.38 * k, 1.468 * k, v.y) * Math.max(0, -Math.sin(a)); };
  const TORSO_SIDES = 32;
  // 양복이면 목 앞(셔츠 깃 위로 보이는 몸통 꼭대기)은 셔츠 색이에요.
  const torsoColor = suit
    ? (r, kk, v) => (v.y > 1.44 * k && Math.sin((kk / TORSO_SIDES) * Math.PI * 2) > 0.3 ? shirt : r.color)
    : null;
  tube(body, torso, FRONT, torsoColor, { sides: TORSO_SIDES, warp: trap });

  // ── 목(조금 굵고 짧게)
  tube(body, [
    ring(V(0, 1.44, 0.004), 0.066, 0.063, W(['chest', 0.6], ['neck', 0.4]), skin),
    ring(V(0, 1.49, 0.008), 0.058, 0.058, W(['neck', 1]), skin),
    ring(V(0, 1.535, 0.014), 0.055, 0.056, W(['neck', 0.5], ['head', 0.5]), skin),
    ring(V(0, 1.57, 0.018), 0.05, 0.05, W(['head', 1]), skin),
  ], FRONT);

  // ── 옷깃(둥근 목 티셔츠의 골지 띠): 몸통 겉면을 따라 앞은 낮고 옆과 뒤는 목 가까이 둘러요.
  const torsoAt = (y, a, off) => {
    let i = 1;
    while (i < torso.length - 1 && torso[i].p.y < y) i++;
    const r0 = torso[i - 1], r1 = torso[i];
    const t = clamp01((y - r0.p.y) / (r1.p.y - r0.p.y));
    const rx = lerp(r0.rx, r1.rx, t), rz = lerp(r0.rz, r1.rz, t), zc = lerp(r0.cz, r1.cz, t);
    const c = Math.cos(a), sn = Math.sin(a);
    const nx = c / rx, nz = -sn / rz, nl = Math.hypot(nx, nz);
    const v = new Vector3(rx * c + (off * nx) / nl, y, zc - rz * sn + (off * nz) / nl);
    trap(v, a);
    return v;
  };
  {
    const rib = suit ? shirt : top.clone().multiplyScalar(0.86);
    const neckY = (a) => (1.462 - 0.022 * Math.sin(a) + 0.01 * Math.cos(a) ** 2) * k;
    const collarRows = suit
      ? [[-0.012, -0.002, shirt], [-0.006, 0.004, shirt], [0.012, 0.004, shirt], [0.018, -0.004, shirt]]
      : [[-0.012, -0.002, top], [-0.006, 0.0035, rib], [0.002, 0.0035, rib], [0.006, -0.004, rib]];
    const rows = collarRows.map(([dy, off, col]) => {
      const pts = [], cols = [];
      for (let j = 0; j < TORSO_SIDES; j++) {
        const a = (j / TORSO_SIDES) * Math.PI * 2;
        pts.push(torsoAt(neckY(a) + dy * k, a, off * k));
        cols.push(col);
      }
      return { pts, cols, w: W(['chest', 0.7], ['neck', 0.3]) };
    });
    sheet(body, rows, V(0, 1.455, 0));
  }
  if (suit) {
    // 양복 앞판: 가슴 위로 V자로 트인 자리에 흰 셔츠, 그 가운데 검은 넥타이(매듭은 목 아래).
    const nearW = (y) => torso.reduce((b, r) => (Math.abs(r.p.y - y) < Math.abs(b.p.y - y) ? r : b)).w;
    const front = (y0, y1, halfW, off, colorOf) => {
      const rows = [];
      for (let i = 0; i <= 22; i++) {
        const y = lerp(y0, y1, i / 22) * k;
        let ii = 1;
        while (ii < torso.length - 1 && torso[ii].p.y < y) ii++;
        const rx = lerp(torso[ii - 1].rx, torso[ii].rx, clamp01((y - torso[ii - 1].p.y) / (torso[ii].p.y - torso[ii - 1].p.y)));
        const half = Math.min(1.2, (halfW(y / k) * k) / rx);
        const pts = [], cols = [];
        for (let j = 0; j <= 8; j++) {
          const a = Math.PI / 2 + lerp(-half, half, j / 8);
          pts.push(torsoAt(y, a, off(y / k) * k));
          cols.push(colorOf(y / k));
        }
        rows.push({ pts, cols, w: nearW(y) });
      }
      sheet(body, rows, V(0, 1.3, 0), null, false);
    };
    // 셔츠: V의 꼭짓점은 명치(1.13 m), 위로 갈수록 넓어져 목 아래에서 7 cm쯤
    front(1.13, 1.47, (y) => 0.072 * smooth(1.13, 1.44, y) ** 0.8, () => 0.0015, () => shirt);
    // 넥타이: 매듭(1.42~1.445 m)에서 아래로 조금 넓어지고, 끝은 V 꼭짓점 아래로 들어가요.
    front(1.12, 1.445, (y) => (y > 1.42 ? 0.012 : lerp(0.02, 0.011, smooth(1.2, 1.42, y)) * smooth(1.12, 1.17, y)),
      (y) => (y > 1.42 ? 0.0075 : 0.004), (y) => (y > 1.42 ? tie.clone().multiplyScalar(1.4) : tie));
  }

  for (const [s, n] of [[1, 'R'], [-1, 'L']]) {
    // ── 팔(어깨 꼭대기에서 손목까지 한 관). 어깨는 둥근 어깻살(삼각근)로 시작해요.
    // 소매 끝에는 옷단이 있어서 살짝 넓었다가 살갗으로 바뀌어요.
    const sh = at(`upperArm${n}`), el = at(`foreArm${n}`), wr = at(`hand${n}`);
    const L = B.limbs;
    const along = (t) => (t <= 1 ? sh.clone().lerp(el, Math.max(0, t)) : el.clone().lerp(wr, t - 1));
    const armRows = [
      // t(0 어깨 ~ 1 팔꿈치 ~ 2 손목), 옆 반지름, 앞뒤 반지름, 뼈 무게
      [-0.04, 0.042, 0.047, W([`upperArm${n}`, 0.6], [`clavicle${n}`, 0.4])],
      [0.08, 0.05, 0.051, W([`upperArm${n}`, 0.9], [`clavicle${n}`, 0.1])],
      [0.17, 0.052, 0.052, W([`upperArm${n}`, 1])],
      [0.3, 0.05, 0.05, W([`upperArm${n}`, 1])],
      [0.55, 0.046, 0.047, W([`upperArm${n}`, 1])],
      [0.8, 0.041, 0.042, W([`upperArm${n}`, 1])],
      [0.95, 0.038, 0.039, W([`upperArm${n}`, 0.7], [`foreArm${n}`, 0.3])],
      [1, 0.037, 0.038, W([`upperArm${n}`, 0.5], [`foreArm${n}`, 0.5])],
      [1.12, 0.041, 0.04, W([`foreArm${n}`, 0.8], [`upperArm${n}`, 0.2])],
      [1.3, 0.042, 0.038, W([`foreArm${n}`, 1])],
      [1.6, 0.036, 0.03, W([`foreArm${n}`, 1])],
      [1.85, 0.03, 0.024, W([`foreArm${n}`, 1])],
      [2, 0.027, 0.021, W([`foreArm${n}`, 0.5], [`hand${n}`, 0.5])],
    ];
    let hemT = look.top.sleeves === 'long' ? 1.88 : 0.42;
    const radiusAt = (t, col) => {
      for (let i = 1; i < armRows.length; i++) {
        if (t <= armRows[i][0]) {
          const a = armRows[i - 1], b = armRows[i];
          return lerp(a[col + 1], b[col + 1], (t - a[0]) / (b[0] - a[0]));
        }
      }
      return armRows[armRows.length - 1][col + 1];
    };
    const weightAt = (t) => armRows.reduce((best, r) => (Math.abs(r[0] - t) < Math.abs(best[0] - t) ? r : best))[3];
    const armRings = [];
    let hemDone = false;
    for (const [t, rx, rz, w] of armRows) {
      if (t > hemT && !hemDone) {
        // 옷단: 윗옷 색으로 조금 넓게, 바로 아래에서 살갗으로
        const hem = ring(along(hemT), radiusAt(hemT, 0) * 1.1 * L, radiusAt(hemT, 1) * 1.1 * L, weightAt(hemT), top);
        if (!suit) hem.fold = (a) => 1 + 0.03 * Math.sin(4 * a + 0.5);
        armRings.push(hem);
        if (suit) {
          armRings.push(ring(along(hemT + 0.006), radiusAt(hemT, 0) * 0.99 * L, radiusAt(hemT, 1) * 0.99 * L, weightAt(hemT), shirt));
          armRings.push(ring(along(hemT + 0.03), radiusAt(hemT, 0) * 0.97 * L, radiusAt(hemT, 1) * 0.97 * L, weightAt(hemT), shirt));
          hemT += 0.032;
        }
        armRings.push(ring(along(hemT + 0.008), radiusAt(hemT, 0) * 0.97 * L, radiusAt(hemT, 1) * 0.97 * L, weightAt(hemT), skin));
        hemDone = true;
      }
      // 어깨 꼭대기(t < 0)는 어깨 관절에서 몸 쪽 위로 올라가 둥근 어깨를 만들어요.
      const p = t < 0 ? sh.clone().add(V(-s * 0.012, 0.004, 0)) : along(t); // 어깨 꼭대기는 몸통 겉면 바로 아래에서 둥글게
      const sleeveK = t < hemT && t > 0 ? 1.03 : 1;
      const r = ring(p, rx * L * sleeveK, rz * L * sleeveK, w, t < hemT ? top : skin);
      // 소매 주름: 겨드랑이 쪽(ang 0 언저리가 몸 쪽)에 잔주름이 져요.
      if (!suit && t > 0 && t < hemT) r.fold = (a) => 1 + 0.035 * Math.sin(3 * a + t * 9) * (0.5 + 0.5 * Math.cos(a));
      armRings.push(r);
    }
    tube(body, armRings, FRONT, null, { startCap: 0.2 });

    // ── 손: 손바닥과 다섯 손가락. 손바닥은 몸 쪽을 보고, 힘을 뺀 손가락은 마디마다 살짝 굽어요.
    const dir = new Vector3().subVectors(wr, el).normalize();
    const palmSide = new Vector3(-s, 0, 0); // 손바닥이 보는 쪽(몸 쪽)
    const hp = (d) => wr.clone().addScaledVector(dir, d * k);
    const hw = W([`hand${n}`, 1]);
    tube(body, [
      ring(hp(-0.01), 0.027 * L, 0.02 * L, W([`hand${n}`, 0.6], [`foreArm${n}`, 0.4]), skin),
      ring(hp(0.025), 0.037 * L, 0.022 * L, hw, skin),
      ring(hp(0.06), 0.042 * L, 0.021 * L, hw, skin),
      ring(hp(0.088), 0.043 * L, 0.017 * L, hw, skin),
      ring(hp(0.098).addScaledVector(palmSide, 0.002 * k), 0.039 * L, 0.013 * L, hw, skin),
    ], palmSide);
    // 손가락: [손바닥 너비 방향 자리(-가 엄지 쪽 = 앞), 마디 길이 셋, 굵기]
    const bendAxis = new Vector3().crossVectors(dir, palmSide).normalize();
    const finger = (start, d0, segs, rad, bends, axis) => {
      let p = start.clone();
      const d = d0.clone().normalize();
      const pts = [p.clone()];
      segs.forEach((len, i) => {
        d.applyAxisAngle(axis, bends[i]);
        p = p.clone().addScaledVector(d, len * k * PR.fingers);
        pts.push(p);
      });
      const taper = [1.06, 1, 0.92, 0.8];
      tube(body, pts.map((q, i) => ring(q, rad * L * taper[i], rad * L * taper[i] * 0.88, hw, skin)), palmSide);
    };
    for (const [off, segs, rad, curl] of [
      [-0.025, [0.042, 0.025, 0.019], 0.0092, 1],
      [-0.0085, [0.045, 0.027, 0.02], 0.0096, 1.08],
      [0.0085, [0.042, 0.025, 0.019], 0.009, 1.15],
      [0.025, [0.033, 0.02, 0.017], 0.0079, 1.25],
    ]) {
      const start = hp(0.09).add(V(0, 0, off * L)).addScaledVector(palmSide, 0.002 * k);
      const d0 = dir.clone().add(new Vector3(0, 0, off * 1.2));
      finger(start, d0, segs, rad, [0.12 * curl, 0.3 * curl, 0.22 * curl], bendAxis);
    }
    // 엄지: 손바닥 앞쪽 뿌리에서 앞·아래·손바닥 쪽으로 비스듬히
    {
      const start = hp(0.022).add(V(0, 0, -0.022)).addScaledVector(palmSide, 0.007 * k);
      const d0 = dir.clone().multiplyScalar(0.85).add(new Vector3(0, 0, -0.38)).addScaledVector(palmSide, 0.12);
      const axis = new Vector3().crossVectors(d0, palmSide).normalize();
      finger(start, d0, [0.032, 0.027, 0.022], 0.0122, [0.04, 0.12, 0.1], axis);
    }

    // ── 다리(엉덩이 안쪽에서 발목까지 한 관)
    const hipX = at(`thigh${n}`).x / k, kneeX = at(`shin${n}`).x / k, ankX = at(`foot${n}`).x / k;
    const legX = (y) => (y > 0.49 ? lerp(kneeX, hipX, (y - 0.49) / 0.41) : lerp(ankX, kneeX, (y - 0.08) / 0.41));
    const legRings = [
      [1.0, 0.07, 0.075, 0, W(['hips', 0.7], [`thigh${n}`, 0.3])],
      [0.93, 0.09, 0.1, -0.008, W(['hips', 0.35], [`thigh${n}`, 0.65])],
      [0.85, 0.089, 0.097, -0.006, W([`thigh${n}`, 1])],
      [0.74, 0.079, 0.082, 0, W([`thigh${n}`, 1])],
      [0.62, 0.067, 0.07, 0, W([`thigh${n}`, 0.9], [`shin${n}`, 0.1])],
      [0.53, 0.059, 0.062, 0, W([`thigh${n}`, 0.65], [`shin${n}`, 0.35])],
      [0.49, 0.057, 0.06, -0.002, W([`thigh${n}`, 0.5], [`shin${n}`, 0.5])],
      [0.45, 0.056, 0.059, 0.004, W([`thigh${n}`, 0.3], [`shin${n}`, 0.7])],
      [0.38, 0.059, 0.065, 0.012, W([`shin${n}`, 1])],
      [0.3, 0.055, 0.061, 0.01, W([`shin${n}`, 1])],
      [0.2, 0.047, 0.049, 0.004, W([`shin${n}`, 1])],
      [0.168, 0.048, 0.05, 0.002, W([`shin${n}`, 1])],
      [0.147, 0.049, 0.051, 0, W([`shin${n}`, 0.95], [`foot${n}`, 0.05])],
      [0.13, 0.047, 0.049, 0, W([`shin${n}`, 0.85], [`foot${n}`, 0.15])],
      [0.1, 0.046, 0.048, 0, W([`shin${n}`, 0.6], [`foot${n}`, 0.4])],
    ].map(([y, rx, rz, cz, w]) => {
      const zone = y > 0.8 ? B.hips : 1;
      const r = ring(V(legX(y), y, 0), rx * L * zone, rz * L, w, bottom, cz);
      // 다리 관은 ang 90°가 앞, 270°가 뒤예요.
      const back = (a) => gauss(angDist(a, Math.PI * 1.5), 0.7);
      if (y > 0.44 && y < 0.54) r.fold = (a) => 1 - 0.04 * back(a) * (0.6 + 0.4 * Math.sin(5 * a + y * 60));
      if (y > 0.14 && y < 0.18) r.fold = (a) => 1 + 0.06 * Math.sin(3 * a + y * 90);
      return r;
    });
    tube(body, legRings, FRONT);

    // ── 운동화(발뒤꿈치에서 발끝까지 앞쪽으로 뻗은 관). 밑창은 더 밝은 흰색이에요.
    const fx = ankX;
    const footRings = [
      // z(+는 뒤꿈치 쪽), 가운데 높이, 옆 반지름, 위아래 반지름
      [0.062, 0.045, 0.03, 0.035],
      [0.045, 0.052, 0.046, 0.05],
      [0.0, 0.05, 0.053, 0.05],
      [-0.06, 0.045, 0.054, 0.045],
      [-0.12, 0.036, 0.051, 0.036],
      [-0.175, 0.029, 0.045, 0.029],
      [-0.215, 0.025, 0.033, 0.024],
      [-0.235, 0.022, 0.016, 0.012],
    ].map(([z, yc, rx, ry]) => ring(V(fx, yc, z), rx * L, ry, W([`foot${n}`, 1]), shoes));
    const sole = new Color(look.soles);
    tube(body, footRings, new Vector3(0, 1, 0), (r, kk, v) => (v.y < 0.014 * k ? sole : shoes));
  }

  const material = new MeshStandardMaterial({ vertexColors: true, roughness: 0.82, metalness: 0 });
  material.name = '사람 몸';
  const geometry = toGeometry(body, true);
  const skinned = new SkinnedMesh(geometry, material);
  skinned.name = '몸';
  skinned.frustumCulled = false;
  skinned.add(list[0]);
  skinned.updateMatrixWorld(true);
  skinned.bind(new Skeleton(list));

  // ── 머리(머리 뼈에 붙은 단단한 덩어리). 얼굴은 비워 둬요(기본 모형).
  const headP = at('head');
  const head = sink();
  const H = (y, rx, rz, cz) => ring(V(0, y, 0), rx, rz, null, skin, cz);
  const headRings = [
    // 턱끝은 앞(-Z)에, 턱 밑은 뒤로 올라가 목에 이어지고, 뒤통수는 둥글게 나와요(cz는 +가 뒤).
    H(1.508, 0.014, 0.01, -0.07), H(1.515, 0.026, 0.018, -0.07), H(1.528, 0.042, 0.038, -0.047),
    H(1.545, 0.056, 0.062, -0.022), H(1.565, 0.066, 0.083, -0.008), H(1.59, 0.073, 0.096, -0.004), H(1.615, 0.078, 0.101, -0.002),
    H(1.65, 0.08, 0.103, 0), H(1.69, 0.078, 0.1, 0.004), H(1.72, 0.068, 0.088, 0.008),
    H(1.742, 0.048, 0.062, 0.01), H(1.752, 0.016, 0.016, 0.01),
  ];
  tube(head, headRings, FRONT);
  // 귀
  for (const s of look.ears ? [1, -1] : []) {
    tube(head, [
      ring(V(s * 0.072, 1.6, 0.012), 0.004, 0.012, null, skin),
      ring(V(s * 0.08, 1.625, 0.014), 0.008, 0.02, null, skin),
      ring(V(s * 0.079, 1.652, 0.016), 0.006, 0.016, null, skin),
    ], new Vector3(0, 0, -1));
  }
  const headGeo = toGeometry(head, false);
  headGeo.translate(-headP.x, -headP.y, -headP.z);
  const skinMat = new MeshStandardMaterial({ vertexColors: true, roughness: 0.7, metalness: 0 });
  skinMat.name = '얼굴';
  const headMesh = new Mesh(headGeo, skinMat);
  headMesh.name = '머리';
  bones.head.add(headMesh);
  const meshes = [skinned, headMesh];

  // ── 머리카락(숱 많은 짧은 머리): 정수리에 볼륨이 있고, 앞머리가 이마를 덮고, 옆머리는 귀 위쪽을,
  // 뒷머리는 목덜미 위까지 덮어요. 끝은 가닥처럼 들쭉날쭉하고, 결을 따라 색이 조금씩 달라요.
  if (look.hair.style !== 'none') {
    const hairS = sink();
    const C = V(0, 1.645, 0.004);
    const headAt = (y) => {
      if (y < headRings[0].p.y || y > headRings[headRings.length - 1].p.y) return null;
      let i = 1;
      while (headRings[i].p.y < y) i++;
      const r0 = headRings[i - 1], r1 = headRings[i], t = (y - r0.p.y) / (r1.p.y - r0.p.y);
      return { rx: lerp(r0.rx, r1.rx, t), rz: lerp(r0.rz, r1.rz, t), zc: lerp(r0.cz, r1.cz, t) };
    };
    const isIn = (q) => {
      const r = headAt(q.y);
      if (!r) return false;
      const dx = q.x / r.rx, dz = (q.z - r.zc) / r.rz;
      return dx * dx + dz * dz <= 1;
    };
    // ph = 0이 앞(-Z), 90°가 오른쪽(+X), 180°가 뒤예요.
    const dirOf = (th, ph) => new Vector3(Math.sin(th) * Math.sin(ph), Math.cos(th), -Math.sin(th) * Math.cos(ph));
    const surf = (th, ph) => {
      const d = dirOf(th, ph);
      let lo = 0, hi = 0.2 * k;
      for (let i = 0; i < 22; i++) {
        const m = (lo + hi) / 2;
        if (isIn(C.clone().addScaledVector(d, m))) lo = m; else hi = m;
      }
      return C.clone().addScaledVector(d, lo);
    };
    const fold = (ph) => Math.abs(angDist(ph, 0)); // 0(앞) ~ π(뒤)
    const TEETH = 22; // 머리 끝 가닥 수(한 바퀴)
    const edgeY = (ph) => {
      const q = fold(ph);
      const tbl = [[0, 1.664], [0.55, 1.655], [0.95, 1.642], [1.4, 1.627], [1.85, 1.61], [2.4, 1.583], [Math.PI, 1.565]];
      let y = tbl[tbl.length - 1][1];
      for (let i = 1; i < tbl.length; i++) {
        if (q <= tbl[i][0]) {
          const t = (q - tbl[i - 1][0]) / (tbl[i][0] - tbl[i - 1][0]);
          y = lerp(tbl[i - 1][1], tbl[i][1], t * t * (3 - 2 * t));
          break;
        }
      }
      const saw = (ph * TEETH) / (Math.PI * 2);
      const tri = Math.abs((saw - Math.floor(saw)) - 0.5) * 2; // 0~1 삼각파: 가닥 끝이 뾰족해요
      const sweep = 0.006 * Math.sin(ph) * gauss(q, 0.9); // 앞머리를 한쪽으로 살짝 쓸어 넘긴 듯
      return (y + sweep + (q < 1.1 ? 0.013 : 0.006) * tri) * k;
    };
    const thetaEdge = (ph) => {
      const want = edgeY(ph);
      let lo = 0, hi = 2.9;
      for (let i = 0; i < 20; i++) {
        const m = (lo + hi) / 2;
        if (surf(m, ph).y > want) lo = m; else hi = m;
      }
      return lo;
    };
    // 두께: 정수리는 볼륨 있게, 끝으로 갈수록 얇게. 덩어리(가닥 묶음)마다 조금씩 달라요.
    const thick = (u, ph) => {
      const q = fold(ph);
      const mid = lerp(0.016, 0.009, smooth(0.4, 1.5, q)) + 0.003 * smooth(1.8, 3.0, q);
      const t = lerp(0.026, mid, smooth(0, 0.7, u)) * (1 - 0.7 * smooth(0.72, 1, u));
      const lumps = 1 + 0.14 * Math.sin(3 * ph + 0.6) * Math.sin(5 * u + 0.4) + 0.08 * Math.sin(7 * ph + u * 4);
      return t * lumps * (1 + 0.2 * Math.sin(ph * TEETH + u * 2.5) * smooth(0.25, 1, u)) * k;
    };
    const strand = (ph, u) => 0.86 + 0.13 * Math.sin(ph * TEETH + u * 2.5) * smooth(0.2, 1, u) + 0.05 * Math.sin(ph * 9 + 1.3) + 0.06 * (1 - u);
    const NA = 66, NR = 14;
    const edges = [];
    for (let j = 0; j < NA; j++) edges.push(thetaEdge((j / NA) * Math.PI * 2));
    const rows = [];
    for (let i = 1; i <= NR + 1; i++) {
      const pts = [], cols = [];
      for (let j = 0; j < NA; j++) {
        const ph = (j / NA) * Math.PI * 2;
        const rim = i === NR + 1; // 끝줄: 머리 속으로 접혀 들어가 머리카락 끝에 두께가 보여요.
        const u = rim ? 0.97 : (i / NR) ** 0.9;
        const q = surf(edges[j] * u, ph);
        const out = q.clone().sub(C).normalize();
        pts.push(q.addScaledVector(out, rim ? -0.003 * k : thick(u, ph)));
        cols.push(hair.clone().multiplyScalar(rim ? 0.55 : strand(ph, u)));
      }
      rows.push({ pts, cols, w: null });
    }
    const crown = surf(0, 0).add(V(0, 0.027, 0));
    sheet(hairS, rows, C, { p: crown, col: hair.clone().multiplyScalar(0.9) });
    const hairGeo = toGeometry(hairS, false);
    hairGeo.translate(-headP.x, -headP.y, -headP.z);
    const hairMat = new MeshStandardMaterial({ vertexColors: true, roughness: 0.6, metalness: 0 });
    hairMat.name = '머리카락';
    const hairMesh = new Mesh(hairGeo, hairMat);
    hairMesh.name = '머리카락';
    bones.head.add(hairMesh);
    meshes.push(hairMesh);
  }

  const root = new Group();
  root.name = '사람';
  root.add(skinned);
  return {
    root,
    bones,
    meshes,
    look,
    // 머리 뼈에서 본 두 눈 사이(눈높이 1.61 m, 얼굴 앞쪽)
    eye: V(0, 1.612, -0.07).sub(headP),
    ankle: at('footR').y,
  };
}
