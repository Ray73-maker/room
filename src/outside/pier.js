// 나룻배의 몸통 모양과, 화면에 그려지는 땅 그물눈을 읽는 도우미예요.
// 처음에는 여의도 선착장(나무 잔교와 보이기만 하는 큰 나룻배, 2026-12-14)을 여기서 그렸어요. 2026-12-16에 항구마다
// 탈 수 있는 배를 두면서 여의도 선착장도 다른 나루와 같은 잔교(src/outside/ferry.js, 자리는 ports.js)로 바꿨어요.
import { BufferAttribute, BufferGeometry } from 'three';

/**
 * 화면에 그려지는 땅 그물눈에서 값을 읽는 도우미예요. 멀리 있는 땅은 그물눈이 수백 m로 성겨서,
 * 화면 속 물가가 지형 모형의 물가와 많이 달라요. 잔교는 화면에 보이는 물가에 닿아야 하므로 그물눈을 따라요.
 */
export function meshReader(mesh, cx, cz, range) {
  const { xs, zs, index, y, depth } = mesh;
  const tris = [];
  for (let t = 0; t < index.length; t += 3) {
    const a = index[t], b = index[t + 1], c = index[t + 2];
    const mx = Math.min(xs[a], xs[b], xs[c]), Mx = Math.max(xs[a], xs[b], xs[c]);
    const mz = Math.min(zs[a], zs[b], zs[c]), Mz = Math.max(zs[a], zs[b], zs[c]);
    if (Mx < cx - range || mx > cx + range || Mz < cz - range || mz > cz + range) continue;
    tris.push(a, b, c);
  }
  return (x, z) => {
    for (let t = 0; t < tris.length; t += 3) {
      const a = tris[t], b = tris[t + 1], c = tris[t + 2];
      const x0 = xs[a], z0 = zs[a];
      const d = (zs[b] - zs[c]) * (x0 - xs[c]) + (xs[c] - xs[b]) * (z0 - zs[c]);
      const wa = ((zs[b] - zs[c]) * (x - xs[c]) + (xs[c] - xs[b]) * (z - zs[c])) / d;
      const wb = ((zs[c] - z0) * (x - xs[c]) + (x0 - xs[c]) * (z - zs[c])) / d;
      const wc = 1 - wa - wb;
      if (wa < -1e-6 || wb < -1e-6 || wc < -1e-6) continue;
      return { y: wa * y(a) + wb * y(b) + wc * y(c), depth: wa * depth(a) + wb * depth(b) + wc * depth(c) };
    }
    return null;
  };
}

/** 나룻배의 몸통: 바닥이 평평하고 이물과 고물이 들린 나무배. 길이 방향은 +X예요. */
export function hullGeometry(L, beam, depth) {
  const n = 18, sec = [];
  for (let i = 0; i <= n; i++) {
    const t = (i / n) * 2 - 1, a = Math.abs(t);
    const w = (beam / 2) * (1 - 0.42 * a ** 3);
    const wb = w * 0.72 * (1 - 0.35 * a ** 4);
    const bottom = 0.28 * Math.max(0, (a - 0.55) / 0.45) ** 2;
    const sheer = depth + 0.3 * a * a;
    const x = (t * L) / 2;
    sec.push([[x, sheer, -w], [x, bottom + 0.1, -wb], [x, bottom + 0.1, wb], [x, sheer, w]]);
  }
  const tri = [];
  const quad = (a, b, c, d) => tri.push(a, b, c, a, c, d);
  for (let i = 0; i < n; i++) {
    const A = sec[i], B = sec[i + 1];
    for (let j = 0; j < 3; j++) quad(A[j], B[j], B[j + 1], A[j + 1]);
  }
  quad(sec[0][0], sec[0][1], sec[0][2], sec[0][3]);
  const e = sec[n];
  quad(e[3], e[2], e[1], e[0]);
  // 안쪽 면: 같은 면을 거꾸로 감아서 배 안이 보이게 해요.
  const inner = [];
  for (let i = 0; i < tri.length; i += 3) inner.push(tri[i + 2], tri[i + 1], tri[i]);
  const all = tri.concat(inner);
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(new Float32Array(all.flat()), 3));
  g.computeVertexNormals();
  return { geometry: g, sec };
}
