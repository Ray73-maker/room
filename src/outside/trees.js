// 창밖의 나무예요(방에서 약 4 km 안). 언덕은 숲(활엽수와 소나무), 물가는 버드나무, 들판에는 드문드문 서 있어요.
// - 가까운 나무(NEAR_R 안): 줄기와 가지를 코드로 키운 모양(src/outside/treeKit.js)을 여러 그루가 함께 써요.
//   철에 따라 잎이 돋고 물들고 떨어져요. 소나무는 늘 푸르고, 버드나무는 겨울에도 노르스름한 가지가 늘어져요.
// - 먼 나무: 둥근 덩어리 하나로 그려요. 숲은 덩어리를 빈틈없이 붙여서 빼곡한 우듬지로 보여요(멀수록 덩어리 하나가 여러 그루 몫이에요).
//   FOREST_R보다 먼 숲은 땅 색과 셰이더 무늬로만 그려요.
import { BufferAttribute, Color, ConeGeometry, CylinderGeometry, Group, IcosahedronGeometry, InstancedMesh, Matrix4, Quaternion, Vector3 } from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { curvatureDrop, fbm } from './terrain.js';
import { buildTree, createLeafAtlas } from './treeKit.js';
import { leafAmount, willowColor } from './season.js';

const MAX_R = 4000; // 들판·물가 나무를 놓는 거리
const FOREST_R = 6500; // 숲 나무를 놓는 거리
const MIN_R = 45;
const BUSH_R = 900; // 덤불을 놓는 거리(더 멀면 점 하나보다 작아요)
// 후보 자리 간격: 숲은 촘촘히(멀수록 넓게), 들판의 외딴 나무는 예전처럼 성기게
const stepAt = (r) => Math.max(4.5, r * 0.015);
const sparseStepAt = (r) => Math.max(7, r * 0.03);
const NEAR_R = 520;
const NEAR_MAX = 400;
// 가까운 나무의 생김새 갈래: [treeKit 종류, 씨앗]
const VARIANTS = {
  decid: [['broad', 1], ['broad', 2], ['vase', 3]],
  pine: [['pine', 1], ['pine', 2]],
  willow: [['willow', 1], ['willow', 2]],
};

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

/** 울퉁불퉁한 둥근 잎 덩어리(반지름 1, 가운데가 원점). detail 0은 면 20개, 1은 면 80개예요. */
function crownGeometry(detail) {
  const g = new IcosahedronGeometry(1, detail);
  const p = g.getAttribute('position');
  const v = new Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const k = 0.82 + 0.3 * fbm(v.x * 2.3 + 5, v.z * 2.3 + v.y * 1.7, 2);
    p.setXYZ(i, v.x * k, v.y * k * 0.85, v.z * k);
  }
  g.computeVertexNormals();
  return white(g);
}

/** 먼 소나무(원뿔 두 단, 밑이 원점, 높이 1) */
function pineGeometry() {
  // 밑면은 보이지 않아서 빼요.
  const a = new ConeGeometry(0.42, 0.62, 7, 1, true).translate(0, 0.31, 0);
  const b = new ConeGeometry(0.3, 0.5, 7, 1, true).translate(0, 0.62, 0);
  const g = mergeGeometries([a.toNonIndexed(), b.toNonIndexed()]);
  g.computeVertexNormals();
  return white(g);
}

export function createTrees(ctx, { model, groundY, siteH, shading }) {
  const items = [];
  // 낮은 화질에서는 숲을 조금 성기게 해요.
  const thin = ctx?.quality?.tier === 'low' ? 1.4 : 1;
  let id = 0;
  for (let r = MIN_R; r < FOREST_R; r += stepAt(r) * thin) {
    const step = stepAt(r) * thin;
    // 들판의 외딴 나무는 예전 간격일 때와 같은 수가 되게 뽑는 비율을 줄여요.
    const sparseK = Math.min(1, (step / sparseStepAt(r)) ** 2);
    const n = Math.max(8, Math.round((Math.PI * 2 * r) / step));
    for (let j = 0; j < n; j++) {
      id++;
      const a = ((j + rand(id, 1)) / n) * Math.PI * 2;
      const rr = r + (rand(id, 2) - 0.5) * step;
      const x = Math.cos(a) * rr, z = Math.sin(a) * rr;
      const s = model.sample(x, z);
      if (s.water > 0.5 || s.rock > 0.5) continue;
      const above = s.h - s.level;
      const hill = Math.max(0, (above - 7) / 16 + (fbm(x / 160, z / 160, 3) - 0.5) * 0.8);
      // 들판에도 수백 m 크기의 숲 덩어리(작은 숲)가 군데군데 있어요(자연 그대로의 들).
      const grove = Math.max(0, (fbm(x / 420 + 13, z / 420 - 5, 3) - 0.6) * 4);
      const forest = Math.min(1, hill + grove) * (1 - s.sand * 0.9);
      const shoreK = s.shore > 0 && s.shore < 70 ? 1 - s.shore / 70 : 0;
      let kind = null;
      const roll = rand(id, 3);
      // 숲: 숲 정도가 어지간하면 거의 모든 자리에 나무가 서요(빼곡한 숲).
      const forestP = Math.min(1, forest * 1.6) * 0.96;
      const inForest = roll < forestP;
      // 소나무와 활엽수가 수백 m 크기의 무리로 섞여요(서울 둘레 산은 소나무가 많아요).
      if (inForest) kind = fbm(x / 260 + 31, z / 260, 3) * 0.7 + fbm(x / 900, z / 900 + 7, 2) * 0.3 > 0.4 + rand(id, 4) * 0.14 ? 'pine' : 'decid';
      else if (rr < MAX_R && roll < forestP + (shoreK * 0.6 + s.sand * 0.05) * sparseK) kind = 'willow';
      else if (rr < MAX_R && rand(id, 10) < 0.07 * sparseK) kind = rand(id, 5) < 0.6 ? 'decid' : 'willow';
      // 덤불: 가까운 들판에 낮은 떨기나무를 흩어 둬요(작은 활엽수 모양).
      let bush = false;
      if (!kind && rr < BUSH_R && rand(id, 12) < 0.1 * sparseK * (1 - s.sand * 0.7)) { kind = 'decid'; bush = true; }
      if (!kind) continue;
      const near = rr < NEAR_R && !bush; // 덤불은 가까워도 가벼운 덩어리로 그려요
      const grow = near ? 1 : 1 + rr / 2200; // 먼 나무는 크게
      const y = groundY + (s.h - siteH) - curvatureDrop(rr) - (near ? 0.1 : 0.4);
      const size = (bush ? 0.3 + 0.18 * rand(id, 6) : 0.8 + 0.4 * rand(id, 6)) * grow;
      // 숲 덩어리는 옆 덩어리와 맞닿게 넓혀요(멀면 덩어리 하나가 여러 그루 몫이에요).
      const clump = inForest && !near ? Math.max(3.1 * size, 0.62 * step * (0.9 + 0.25 * rand(id, 11))) : 0;
      items.push({ kind, near, bush, x, y, z, size, clump, tone: rand(id, 7), turn: rand(id, 8) * Math.PI * 2, pick: rand(id, 9) });
    }
  }
  if (items.length === 0) return null;
  // 자세히 그리는 나무는 가까운 것부터 NEAR_MAX 그루까지만(아이패드 속도). 나머지는 덩어리로 그려요.
  const nearOnes = items.filter((t) => t.near).sort((a, b) => a.x * a.x + a.z * a.z - b.x * b.x - b.z * b.z);
  for (let i = NEAR_MAX; i < nearOnes.length; i++) nearOnes[i].near = false;

  const m = new Matrix4(), q = new Quaternion(), p = new Vector3(), sc = new Vector3(), up = new Vector3(0, 1, 0);
  const object3d = new Group();
  object3d.name = 'outside-trees';
  const meshes = [];
  const add = (mesh, n) => {
    mesh.count = n;
    mesh.frustumCulled = false;
    mesh.instanceMatrix.needsUpdate = true;
    meshes.push(mesh);
    object3d.add(mesh);
    return mesh;
  };

  // ── 가까운 나무: 갈래마다 줄기·가지 한 벌, 잎 판 한 벌
  const atlas = createLeafAtlas();
  shading.card.uniforms.uAtlas.value = atlas;
  const nearItems = atlas ? items.filter((t) => t.near) : [];
  const groups = [];
  for (const [kind, list] of Object.entries(VARIANTS)) {
    list.forEach(([name, seed], vi) => {
      const mine = nearItems.filter((t) => t.kind === kind && Math.floor(t.pick * list.length) === vi);
      if (!mine.length) return;
      const geo = buildTree(name, seed);
      const bark = add(new InstancedMesh(geo.bark, shading.bark, mine.length), mine.length);
      const cards = add(new InstancedMesh(geo.cards, shading.card, mine.length), mine.length);
      const k = kind === 'pine' ? 1.25 : kind === 'willow' ? 1.05 : 1.15;
      mine.forEach((t, i) => {
        q.setFromAxisAngle(up, t.turn);
        m.compose(p.set(t.x, t.y, t.z), q, sc.setScalar(t.size * k));
        bark.setMatrixAt(i, m);
        cards.setMatrixAt(i, m);
      });
      groups.push({ mine, bark, cards });
    });
  }

  // ── 먼 나무: 덩어리. 줄기는 따로 선 나무에만 그려요(빼곡한 숲은 우듬지에 가려 줄기가 안 보여요).
  const far = atlas ? items.filter((t) => !t.near) : items;
  const CLUMP = 7; // 이보다 넓은 숲 덩어리는 납작한 우듬지 덩어리로 그려요
  const solo = far.filter((t) => t.clump < CLUMP);
  const farPines = far.filter((t) => t.kind === 'pine'), farLeafy = far.filter((t) => t.kind !== 'pine');
  // 덩어리 모양: 900 m 안은 조금 더 둥글게(면 80개), 그 밖과 덤불은 단순하게(면 20개)
  const round = (t) => !t.bush && Math.hypot(t.x, t.z) < 900;
  const nearLeafy = farLeafy.filter(round), farthest = farLeafy.filter((t) => !round(t));
  const trunks = add(new InstancedMesh(white(new CylinderGeometry(0.16, 0.24, 1, 5).translate(0, 0.5, 0)), shading.bark, Math.max(1, solo.length)), solo.length);
  const crowns = add(new InstancedMesh(crownGeometry(1), shading.bark, Math.max(1, nearLeafy.length)), nearLeafy.length);
  const crownsLo = add(new InstancedMesh(crownGeometry(0), shading.bark, Math.max(1, farthest.length)), farthest.length);
  const pineTops = add(new InstancedMesh(pineGeometry(), shading.bark, Math.max(1, farPines.length)), farPines.length);
  solo.forEach((t, i) => {
    const trunkH = t.kind === 'pine' ? 4.2 : t.kind === 'willow' ? 2.6 : 3.6;
    q.setFromAxisAngle(up, t.turn);
    m.compose(p.set(t.x, t.y, t.z), q, sc.set(t.size * 1.3, trunkH * t.size, t.size * 1.3));
    trunks.setMatrixAt(i, m);
  });
  const placeCrown = (mesh) => (t, i) => {
    const willow = t.kind === 'willow';
    q.setFromAxisAngle(up, t.turn);
    if (t.clump >= CLUMP) {
      // 숲 덩어리: 넓고 납작해서 이웃과 이어진 우듬지가 돼요. 꼭대기는 땅에서 10~15 m예요.
      const vy = Math.max(5, t.clump * 0.45);
      const top = (10 + 5 * t.tone) * (1 + Math.hypot(t.x, t.z) / 6000);
      m.compose(p.set(t.x, t.y + top - vy, t.z), q, sc.set(t.clump, vy, t.clump));
    } else {
      const rad = Math.max((willow ? 3.6 : 3.1) * t.size, t.clump);
      const lift = (willow ? 2.6 : 3.6) * t.size + rad * (willow ? 0.55 : 0.7);
      m.compose(p.set(t.x, t.y + lift, t.z), q, sc.set(rad, rad * (willow ? 0.9 : 1.15), rad));
    }
    mesh.setMatrixAt(i, m);
  };
  nearLeafy.forEach(placeCrown(crowns));
  farthest.forEach(placeCrown(crownsLo));
  farPines.forEach((t, i) => {
    q.setFromAxisAngle(up, t.turn);
    if (t.clump >= CLUMP) {
      // 소나무 숲 덩어리: 넓은 원뿔 언덕처럼 솟은 우듬지
      const h = (13 + 5 * t.tone) * (1 + Math.hypot(t.x, t.z) / 6000);
      const w = t.clump / 0.42;
      m.compose(p.set(t.x, t.y - 1.5, t.z), q, sc.set(w, h, w));
    } else {
      const h = 11 * t.size;
      m.compose(p.set(t.x, t.y + 2.2 * t.size, t.z), q, sc.set(h * 0.55, h, h * 0.55));
    }
    pineTops.setMatrixAt(i, m);
  });

  const c = new Color();
  const trunkColor = new Color('#4a3f36');
  const twigColor = new Color().setRGB(0.36, 0.31, 0.27);
  function paint(pal, doy) {
    // 가까운 나무: 그루마다 조금씩 다른 밝기, 철에 맞는 잎·가지 색
    for (const g of groups) {
      g.mine.forEach((t, i) => {
        const k = 0.82 + 0.36 * t.tone;
        g.bark.setColorAt(i, c.setScalar(k));
        g.cards.setColorAt(i, c.setScalar(k));
      });
      g.bark.instanceColor.needsUpdate = true;
      g.cards.instanceColor.needsUpdate = true;
    }
    const u = shading.card.uniforms;
    u.uLeaf.value = leafAmount(doy);
    u.uLeafColor.value.copy(pal.decid);
    u.uTwigColor.value.copy(twigColor);
    u.uPineColor.value.copy(pal.pine);
    u.uWillowColor.value.copy(willowColor(doy));
    // 먼 나무 덩어리
    solo.forEach((t, i) => trunks.setColorAt(i, c.copy(trunkColor).multiplyScalar(0.8 + 0.4 * t.tone)));
    const willowC = willowColor(doy);
    const tint = (mesh) => (t, i) => {
      if (t.kind === 'willow') c.copy(willowC).lerp(pal.decid, 0.4);
      else c.copy(pal.decid);
      // 숲 덩어리는 밝기 차이를 크게 해서 우듬지가 하나하나 보여요.
      mesh.setColorAt(i, c.multiplyScalar(t.clump >= CLUMP ? 0.62 + 0.55 * t.tone : 0.8 + 0.4 * t.tone));
    };
    nearLeafy.forEach(tint(crowns));
    farthest.forEach(tint(crownsLo));
    farPines.forEach((t, i) => pineTops.setColorAt(i, c.copy(pal.pine).multiplyScalar(t.clump >= CLUMP ? 0.7 + 0.5 * t.tone : 0.85 + 0.3 * t.tone)));
    for (const mesh of [trunks, crowns, crownsLo, pineTops]) if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }

  return { object3d, paint, count: items.length, near: nearItems.length };
}
