// 창밖의 가까운 나무예요(방에서 약 4 km 안). 언덕은 숲(활엽수와 소나무), 물가는 버드나무, 들판에는 드문드문 서 있어요.
// 멀수록 성기게 놓는 대신 한 그루를 크게 그려서 숲의 결을 내요. 더 먼 숲은 땅 색으로만 그려요.
import { BufferAttribute, Color, ConeGeometry, CylinderGeometry, Group, IcosahedronGeometry, InstancedMesh, Matrix4, Quaternion, Vector3 } from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { curvatureDrop, fbm } from './terrain.js';

const MAX_R = 4000;
const MIN_R = 45;

function rand(i, k) {
  let n = Math.imul(i ^ 0x9e3779b9, 0x85ebca6b) ^ Math.imul(k + 17, 0xc2b2ae35);
  n = Math.imul(n ^ (n >>> 15), 0x27d4eb2f);
  return ((n ^ (n >>> 13)) >>> 0) / 4294967295;
}

function white(g) {
  const n = g.getAttribute('position').count;
  g.setAttribute('color', new BufferAttribute(new Float32Array(n * 3).fill(1), 3));
  return g;
}

/** 울퉁불퉁한 둥근 잎 덩어리(반지름 1, 가운데가 원점) */
function crownGeometry() {
  const g = new IcosahedronGeometry(1, 1);
  const p = g.getAttribute('position');
  const v = new Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const k = 0.82 + 0.3 * fbm(v.x * 2.3 + 5, v.z * 2.3 + v.y * 1.7, 2);
    p.setXYZ(i, v.x * k, v.y * k * 0.85, v.z * k);
  }
  g.deleteAttribute('normal');
  const merged = mergeGeometries([g.toNonIndexed()]);
  merged.computeVertexNormals();
  return white(merged);
}

/** 소나무 잎(원뿔 두 단, 밑이 원점, 높이 1) */
function pineGeometry() {
  const a = new ConeGeometry(0.42, 0.62, 7).translate(0, 0.31, 0);
  const b = new ConeGeometry(0.3, 0.5, 7).translate(0, 0.62, 0);
  const g = mergeGeometries([a.toNonIndexed(), b.toNonIndexed()]);
  g.computeVertexNormals();
  return white(g);
}

export function createTrees(_ctx, { model, groundY, siteH, material }) {
  const items = [];
  // 가까운 곳은 촘촘히, 먼 곳은 성기게 후보 자리를 훑어요.
  let id = 0;
  for (let r = MIN_R; r < MAX_R; r += Math.max(7, r * 0.03)) {
    const step = Math.max(7, r * 0.03);
    const n = Math.max(8, Math.round((Math.PI * 2 * r) / step));
    for (let j = 0; j < n; j++) {
      id++;
      const a = ((j + rand(id, 1)) / n) * Math.PI * 2;
      const rr = r + (rand(id, 2) - 0.5) * step;
      const x = Math.cos(a) * rr, z = Math.sin(a) * rr;
      const s = model.sample(x, z);
      if (s.water > 0.5 || s.rock > 0.5) continue;
      const above = s.h - s.level;
      const forest = Math.min(1, Math.max(0, (above - 12) / 18 + (fbm(x / 160, z / 160, 3) - 0.5) * 0.8)) * (1 - s.sand * 0.9);
      const shoreK = s.shore > 0 && s.shore < 70 ? 1 - s.shore / 70 : 0;
      let kind = null;
      const roll = rand(id, 3);
      if (roll < forest * 0.75) kind = fbm(x / 700 + 31, z / 700, 3) > 0.48 + rand(id, 4) * 0.12 ? 'pine' : 'decid';
      else if (roll < shoreK * 0.35 + s.sand * 0.04) kind = 'willow';
      else if (roll < 0.035) kind = rand(id, 5) < 0.6 ? 'decid' : 'willow';
      if (!kind) continue;
      const grow = 1 + rr / 2200; // 먼 나무는 숲 덩어리처럼 크게
      const y = groundY + (s.h - siteH) - curvatureDrop(rr) - 0.4;
      items.push({ kind, x, y, z, size: (0.8 + 0.4 * rand(id, 6)) * grow, tone: rand(id, 7), turn: rand(id, 8) * Math.PI * 2 });
    }
  }
  if (items.length === 0) return null;

  const byKind = (k) => items.filter((t) => t.kind === k);
  const pines = byKind('pine'), leafy = items.filter((t) => t.kind !== 'pine');

  const trunks = new InstancedMesh(white(new CylinderGeometry(0.16, 0.24, 1, 5).translate(0, 0.5, 0)), material, items.length);
  const crowns = new InstancedMesh(crownGeometry(), material, Math.max(1, leafy.length));
  const pineTops = new InstancedMesh(pineGeometry(), material, Math.max(1, pines.length));

  const m = new Matrix4(), q = new Quaternion(), p = new Vector3(), sc = new Vector3(), up = new Vector3(0, 1, 0);
  items.forEach((t, i) => {
    const trunkH = t.kind === 'pine' ? 4.2 : t.kind === 'willow' ? 2.6 : 3.6;
    q.setFromAxisAngle(up, t.turn);
    m.compose(p.set(t.x, t.y, t.z), q, sc.set(t.size * 1.3, trunkH * t.size, t.size * 1.3));
    trunks.setMatrixAt(i, m);
  });
  leafy.forEach((t, i) => {
    const willow = t.kind === 'willow';
    const rad = (willow ? 3.6 : 3.1) * t.size;
    const lift = (willow ? 2.6 : 3.6) * t.size + rad * (willow ? 0.55 : 0.7);
    q.setFromAxisAngle(up, t.turn);
    m.compose(p.set(t.x, t.y + lift, t.z), q, sc.set(rad, rad * (willow ? 0.9 : 1.15), rad));
    crowns.setMatrixAt(i, m);
  });
  pines.forEach((t, i) => {
    q.setFromAxisAngle(up, t.turn);
    const h = 11 * t.size;
    m.compose(p.set(t.x, t.y + 2.2 * t.size, t.z), q, sc.set(h * 0.55, h, h * 0.55));
    pineTops.setMatrixAt(i, m);
  });

  const group = [trunks, crowns, pineTops];
  for (const mesh of group) {
    mesh.frustumCulled = false;
    mesh.instanceMatrix.needsUpdate = true;
  }
  crowns.count = leafy.length;
  pineTops.count = pines.length;

  const c = new Color();
  const trunkColor = new Color('#4a3f36');
  function paint(pal) {
    items.forEach((t, i) => trunks.setColorAt(i, c.copy(trunkColor).multiplyScalar(0.8 + 0.4 * t.tone)));
    leafy.forEach((t, i) => {
      if (t.kind === 'willow') c.copy(pal.decid).lerp(pal.reed, 0.45);
      else c.copy(pal.decid);
      crowns.setColorAt(i, c.multiplyScalar(0.8 + 0.4 * t.tone));
    });
    pines.forEach((t, i) => pineTops.setColorAt(i, c.copy(pal.pine).multiplyScalar(0.85 + 0.3 * t.tone)));
    for (const mesh of group) if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }

  const object3d = new Group();
  object3d.name = 'outside-trees';
  object3d.add(...group);
  return { object3d, paint, count: items.length };
}
