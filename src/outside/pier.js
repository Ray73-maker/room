// 여의도 북쪽 물가의 나무 잔교와 나룻배예요(2026-12-14, 사용자가 여의도 지도에 「선착장」으로 그림).
// 숫자는 src/layout.js의 OUTSIDE.pier에 있어요. 방에서 멀리 보이므로 나무줄기와 같은 바깥 재질(공기 원근)을 써요.
// 그 재질은 물체를 돌리면 겉면 방향이 따라 돌지 않아서, 조각마다 자리와 방향을 미리 굳혀 한 덩어리로 합쳐요.
import { BoxGeometry, BufferAttribute, BufferGeometry, Color, CylinderGeometry, Group, Matrix4, Mesh, Quaternion, Vector3 } from 'three';
import { SITE } from '../sun.js';
import { toLocal, curvatureDrop } from './terrain.js';

/** 조각(위치·겉면 방향·색)을 모아 한 덩어리로 합치는 도우미. */
function parts() {
  const pos = [], nor = [], col = [];
  const tmp = new Color();
  const add = (geo, matrix, color, jitter = 0, seed = 0) => {
    const g = (geo.index ? geo.toNonIndexed() : geo).applyMatrix4(matrix);
    const p = g.getAttribute('position').array, n = g.getAttribute('normal').array;
    tmp.set(color);
    const k = 1 + jitter * (Math.sin(seed * 12.9898) * 43758.5453 % 1);
    for (let i = 0; i < p.length; i += 3) {
      pos.push(p[i], p[i + 1], p[i + 2]);
      nor.push(n[i], n[i + 1], n[i + 2]);
      col.push(tmp.r * k, tmp.g * k, tmp.b * k);
    }
  };
  const build = () => {
    const g = new BufferGeometry();
    g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3));
    g.setAttribute('normal', new BufferAttribute(new Float32Array(nor), 3));
    g.setAttribute('color', new BufferAttribute(new Float32Array(col), 3));
    g.computeBoundingSphere();
    return g;
  };
  return { add, build };
}

const UP = new Vector3(0, 1, 0);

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
const m4 = (x, y, z, q = new Quaternion(), s = new Vector3(1, 1, 1)) => new Matrix4().compose(new Vector3(x, y, z), q, s);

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

export function createPier(ctx, { model, groundY, siteH, shading, mesh }) {
  const P = ctx.layout.OUTSIDE.pier;
  if (!P) return null;
  const shift = model.shift || { x: 0, z: 0 };
  const at = toLocal(SITE, P.at[0], P.at[1]);
  const px = at.x - shift.x, pz = at.z - shift.z;
  // 그물눈을 받으면 화면 속 땅을, 없으면(시험) 지형 모형을 따라요.
  const read = mesh ? meshReader(mesh, px, pz, 900) : null;
  const wet = read ? (x, z) => (read(x, z)?.depth ?? 1) < 0 : (x, z) => model.sample(x, z).water > 0.5;

  // 가장 가까운 물가를 찾아요. 지도의 네모가 물 위에 있으면 가장 가까운 뭍 쪽으로 찾아요.
  const startWet = wet(px, pz);
  let best = null;
  for (let k = 0; k < 72; k++) {
    const a = (k / 72) * Math.PI * 2, ux = Math.sin(a), uz = -Math.cos(a);
    for (let s = 1; s < 400; s += 1) {
      if (wet(px + ux * s, pz + uz * s) !== startWet) {
        if (!best || s < best.s) best = { s, ux, uz };
        break;
      }
    }
  }
  if (!best) return null;
  let s0 = best.s - 1;
  while (s0 < best.s && wet(px + best.ux * s0, pz + best.uz * s0) === startWet) s0 += 0.1;
  const bx = px + best.ux * s0, bz = pz + best.uz * s0; // 물가
  const dx = startWet ? -best.ux : best.ux, dz = startWet ? -best.uz : best.uz; // 뭍에서 강 쪽
  const sx = bx, sz = bz;
  const drop = curvatureDrop(Math.hypot(sx, sz));
  const sceneY = (h) => groundY + (h - siteH) - drop;
  // 화면에 그려지는 땅이나 물낯의 높이예요. 성긴 그물눈에서는 물가 근처 물낯이 비스듬해서, 모형의 물높이 대신 이 값을 따라요.
  const surfaceAt = (x, z) => read?.(x, z)?.y ?? sceneY(model.sample(x, z).surface);
  const waterY = surfaceAt(sx + dx * 1.5, sz + dz * 1.5);
  const back = P.landward; // 물가에서 뭍 쪽으로 들어온 길이
  const rootX = sx - dx * back, rootZ = sz - dz * back;
  const deckTop = Math.max(waterY + P.deck, surfaceAt(rootX, rootZ) + 0.12);

  // 잔교의 축: 물가 뿌리에서 강 쪽(+u)으로, 옆은 v예요.
  const yaw = Math.atan2(dx, dz) - Math.PI / 2; // 길이 방향(+X)이 (dx, dz)를 보게
  const q = new Quaternion().setFromAxisAngle(UP, yaw);
  const local = (u, v) => [dx * u - dz * v, dz * u + dx * v]; // 뿌리에서 잰 평면 자리
  const bedY = (u, v) => {
    const [ox, oz] = local(u, v);
    const x = rootX + ox, z = rootZ + oz;
    return surfaceAt(x, z) - (wet(x, z) ? 2.5 : 0); // 물속에서는 강바닥까지
  };

  const pier = parts();
  const W = P.width, Lp = P.length;
  // 기둥: 3 m마다 양쪽에 한 쌍, 강바닥(뭍에서는 땅)에 박혀 있어요. 끝 기둥은 배를 매게 조금 높아요.
  const postGeo = new CylinderGeometry(P.postR, P.postR * 1.1, 1, 8);
  const posts = [];
  for (let u = 0.4; u <= Lp + 0.01; u += P.postEvery) posts.push(u);
  if (Lp - posts[posts.length - 1] > 0.5) posts.push(Lp - 0.15);
  posts.forEach((u, i) => {
    for (const v of [-W / 2 + 0.08, W / 2 - 0.08]) {
      const bottom = bedY(u, v) - 0.3;
      const top = deckTop + (i === posts.length - 1 ? 0.55 : -0.05);
      const [ox, oz] = local(u, v);
      pier.add(postGeo, m4(ox, (bottom + top) / 2, oz, new Quaternion(), new Vector3(1, top - bottom, 1)), '#4d4033', 0.12, u * 7 + v);
    }
    // 기둥머리를 가로지르는 들보
    const [ox, oz] = local(u, 0);
    pier.add(new BoxGeometry(0.14, 0.16, W), m4(ox, deckTop - 0.2, oz, q), '#54463a', 0.1, u);
  });
  // 세로 들보 두 줄
  for (const v of [-W / 2 + 0.25, W / 2 - 0.25]) {
    const [ox, oz] = local(Lp / 2, v);
    pier.add(new BoxGeometry(Lp, 0.16, 0.1), m4(ox, deckTop - 0.1, oz, q), '#5a4b3d', 0.08, v);
  }
  // 깔판: 폭 22 cm 널을 2.5 cm 틈을 두고 가로로 깔아요. 널마다 바랜 정도가 조금씩 달라요.
  const plank = new BoxGeometry(0.22, 0.05, W);
  for (let u = 0.12, i = 0; u < Lp; u += 0.245, i++) {
    const [ox, oz] = local(u, 0);
    pier.add(plank, m4(ox, deckTop - 0.025, oz, q), '#8b7860', 0.16, i + 0.5);
  }
  const group = new Group();
  group.name = 'outside-pier';
  const pierMesh = new Mesh(pier.build(), shading.bark);
  pierMesh.position.set(rootX, 0, rootZ);
  pierMesh.userData.static = true;
  group.add(pierMesh);

  // ── 나룻배: 잔교 끝 아래쪽 옆에 대어 두었어요.
  const B = P.boat;
  const side = P.boatSide; // 잔교의 어느 쪽에 댔는지(+1, -1)
  const bu = Lp - B.length / 2 - 1.2, bv = side * (W / 2 + B.beam / 2 + 0.25);
  const boat = parts();
  const hull = hullGeometry(B.length, B.beam, B.depth);
  const draft = B.draft;
  const boatQ = q.clone(); // 배 길이 방향도 잔교와 나란해요
  const hm = m4(0, -draft, 0, boatQ);
  boat.add(hull.geometry, hm, '#5f4c39', 0, 0);
  // 뱃전 위 테두리(두께가 있어 보이게)
  for (let i = 0; i < hull.sec.length - 1; i++) {
    for (const j of [0, 3]) {
      const a = new Vector3(...hull.sec[i][j]), b = new Vector3(...hull.sec[i + 1][j]);
      const mid = a.clone().add(b).multiplyScalar(0.5), len = a.distanceTo(b);
      const dir = b.clone().sub(a).normalize();
      const rq = new Quaternion().setFromUnitVectors(new Vector3(1, 0, 0), dir);
      boat.add(new BoxGeometry(len + 0.02, 0.05, 0.07), new Matrix4().multiplyMatrices(hm, m4(mid.x, mid.y + 0.02, mid.z, rq)), '#6e5944', 0, i);
    }
  }
  // 가로 앉을깨 세 개
  for (const t of [-0.55, 0, 0.5]) {
    const a = Math.abs(t), w = (B.beam / 2) * (1 - 0.42 * a ** 3);
    boat.add(new BoxGeometry(0.24, 0.05, w * 2 - 0.06), new Matrix4().multiplyMatrices(hm, m4((t * B.length) / 2, B.depth - 0.14 + 0.3 * a * a, 0)), '#7a6650', 0, t);
  }
  // 삿대: 배 안에 비스듬히 눕혀 두었어요.
  const poleQ = new Quaternion().setFromUnitVectors(UP, new Vector3(1, 0.06, 0.12).normalize());
  boat.add(new CylinderGeometry(0.03, 0.035, B.length * 0.62, 6), new Matrix4().multiplyMatrices(hm, m4(0, B.depth * 0.55, -B.beam * 0.12, poleQ)), '#6a5a45', 0, 0);
  const boatMesh = new Mesh(boat.build(), shading.bark);
  const [box, boz] = local(bu, bv);
  const boatBase = surfaceAt(rootX + box, rootZ + boz);
  boatMesh.position.set(rootX + box, boatBase, rootZ + boz);
  group.add(boatMesh);

  // 배를 맨 줄: 이물 쪽 뱃전에서 잔교 끝 기둥머리까지
  const rope = parts();
  const [ex, ez] = local(posts[posts.length - 1], side * (W / 2 - 0.08));
  const ropeTop = new Vector3(rootX + ex, deckTop + 0.5, rootZ + ez);
  const bowLocal = new Vector3(B.length / 2 - 0.3, B.depth + 0.25 - draft, 0).applyQuaternion(boatQ);
  const ropeEnd = new Vector3(rootX + box, boatBase, rootZ + boz).add(bowLocal);
  const rl = ropeTop.distanceTo(ropeEnd);
  const rq = new Quaternion().setFromUnitVectors(UP, ropeTop.clone().sub(ropeEnd).normalize());
  const rmid = ropeTop.clone().add(ropeEnd).multiplyScalar(0.5);
  rope.add(new CylinderGeometry(0.018, 0.018, rl, 5), m4(rmid.x, rmid.y, rmid.z, rq), '#8a7b5e', 0, 0);
  const ropeMesh = new Mesh(rope.build(), shading.bark);
  group.add(ropeMesh);

  // 물결에 배가 천천히 오르내려요.
  let t = 0;
  function update(dt) {
    t += dt;
    const bob = Math.sin(t * 1.3) * 0.025 + Math.sin(t * 0.47 + 1) * 0.015;
    boatMesh.position.y = boatBase + bob;
  }
  return { object3d: group, update, info: { rootX, rootZ, dx, dz, deckTop, waterY, shoreFromMark: startWet ? -s0 : s0 } };
}
