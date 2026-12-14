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

/** 기본 모습(키 173 cm). 마을 주민은 이 값을 바꿔서 만들어요. */
export const DEFAULT_LOOK = {
  height: 1.73,
  // 체형 배율: 어깨·가슴·허리·엉덩이 너비와 팔다리 굵기
  build: { shoulders: 1, chest: 1, waist: 1, hips: 1, limbs: 1 },
  skin: '#d9b294',
  top: { color: '#5b6f86', sleeves: 'short' }, // sleeves: 'short' | 'long'
  bottom: { color: '#3a3d44' },
  shoes: '#d8d8d4', // 운동화 윗부분(밑창은 더 밝은 흰색)
  hair: { style: 'short', color: '#2a221d' }, // style: 'short' | 'none'
};

const SIDES = 16; // 둘레를 나누는 수

// 뼈: [이름, 부모, 키 173 cm일 때의 자리(서 있는 자세)]
function boneTable(k, b) {
  const sh = 0.178 * b.shoulders, hp = 0.09 * b.hips;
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
      [`foreArm${n}`, `upperArm${n}`, [s * (sh + 0.03), 1.105, 0.012]],
      [`hand${n}`, `foreArm${n}`, [s * (sh + 0.05), 0.862, 0.004]],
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
function tube(out, rings, front, colorAt = null) {
  const base = out.pos.length / 3;
  const axis = new Vector3(), side = new Vector3(), fr = new Vector3(), v = new Vector3();
  rings.forEach((r, i) => {
    const a = rings[Math.max(0, i - 1)].p, b = rings[Math.min(rings.length - 1, i + 1)].p;
    axis.subVectors(b, a).normalize();
    side.crossVectors(front, axis).normalize();
    fr.crossVectors(axis, side).normalize();
    for (let k = 0; k < SIDES; k++) {
      const ang = (k / SIDES) * Math.PI * 2;
      v.copy(r.p).addScaledVector(side, r.rx * Math.cos(ang)).addScaledVector(fr, r.rz * Math.sin(ang) + (r.cz || 0));
      out.pos.push(v.x, v.y, v.z);
      const c = colorAt ? colorAt(r, k, v) : r.color;
      out.col.push(c.r, c.g, c.b);
      pushWeights(out, r.w);
    }
  });
  // 옆면
  const flip = windingOutward(out, base, rings) ? 0 : 1;
  for (let i = 0; i < rings.length - 1; i++) {
    for (let k = 0; k < SIDES; k++) {
      const a = base + i * SIDES + k, b = base + i * SIDES + ((k + 1) % SIDES);
      const c = a + SIDES, d = b + SIDES;
      if (flip) out.idx.push(a, c, b, b, c, d);
      else out.idx.push(a, b, c, b, d, c);
    }
  }
  // 두 끝 막기(가운데 점 하나로 부채꼴)
  for (const [ri, dir] of [[0, -1], [rings.length - 1, 1]]) {
    const r = rings[ri];
    const ci = out.pos.length / 3;
    const nb = rings[Math.max(0, Math.min(rings.length - 1, ri - dir))].p;
    v.subVectors(r.p, nb).normalize().multiplyScalar(Math.min(r.rx, r.rz) * 0.5).add(r.p);
    out.pos.push(v.x, v.y, v.z);
    const c = r.color;
    out.col.push(c.r, c.g, c.b);
    pushWeights(out, r.w);
    for (let k = 0; k < SIDES; k++) {
      const a = base + ri * SIDES + k, b = base + ri * SIDES + ((k + 1) % SIDES);
      // 옆면과 같은 방향으로 돌게 맞춰요.
      const outward = (dir > 0) !== !!flip;
      if (outward) out.idx.push(a, b, ci);
      else out.idx.push(b, a, ci);
    }
  }
}

/** 옆면 첫 네모의 면 방향이 바깥을 보는지 */
function windingOutward(out, base, rings) {
  const P = (i) => new Vector3(out.pos[i * 3], out.pos[i * 3 + 1], out.pos[i * 3 + 2]);
  const a = P(base), b = P(base + 1), c = P(base + SIDES);
  const n = new Vector3().subVectors(b, a).cross(new Vector3().subVectors(c, a));
  const centre = new Vector3();
  for (let k = 0; k < SIDES; k++) centre.add(P(base + k));
  centre.divideScalar(SIDES);
  return n.dot(new Vector3().subVectors(a, centre)) > 0;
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
  };
  const k = look.height / 1.73;
  const B = look.build;
  const skin = new Color(look.skin), top = new Color(look.top.color), bottom = new Color(look.bottom.color);
  const shoes = new Color(look.shoes), hair = new Color(look.hair.color);

  // ── 뼈대
  const table = boneTable(k, B);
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

  const body = sink();
  const FRONT = new Vector3(0, 0, -1);

  // ── 몸통(엉덩이부터 목 밑까지). 허리띠 자리(1.0 m)에서 윗옷 자락이 바지 위로 살짝 덮여요.
  // 어깨는 목에서 비스듬히 내려오는 등세모근 선을 따라 둥글게 이어지고, 엉덩이는 뒤로 조금 나와요.
  const torso = [
    // y, 옆 반지름, 앞뒤 반지름, 앞뒤 치우침(+는 뒤), 뼈 무게, 어느 너비 배율을 따르는지, 윗옷이면 true
    [0.795, 0.02, 0.02, 0.012, W(['hips', 1]), 'hips', false],
    [0.81, 0.065, 0.062, 0.012, W(['hips', 1]), 'hips', false],
    [0.835, 0.12, 0.08, 0.02, W(['hips', 1]), 'hips', false],
    [0.87, 0.16, 0.095, 0.022, W(['hips', 1]), 'hips', false],
    [0.92, 0.17, 0.106, 0.02, W(['hips', 1]), 'hips', false],
    [0.965, 0.167, 0.106, 0.01, W(['hips', 0.8], ['spine', 0.2]), 'hips', false],
    [0.995, 0.162, 0.102, 0.006, W(['hips', 0.7], ['spine', 0.3]), 'hips', false],
    [0.997, 0.169, 0.108, 0.006, W(['hips', 0.7], ['spine', 0.3]), 'hips', true],
    [1.02, 0.164, 0.104, 0.004, W(['hips', 0.5], ['spine', 0.5]), 'waist', true],
    [1.07, 0.149, 0.097, 0, W(['spine', 1]), 'waist', true],
    [1.13, 0.152, 0.1, -0.002, W(['spine', 1]), 'waist', true],
    [1.2, 0.163, 0.108, -0.006, W(['spine', 0.5], ['chest', 0.5]), 'chest', true],
    [1.27, 0.173, 0.115, -0.01, W(['chest', 1]), 'chest', true],
    [1.33, 0.177, 0.112, -0.008, W(['chest', 1]), 'shoulders', true],
    [1.38, 0.174, 0.102, -0.002, W(['chest', 1]), 'shoulders', true],
    [1.41, 0.166, 0.09, 0.004, W(['chest', 1]), 'shoulders', true],
    [1.435, 0.125, 0.077, 0.008, W(['chest', 1]), 'shoulders', true],
    [1.455, 0.088, 0.066, 0.008, W(['chest', 0.7], ['neck', 0.3]), 'shoulders', true],
    [1.468, 0.066, 0.06, 0.006, W(['chest', 0.5], ['neck', 0.5]), 'shoulders', true],
  ].map(([y, rx, rz, cz, w, zone, isTop]) => ring(V(0, y, 0), rx * B[zone], rz * (zone === 'shoulders' ? 1 : B[zone]), w, isTop ? top : bottom, cz));
  tube(body, torso, FRONT);

  // ── 목(조금 굵고 짧게)
  tube(body, [
    ring(V(0, 1.44, 0.004), 0.062, 0.06, W(['chest', 0.6], ['neck', 0.4]), skin),
    ring(V(0, 1.49, 0.008), 0.058, 0.058, W(['neck', 1]), skin),
    ring(V(0, 1.535, 0.014), 0.055, 0.056, W(['neck', 0.5], ['head', 0.5]), skin),
    ring(V(0, 1.57, 0.018), 0.05, 0.05, W(['head', 1]), skin),
  ], FRONT);

  for (const [s, n] of [[1, 'R'], [-1, 'L']]) {
    // ── 팔(어깨 꼭대기에서 손목까지 한 관). 어깨는 둥근 어깻살(삼각근)로 시작해요.
    // 소매 끝에는 옷단이 있어서 살짝 넓었다가 살갗으로 바뀌어요.
    const sh = at(`upperArm${n}`), el = at(`foreArm${n}`), wr = at(`hand${n}`);
    const L = B.limbs;
    const along = (t) => (t <= 1 ? sh.clone().lerp(el, Math.max(0, t)) : el.clone().lerp(wr, t - 1));
    const armRows = [
      // t(0 어깨 ~ 1 팔꿈치 ~ 2 손목), 옆 반지름, 앞뒤 반지름, 뼈 무게
      [-0.04, 0.044, 0.048, W([`upperArm${n}`, 0.6], [`clavicle${n}`, 0.4])],
      [0.08, 0.054, 0.054, W([`upperArm${n}`, 0.9], [`clavicle${n}`, 0.1])],
      [0.3, 0.052, 0.052, W([`upperArm${n}`, 1])],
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
    const hemT = look.top.sleeves === 'long' ? 1.9 : 0.42;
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
        armRings.push(ring(along(hemT), radiusAt(hemT, 0) * 1.16 * L, radiusAt(hemT, 1) * 1.16 * L, weightAt(hemT), top));
        armRings.push(ring(along(hemT + 0.008), radiusAt(hemT, 0) * 0.97 * L, radiusAt(hemT, 1) * 0.97 * L, weightAt(hemT), skin));
        hemDone = true;
      }
      // 어깨 꼭대기(t < 0)는 어깨 관절에서 몸 쪽 위로 올라가 둥근 어깨를 만들어요.
      const p = t < 0 ? sh.clone().add(V(s * 0.3 * t, -0.1 * t, 0)) : along(t); // 어깨 꼭대기는 둥근 어깻살
      const sleeveK = t < hemT && t > 0 ? 1.05 : 1;
      armRings.push(ring(p, rx * L * sleeveK, rz * L * sleeveK, w, t < hemT ? top : skin));
    }
    tube(body, armRings, FRONT);

    // ── 손(손가락을 모은 장갑 모양). 손바닥이 몸 쪽을 봐요.
    const dir = new Vector3().subVectors(wr, el).normalize();
    const hp = (d) => wr.clone().addScaledVector(dir, d * k).add(V(-s * 0.03 * Math.max(0, (d - 0.06) / 0.12) ** 2, 0, 0));
    tube(body, [
      ring(hp(-0.01), 0.027, 0.02, W([`hand${n}`, 0.6], [`foreArm${n}`, 0.4]), skin),
      ring(hp(0.03), 0.039, 0.022, W([`hand${n}`, 1]), skin),
      ring(hp(0.075), 0.045, 0.021, W([`hand${n}`, 1]), skin),
      ring(hp(0.115), 0.043, 0.018, W([`hand${n}`, 1]), skin),
      ring(hp(0.155), 0.036, 0.014, W([`hand${n}`, 1]), skin),
      ring(hp(0.18), 0.022, 0.01, W([`hand${n}`, 1]), skin),
    ], new Vector3(-s, 0, 0));
    // 엄지: 손바닥 앞쪽에서 비스듬히 앞으로
    const th = (d, f) => hp(d).add(V(0, 0, -f));
    tube(body, [
      ring(th(0.02, 0.012), 0.013, 0.013, W([`hand${n}`, 1]), skin),
      ring(th(0.055, 0.03), 0.011, 0.011, W([`hand${n}`, 1]), skin),
      ring(th(0.09, 0.038), 0.009, 0.009, W([`hand${n}`, 1]), skin),
    ], new Vector3(-s, 0, 0));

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
      [0.13, 0.046, 0.048, 0, W([`shin${n}`, 0.85], [`foot${n}`, 0.15])],
      [0.1, 0.046, 0.048, 0, W([`shin${n}`, 0.6], [`foot${n}`, 0.4])],
    ].map(([y, rx, rz, cz, w]) => {
      const zone = y > 0.8 ? B.hips : 1;
      return ring(V(legX(y), y, 0), rx * L * zone, rz * L, w, bottom, cz);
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
    const sole = new Color(0xf4f3ef);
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
  // 턱 → 볼 → 정수리. 턱과 뒤통수를 조금 키워 달걀처럼 보이지 않게 해요.
  const headRings = [
    H(1.513, 0.028, 0.03, -0.072), H(1.527, 0.052, 0.062, -0.04), H(1.553, 0.066, 0.086, -0.016),
    H(1.585, 0.073, 0.097, -0.008), H(1.615, 0.078, 0.102, -0.004), H(1.65, 0.08, 0.104, 0),
    H(1.69, 0.077, 0.101, 0.004), H(1.72, 0.066, 0.089, 0.008), H(1.742, 0.046, 0.062, 0.01), H(1.752, 0.014, 0.014, 0.01),
  ];
  tube(head, headRings, FRONT);
  // 귀
  for (const s of [1, -1]) {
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

  // ── 머리카락(짧은 머리): 머리 겉을 조금 크게 감싸되, 이마 아래 얼굴 쪽은 머리 안으로 밀어 넣어 감춰요.
  if (look.hair.style !== 'none') {
    const hairS = sink();
    const hl = 1.698 * k; // 이마의 머리선 높이
    const hairRings = headRings.slice(4).map((r, i) => ({ ...r, rx: r.rx * 1.08 + 0.004 * k, rz: r.rz * 1.07 + 0.004 * k, p: r.p.clone().add(V(0, i === 0 ? -0.012 : 0, 0.004)), color: hair }));
    tube(hairS, hairRings, FRONT);
    const p = hairS.pos;
    for (let i = 0; i < p.length; i += 3) {
      const y = p[i + 1], z = p[i + 2], x = p[i];
      const front = z < -0.03 * k; // 얼굴 쪽
      const nearEar = Math.abs(x) > 0.06 * k && y < 1.64 * k;
      if ((front && y < hl) || nearEar) {
        // 머리 속으로 넣어요(보이지 않게).
        p[i] *= 0.7; p[i + 2] = z * 0.7;
      }
    }
    const hairGeo = toGeometry(hairS, false);
    hairGeo.translate(-headP.x, -headP.y, -headP.z);
    const hairMat = new MeshStandardMaterial({ vertexColors: true, roughness: 0.65, metalness: 0 });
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
