// 매끈한 마네킹 몸(옷 없음, 얼굴 없음). 사용자 결정 21번과 2026-12-14 요청("참고 자료의 회색 마네킹처럼").
// 둥근 덩어리(타원체, 굵기가 변하는 막대)를 부드럽게 녹여 붙인 모양을 거리 함수로 정하고,
// 격자에서 겉면을 찾아(surface nets) 매끈한 겉면을 만들어요. 파일을 내려받지 않고 시작할 때 코드로 만들어요.
// - 몸통: 골반, 엉덩이, 배, 갈비뼈, 가슴 근육(납작하게), 어깨뼈, 등세모근, 목
// - 팔: 어깻살, 위팔, 알통, 위팔 뒤, 팔꿈치, 아래팔. 다리: 넓적다리 앞뒤 근육, 무릎, 정강이, 종아리, 발
// 팔다리는 어깨와 엉덩이에서만 몸통에 녹아 붙고, 그 아래에서는 몸통 옆에 붙지 않아요.
// 팔은 조금 벌린 자세에서 만들어요(body.js). 차렷 자세로 만들면 아래팔이 엉덩이에 거의 닿아 겉면이 이어 붙고,
// 팔을 흔들 때 그 이음이 막대처럼 늘어났어요.
// 손(손가락 다섯)과 머리는 더 고운 격자로 따로 만들어요. 머리는 머리 뼈에 붙은 단단한 덩어리예요.
// 살갗 무게: 꼭짓점마다 가장 가까운 덩어리의 뼈와, 그 뼈에 이어진(두 마디 안) 뼈의 덩어리만 섞어요.
import { BufferGeometry, Float32BufferAttribute, Uint16BufferAttribute, Uint32BufferAttribute, Vector3 } from 'three';

// ── 거리 함수(밖은 +, 안은 -)
function sdEllipsoid(px, py, pz, c, r) {
  const x = (px - c[0]) / r[0], y = (py - c[1]) / r[1], z = (pz - c[2]) / r[2];
  const k0 = Math.sqrt(x * x + y * y + z * z);
  const x2 = x / r[0], y2 = y / r[1], z2 = z / r[2];
  const k1 = Math.sqrt(x2 * x2 + y2 * y2 + z2 * z2);
  return k1 < 1e-9 ? -Math.min(r[0], r[1], r[2]) : (k0 * (k0 - 1)) / k1;
}
// 양 끝이 공이고 굵기가 변하는 막대(a에서 반지름 r1, b에서 r2)
function sdRoundCone(px, py, pz, a, b, r1, r2) {
  const bax = b[0] - a[0], bay = b[1] - a[1], baz = b[2] - a[2];
  const l2 = bax * bax + bay * bay + baz * baz;
  const rr = r1 - r2, a2 = l2 - rr * rr, il2 = 1 / l2;
  const pax = px - a[0], pay = py - a[1], paz = pz - a[2];
  const y = pax * bax + pay * bay + paz * baz;
  const z = y - l2;
  const qx = pax * l2 - bax * y, qy = pay * l2 - bay * y, qz = paz * l2 - baz * y;
  const x2 = qx * qx + qy * qy + qz * qz;
  const y2 = y * y * l2, z2 = z * z * l2;
  const kk = Math.sign(rr) * rr * rr * x2;
  if (Math.sign(z) * a2 * z2 > kk) return Math.sqrt(x2 + z2) * il2 - r2;
  if (Math.sign(y) * a2 * y2 < kk) return Math.sqrt(x2 + y2) * il2 - r1;
  return (Math.sqrt(x2 * a2 * il2) + y * rr) * il2 - r1;
}
/** 부드럽게 합치기(k: 녹아 붙는 너비) */
function smin(a, b, k) {
  if (k <= 1e-6) return Math.min(a, b);
  const h = Math.max(k - Math.abs(a - b), 0) / k;
  return Math.min(a, b) - h * h * k * 0.25;
}
const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const FAR = 1;

/** 덩어리 하나: 거리 함수, 감싸는 상자, 녹아 붙는 너비, 뼈 */
function ellipsoid(c, r, bone, k) {
  const m = Math.max(r[0], r[1], r[2]) * 0.1 + k + 0.03;
  return { f: (x, y, z) => sdEllipsoid(x, y, z, c, r), box: [c[0] - r[0] - m, c[1] - r[1] - m, c[2] - r[2] - m, c[0] + r[0] + m, c[1] + r[1] + m, c[2] + r[2] + m], k, bone };
}
function cone(a, b, r1, r2, bone, k) {
  const m = Math.max(r1, r2) + k + 0.03;
  return {
    f: (x, y, z) => sdRoundCone(x, y, z, a, b, r1, r2),
    box: [Math.min(a[0], b[0]) - m, Math.min(a[1], b[1]) - m, Math.min(a[2], b[2]) - m, Math.max(a[0], b[0]) + m, Math.max(a[1], b[1]) + m, Math.max(a[2], b[2]) + m],
    k, bone,
  };
}
const inBox = (p, x, y, z) => x > p.box[0] && y > p.box[1] && z > p.box[2] && x < p.box[3] && y < p.box[4] && z < p.box[5];

/** 한 무리(몸통, 팔 하나, 다리 하나)의 거리: 무리 안의 덩어리들은 각자의 너비로 녹아 붙어요. */
function groupDist(prims, x, y, z) {
  let d = FAR;
  for (const p of prims) if (inBox(p, x, y, z)) d = smin(d, p.f(x, y, z), p.k);
  return d;
}

// ── 겉면 찾기(surface nets): 격자 칸마다 겉면이 지나가면 꼭짓점 하나, 겉면을 가로지르는 격자 변마다 네모 하나
function surfaceNets(field, lo, hi, h) {
  const nx = Math.ceil((hi[0] - lo[0]) / h) + 1, ny = Math.ceil((hi[1] - lo[1]) / h) + 1, nz = Math.ceil((hi[2] - lo[2]) / h) + 1;
  const n = [nx, ny, nz];
  const val = new Float32Array(nx * ny * nz);
  for (let k = 0, o = 0; k < nz; k++) {
    for (let j = 0; j < ny; j++) {
      for (let i = 0; i < nx; i++, o++) val[o] = field(lo[0] + i * h, lo[1] + j * h, lo[2] + k * h);
    }
  }
  const at = (i, j, k) => val[i + nx * (j + ny * k)];
  const cx = nx - 1, cy = ny - 1;
  const cell = new Int32Array(cx * cy * (nz - 1)).fill(-1);
  const pos = [];
  const EDGES = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]];
  const cv = new Float32Array(8);
  for (let k = 0; k < nz - 1; k++) {
    for (let j = 0; j < ny - 1; j++) {
      for (let i = 0; i < nx - 1; i++) {
        let inside = 0;
        for (let c = 0; c < 8; c++) {
          cv[c] = at(i + (c & 1), j + ((c >> 1) & 1), k + ((c >> 2) & 1));
          if (cv[c] < 0) inside++;
        }
        if (inside === 0 || inside === 8) continue;
        let sx = 0, sy = 0, sz = 0, cnt = 0;
        for (const [a, b] of EDGES) {
          const va = cv[a], vb = cv[b];
          if ((va < 0) === (vb < 0)) continue;
          const t = va / (va - vb);
          sx += (a & 1) + ((b & 1) - (a & 1)) * t;
          sy += ((a >> 1) & 1) + (((b >> 1) & 1) - ((a >> 1) & 1)) * t;
          sz += ((a >> 2) & 1) + (((b >> 2) & 1) - ((a >> 2) & 1)) * t;
          cnt++;
        }
        cell[i + cx * (j + cy * k)] = pos.length / 3;
        pos.push(lo[0] + (i + sx / cnt) * h, lo[1] + (j + sy / cnt) * h, lo[2] + (k + sz / cnt) * h);
      }
    }
  }
  const tris = [];
  const cid = (c) => cell[c[0] + cx * (c[1] + cy * c[2])];
  const p = [0, 0, 0];
  for (let a = 0; a < 3; a++) {
    const u = (a + 1) % 3, v = (a + 2) % 3;
    for (let k = 0; k < nz; k++) {
      for (let j = 0; j < ny; j++) {
        for (let i = 0; i < nx; i++) {
          p[0] = i; p[1] = j; p[2] = k;
          if (p[a] >= n[a] - 1 || p[u] < 1 || p[v] < 1 || p[u] > n[u] - 2 || p[v] > n[v] - 2) continue;
          const v0 = at(i, j, k);
          const q = [i, j, k]; q[a]++;
          const v1 = at(q[0], q[1], q[2]);
          if ((v0 < 0) === (v1 < 0)) continue;
          const A = [...p]; A[u]--; A[v]--;
          const B = [...p]; B[v]--;
          const D = [...p]; D[u]--;
          const ia = cid(A), ib = cid(B), ic = cid(p), id = cid(D);
          if (ia < 0 || ib < 0 || ic < 0 || id < 0) continue;
          if (v0 < 0) tris.push(ia, ib, ic, ia, ic, id);
          else tris.push(ia, ic, ib, ia, id, ic);
        }
      }
    }
  }
  return { pos, tris };
}

/** 거리 함수의 기울기로 매끈한 법선을 구해요. */
function normalsOf(field, pos, e) {
  const out = new Float32Array(pos.length);
  const K = [[1, -1, -1], [-1, -1, 1], [-1, 1, -1], [1, 1, 1]];
  for (let i = 0; i < pos.length; i += 3) {
    let gx = 0, gy = 0, gz = 0;
    for (const [a, b, c] of K) {
      const f = field(pos[i] + a * e, pos[i + 1] + b * e, pos[i + 2] + c * e);
      gx += a * f; gy += b * f; gz += c * f;
    }
    const l = Math.hypot(gx, gy, gz) || 1;
    out[i] = gx / l; out[i + 1] = gy / l; out[i + 2] = gz / l;
  }
  return out;
}

/**
 * 마네킹 겉면을 만들어요.
 * opts: { look, k(키 배율), at(뼈 이름 → 서 있는 자리), index(뼈 이름 → 번호), parent(뼈 이름 → 부모 이름), headP }
 * 돌려주는 것: { body: { position, normal, color, skinIndex, skinWeight, index }, head: { position, normal, color, index } }
 */
export function buildMannequin({ look, k, at, index, parent }) {
  const B = look.build, L = B.limbs;
  const V = (x, y, z) => [x * k, y * k, z * k];
  const P = (name) => { const v = at(name); return [v.x, v.y, v.z]; };
  const add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
  const lerp3 = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  const R = (r) => r * k;

  // ── 몸통(가운데)
  const torso = [
    ellipsoid(V(0, 0.905, 0.024), [R(0.142 * B.hips), R(0.105), R(0.084)], 'hips', R(0.05)),
    ellipsoid(V(0, 1.06, 0.014), [R(0.133 * B.waist), R(0.13), R(0.072 * B.waist)], 'spine', R(0.07)),
    ellipsoid(V(0, 1.245, 0.016), [R(0.142 * B.chest), R(0.165), R(0.09 * B.chest)], 'chest', R(0.06)),
    // 목: 위로 갈수록 조금 가늘고, 앞선이 턱끝보다 2 cm쯤 뒤에 있어요(턱 밑이 보이게)
    cone(V(0, 1.42, 0.016), V(0, 1.565, 0.01), R(0.057), R(0.048), 'neck', R(0.05)),
    // 가슴 위쪽: 넓고 납작한 판 하나(둘로 나뉜 둥근 가슴 근육은 여자 가슴처럼 보였어요)
    ellipsoid(V(0, 1.315, -0.004), [R(0.13 * B.chest), R(0.075), R(0.062)], 'chest', R(0.05)),
  ];
  for (const s of [1, -1]) {
    torso.push(
      // 엉덩이(뒤로 둥글게)
      ellipsoid(V(s * 0.064 * B.hips, 0.872, 0.048), [R(0.076 * B.hips), R(0.092), R(0.07)], 'hips', R(0.05)),
      // 등세모근: 목 밑에서 어깨 끝으로 비스듬히
      cone(V(s * 0.035, 1.47, 0.022), V(s * 0.158 * B.shoulders, 1.418, 0.014), R(0.036), R(0.04), s > 0 ? 'clavicleR' : 'clavicleL', R(0.05)),
    );
  }

  // ── 팔 하나(어깨에서 손목까지)
  const arm = (n, s) => {
    const sh = P(`upperArm${n}`), el = P(`foreArm${n}`), wr = P(`hand${n}`);
    const ua = `upperArm${n}`, fa = `foreArm${n}`;
    return [
      ellipsoid(add(sh, V(s * 0.012, -0.03, 0.004)), [R(0.05 * L), R(0.075), R(0.054 * L)], ua, R(0.03)),
      cone(add(sh, V(0, -0.015, 0)), el, R(0.045 * L), R(0.034 * L), ua, R(0.02)),
      ellipsoid(add(lerp3(sh, el, 0.52), V(0, 0, -0.012)), [R(0.036 * L), R(0.08), R(0.034 * L)], ua, R(0.03)),
      ellipsoid(add(lerp3(sh, el, 0.45), V(0, 0, 0.016)), [R(0.036 * L), R(0.085), R(0.034 * L)], ua, R(0.03)),
      ellipsoid(add(el, V(0, 0, 0.006)), [R(0.033 * L), R(0.036), R(0.034 * L)], fa, R(0.02)),
      cone(el, wr, R(0.035 * L), R(0.023 * L), fa, R(0.02)),
      ellipsoid(add(lerp3(el, wr, 0.25), V(0, 0, -0.002)), [R(0.039 * L), R(0.07), R(0.034 * L)], fa, R(0.03)),
    ];
  };
  // ── 다리 하나(엉덩이 관절에서 발끝까지). 발바닥은 바닥(높이 0)에서 평평하게 잘라요.
  const leg = (n, s) => {
    const hp = P(`thigh${n}`), kn = P(`shin${n}`), an = P(`foot${n}`);
    const th = `thigh${n}`, sn = `shin${n}`, ft = `foot${n}`;
    const fx = an[0];
    return [
      cone(add(hp, V(0, 0, 0.006)), add(kn, V(0, 0.03, 0)), R(0.08 * L), R(0.055 * L), th, R(0.03)),
      // 무릎 위 안쪽 근육(물방울 모양): 넓적다리가 무릎으로 매끈하게 이어져요
      ellipsoid(add(lerp3(hp, kn, 0.8), V(-s * 0.02, 0, -0.012)), [R(0.04 * L), R(0.075), R(0.042 * L)], th, R(0.04)),
      ellipsoid(add(lerp3(hp, kn, 0.45), V(s * 0.006, 0, -0.022)), [R(0.068 * L), R(0.16), R(0.058 * L)], th, R(0.04)),
      ellipsoid(add(lerp3(hp, kn, 0.38), V(-s * 0.004, 0, 0.03)), [R(0.064 * L), R(0.15), R(0.054 * L)], th, R(0.04)),
      ellipsoid(add(kn, V(0, 0.004, -0.012)), [R(0.04 * L), R(0.056), R(0.044 * L)], sn, R(0.035)),
      cone(kn, add(an, V(0, 0.01, 0)), R(0.048 * L), R(0.03 * L), sn, R(0.03)),
      ellipsoid(add(lerp3(kn, an, 0.28), V(0, 0, 0.026)), [R(0.048 * L), R(0.1), R(0.046 * L)], sn, R(0.03)),
      ellipsoid(add(an, V(0, -0.004, 0.004)), [R(0.032 * L), R(0.032), R(0.034)], ft, R(0.02)),
      ellipsoid([fx, R(0.036), an[2] + R(0.032)], [R(0.032), R(0.038), R(0.034)], ft, R(0.025)),
      ellipsoid([fx + s * R(0.002), R(0.03), an[2] - R(0.045)], [R(0.042), R(0.032), R(0.1)], ft, R(0.03)),
      ellipsoid([fx + s * R(0.004), R(0.019), an[2] - R(0.148)], [R(0.044), R(0.02), R(0.048)], ft, R(0.02)),
    ];
  };
  const groups = [
    { prims: arm('R', 1), kind: 'arm' }, { prims: arm('L', -1), kind: 'arm' },
    { prims: leg('R', 1), kind: 'leg' }, { prims: leg('L', -1), kind: 'leg' },
  ];
  const all = [...torso, ...groups.flatMap((g) => g.prims)];
  // 팔은 어깨(1.3 m 위)에서만, 다리는 엉덩이(0.74 m 위)에서만 몸통에 녹아 붙어요.
  const armK = (y) => R(0.05) * smooth(1.28 * k, 1.36 * k, y);
  const legK = (y) => R(0.05) * smooth(0.72 * k, 0.84 * k, y);
  const field = (x, y, z) => {
    let d = groupDist(torso, x, y, z);
    for (const g of groups) {
      const gd = groupDist(g.prims, x, y, z);
      if (gd >= FAR) continue;
      d = smin(d, gd, g.kind === 'arm' ? armK(y) : legK(y));
    }
    return Math.max(d, -y); // 발바닥 아래는 잘라요
  };

  const h = 0.0095 * k;
  // 격자 범위: 덩어리들을 감싸는 상자(팔을 벌린 만큼 넓어져요)
  // 위끝은 목 꼭대기(1.61 m)보다 높게: 낮으면 목 위가 잘려 구멍이 나고, 머리를 숨긴 1인칭 화면에서 그 구멍이 보였어요.
  const glo = [Infinity, -0.02 * k, Infinity], ghi = [-Infinity, 1.66 * k, -Infinity];
  for (const p of all) for (const a of [0, 2]) { glo[a] = Math.min(glo[a], p.box[a]); ghi[a] = Math.max(ghi[a], p.box[a + 3]); }
  const bodyMesh = surfaceNets(field, glo, ghi, h);
  const out = { pos: bodyMesh.pos, nrm: Array.from(normalsOf(field, bodyMesh.pos, h * 0.5)), idx: bodyMesh.tris, si: [], sw: [] };

  // ── 살갗 무게
  const chainUp = (b, steps) => { const res = [b]; let c = b; for (let i = 0; i < steps && parent(c); i++) { c = parent(c); res.push(c); } return res; };
  const related = (b0, b) => b === b0 || chainUp(b, 2).includes(b0) || chainUp(b0, 2).includes(b);
  const SOFT = 0.016 * k;
  const weigh = (prims, x, y, z) => {
    let best = null, dmin = Infinity;
    const ds = [];
    for (const p of prims) {
      if (!inBox(p, x, y, z)) continue;
      const d = p.f(x, y, z);
      ds.push([p, d]);
      if (d < dmin) { dmin = d; best = p; }
    }
    const acc = {};
    for (const [p, d] of ds) {
      if (!related(best.bone, p.bone)) continue;
      const w = Math.exp(-(d - dmin) / SOFT);
      if (w < 1e-3) continue;
      acc[p.bone] = (acc[p.bone] || 0) + w;
    }
    const list = Object.entries(acc).sort((a, b) => b[1] - a[1]).slice(0, 4);
    const total = list.reduce((s, [, w]) => s + w, 0);
    return list.map(([b, w]) => [index[b], w / total]);
  };
  const pushW = (o, w) => {
    for (let i = 0; i < 4; i++) { o.si.push(w[i] ? w[i][0] : 0); o.sw.push(w[i] ? w[i][1] : 0); }
  };
  for (let i = 0; i < out.pos.length; i += 3) pushW(out, weigh(all, out.pos[i], out.pos[i + 1], out.pos[i + 2]));

  // ── 손(더 고운 격자): 손바닥, 손가락 넷, 엄지. 손목 쪽은 아래팔과 섞여요.
  for (const [n, s] of [['R', 1], ['L', -1]]) {
    const el = at(`foreArm${n}`), wr = at(`hand${n}`);
    const dir = new Vector3().subVectors(wr, el).normalize();
    const palmSide = new Vector3(dir.y * s, -dir.x * s, 0).normalize();
    const hp = (d) => wr.clone().addScaledVector(dir, d * k);
    const arr = (v) => [v.x, v.y, v.z];
    const prims = [
      cone(arr(hp(-0.04)), arr(hp(0.015)), R(0.024 * L), R(0.022 * L), `hand${n}`, R(0.012)),
      ellipsoid(arr(hp(0.052)), [R(0.0165 * L), R(0.046), R(0.041 * L)], `hand${n}`, R(0.014)),
    ];
    const bendAxis = new Vector3().crossVectors(dir, palmSide).normalize();
    const finger = (start, d0, segs, rad, bends, axis) => {
      let p = start.clone();
      const d = d0.clone().normalize();
      const taper = [1, 0.94, 0.86, 0.78];
      segs.forEach((len, i) => {
        d.applyAxisAngle(axis, bends[i]);
        const q = p.clone().addScaledVector(d, len * k * (look.proportions?.fingers || 1));
        prims.push(cone(arr(p), arr(q), rad * L * taper[i] * k, rad * L * taper[i + 1] * k, `hand${n}`, R(0.006)));
        p = q;
      });
    };
    for (const [off, segs, rad, curl] of [
      [-0.026, [0.044, 0.025, 0.019], 0.0088, 1],
      [-0.0088, [0.047, 0.028, 0.02], 0.0092, 1.08],
      [0.0088, [0.044, 0.026, 0.019], 0.0087, 1.15],
      [0.026, [0.035, 0.021, 0.017], 0.0077, 1.25],
    ]) {
      const start = hp(0.078).add(new Vector3(0, 0, off * k * L)).addScaledVector(palmSide, 0.002 * k);
      finger(start, dir.clone().add(new Vector3(0, 0, off * 1.2)), segs, rad, [0.14 * curl, 0.34 * curl, 0.24 * curl], bendAxis);
    }
    {
      const start = hp(0.018).add(new Vector3(0, 0, -0.022 * k)).addScaledVector(palmSide, 0.006 * k);
      const d0 = dir.clone().multiplyScalar(0.85).add(new Vector3(0, 0, -0.38)).addScaledVector(palmSide, 0.12);
      finger(start, d0, [0.034, 0.028, 0.023], 0.0118, [0.04, 0.12, 0.1], new Vector3().crossVectors(d0, palmSide).normalize());
    }
    // 손가락끼리는 얇게만 녹아 붙어요(손바닥에서 갈라져 보이게).
    const hf = (x, y, z) => groupDist(prims, x, y, z);
    const lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity];
    for (const p of prims) for (let a = 0; a < 3; a++) { lo[a] = Math.min(lo[a], p.box[a]); hi[a] = Math.max(hi[a], p.box[a + 3]); }
    const hh = 0.0034 * k;
    const m = surfaceNets(hf, lo, hi, hh);
    const nrm = normalsOf(hf, m.pos, hh * 0.5);
    const base = out.pos.length / 3;
    for (let i = 0; i < m.pos.length; i += 3) {
      out.pos.push(m.pos[i], m.pos[i + 1], m.pos[i + 2]);
      out.nrm.push(nrm[i], nrm[i + 1], nrm[i + 2]);
      // 손목에서 아래팔과 섞여요(손목 위 2 cm ~ 아래 1.5 cm).
      const t = (m.pos[i] - wr.x) * dir.x + (m.pos[i + 1] - wr.y) * dir.y + (m.pos[i + 2] - wr.z) * dir.z;
      const wh = smooth(-0.02 * k, 0.015 * k, t);
      pushW(out, wh > 0.999 ? [[index[`hand${n}`], 1]] : [[index[`hand${n}`], wh], [index[`foreArm${n}`], 1 - wh]]);
    }
    for (const t of m.tris) out.idx.push(t + base);
  }

  // ── 머리(얼굴 없음): 머리통, 턱, 귀. 아래쪽은 목과 겹쳐 이어져요.
  const headPrims = [
    // 옆에서 본 얼굴 앞선: 이마에서 턱끝까지 거의 곧게 조금씩 물러나다가, 턱끝에서 둥글게 꺾여
    // 턱 밑이 목 쪽으로 올라가요(2026-12-14 사용자가 그려 준 옆모습). 턱끝이 앞으로 불룩하면 주걱턱처럼 보여요.
    ellipsoid(V(0, 1.642, 0.018), [R(0.075), R(0.088), R(0.097)], 'head', R(0.06)),
    // 얼굴 앞: 위(이마 아래)에서 턱끝까지 굵기가 줄어드는 막대라 앞선이 곧아요. 아래 끝의 공이 둥근 턱끝이에요.
    cone(V(0, 1.628, -0.004), V(0, 1.536, -0.033), R(0.074), R(0.032), 'head', R(0.05)),
    // 턱 옆과 귀 밑(턱 모서리): 턱 밑이 턱끝보다 내려가지 않게 조금 올려요
    ellipsoid(V(0, 1.562, 0.014), [R(0.058), R(0.046), R(0.058)], 'head', R(0.05)),
    cone(V(0, 1.5, 0.012), V(0, 1.6, 0.004), R(0.05), R(0.05), 'head', R(0.04)),
  ];
  if (look.ears !== false) {
    for (const s of [1, -1]) headPrims.push(ellipsoid(V(s * 0.075, 1.618, 0.014), [R(0.011), R(0.029), R(0.019)], 'head', R(0.012)));
  }
  const hfn = (x, y, z) => groupDist(headPrims, x, y, z);
  const hhh = 0.005 * k;
  const hm = surfaceNets(hfn, [-0.105 * k, 1.47 * k, -0.125 * k], [0.105 * k, 1.75 * k, 0.13 * k], hhh);
  const head = { pos: hm.pos, nrm: Array.from(normalsOf(hfn, hm.pos, hhh * 0.5)), idx: hm.tris };
  return { body: out, head };
}

/** 위 결과를 three 겉면으로 바꿔요(color: 살갗 색). */
export function mannequinGeometry(part, color, skinned) {
  const g = new BufferGeometry();
  g.setAttribute('position', new Float32BufferAttribute(part.pos, 3));
  g.setAttribute('normal', new Float32BufferAttribute(part.nrm, 3));
  const n = part.pos.length / 3;
  const col = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { col[i * 3] = color.r; col[i * 3 + 1] = color.g; col[i * 3 + 2] = color.b; }
  g.setAttribute('color', new Float32BufferAttribute(col, 3));
  if (skinned) {
    g.setAttribute('skinIndex', new Uint16BufferAttribute(part.si, 4));
    g.setAttribute('skinWeight', new Float32BufferAttribute(part.sw, 4));
  }
  g.setIndex(n > 65535 ? new Uint32BufferAttribute(part.idx, 1) : part.idx);
  return g;
}
