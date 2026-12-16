// 창밖의 나무예요(방에서 약 4 km 안). 서울 둘레 자연림의 나무로 채워요:
// 언덕은 참나무(신갈·상수리)와 소나무 숲에 단풍나무·산벚나무가 섞이고, 낮은 땅은 느티나무·오리나무,
// 물가는 버드나무, 숲 가장자리와 들판에는 진달래·싸리 떨기나무가 있어요. 나무마다 철 따라 색이 달라요(src/outside/season.js).
// - 가까운 나무(NEAR_R 안): 줄기와 가지를 코드로 키운 모양(src/outside/treeKit.js)을 여러 그루가 함께 써요.
//   철에 따라 잎이 돋고 물들고 떨어져요. 소나무는 늘 푸르고, 버드나무는 겨울에도 노르스름한 가지가 늘어져요.
// - 먼 나무: 둥근 덩어리 하나로 그려요. 숲은 덩어리를 빈틈없이 붙여서 빼곡한 우듬지로 보여요(멀수록 덩어리 하나가 여러 그루 몫이에요).
//   FOREST_R보다 먼 숲은 땅 색과 셰이더 무늬로만 그려요.
import { BufferAttribute, Color, CylinderGeometry, Group, IcosahedronGeometry, InstancedBufferAttribute, InstancedMesh, Matrix4, OctahedronGeometry, Quaternion, Vector3 } from 'three';
import { curvatureDrop, fbm } from './terrain.js';
import { buildTree, createLeafAtlas } from './treeKit.js';
import { speciesLeaf } from './season.js';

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
  oak: [['broad', 1], ['broad', 2]],
  zelkova: [['vase', 3]],
  alder: [['alder', 1]],
  maple: [['maple', 1]],
  cherry: [['cherry', 1]],
  pine: [['pine', 1], ['pine', 2]],
  willow: [['willow', 1], ['willow', 2]],
};
// 가까운 나무의 크기 배율
const NEAR_SCALE = { pine: 1.2, willow: 1.05, maple: 1.0, cherry: 1.05 };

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

/** 먼 소나무의 갓(밑이 원점, 높이 1): 한국 소나무처럼 위가 둥글고 옆으로 울퉁불퉁 퍼진 달걀꼴이에요(뾰족한 전나무꼴이 아니에요). */
function pineGeometry(simple) {
  // 2 km 밖은 점처럼 작아서 면 8개짜리로 그려요(가까운 쪽은 면 20개).
  const g = simple ? new OctahedronGeometry(1, 0) : new IcosahedronGeometry(1, 0);
  const p = g.getAttribute('position');
  const v = new Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const k = 0.8 + 0.35 * fbm(v.x * 2.1 + 3, v.z * 2.1 - v.y * 1.3, 2);
    // 아래는 좁고(줄기가 보이게) 위는 넓고 둥글게
    const wide = v.y < 0 ? 0.62 : 1;
    p.setXYZ(i, v.x * k * 0.46 * wide, 0.62 + v.y * 0.38 * k, v.z * k * 0.46 * wide);
  }
  g.computeVertexNormals();
  return white(g);
}

export function createTrees(ctx, { model, groundY, siteH, shading, clear = [], keepOff = null }) {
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
      if (s.water > 0.5 || s.rock > 0.5 || (s.beach || 0) > 0.6) continue;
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
      if (inForest) {
        if (fbm(x / 260 + 31, z / 260, 3) * 0.7 + fbm(x / 900, z / 900 + 7, 2) * 0.3 > 0.4 + rand(id, 4) * 0.14) kind = 'pine';
        else {
          // 활엽수 숲: 언덕은 참나무가 대부분이고 단풍나무·산벚나무가 섞여요. 낮은 땅의 작은 숲은 느티나무·오리나무가 섞여요.
          const b = rand(id, 13);
          if (above < 6) kind = b < 0.22 ? 'alder' : b < 0.42 ? 'zelkova' : b < 0.5 ? 'cherry' : 'oak';
          else kind = b < 0.1 ? 'maple' : b < 0.18 ? 'cherry' : 'oak';
        }
      } else if (rr < MAX_R && roll < forestP + (shoreK * 0.6 + s.sand * 0.05) * sparseK) kind = rand(id, 14) < 0.78 ? 'willow' : 'alder';
      else if (rr < MAX_R && rand(id, 10) < 0.07 * sparseK) {
        // 들판에 홀로 선 나무: 느티나무가 많아요.
        const b = rand(id, 5);
        kind = b < 0.45 ? 'zelkova' : b < 0.62 ? 'oak' : b < 0.7 ? 'cherry' : 'willow';
      }
      // 덤불: 숲 가장자리는 진달래, 들판은 싸리 같은 낮은 떨기나무
      let bush = false;
      if (!kind && rr < BUSH_R && rand(id, 12) < 0.1 * sparseK * (1 - s.sand * 0.7)) {
        kind = rand(id, 15) < 0.25 + forest * 1.5 ? 'azalea' : 'lespedeza';
        bush = true;
      }
      if (!kind) continue;
      const near = rr < NEAR_R && !bush; // 덤불은 가까워도 가벼운 덩어리로 그려요
      const grow = near ? 1 : 1 + rr / 2200; // 먼 나무는 크게
      const y = groundY + (s.h - siteH) - curvatureDrop(rr) - (near ? 0.1 : 0.4);
      const size = (bush ? 0.3 + 0.18 * rand(id, 6) : 0.8 + 0.4 * rand(id, 6)) * grow;
      // 숲 덩어리는 옆 덩어리와 맞닿게 넓혀요(멀면 덩어리 하나가 여러 그루 몫이에요).
      const clump = inForest && !near ? Math.max(3.1 * size, 0.62 * step * (0.9 + 0.25 * rand(id, 11))) : 0;
      // 비워 둔 터(대형마트와 앞마당)에는 서지 않아요. 덩어리는 그 반지름만큼 더 떨어져야 해요.
      const pad = Math.max(3.5 * size, clump);
      if (clear.some((c) => x > c.x0 - pad && x < c.x1 + pad && z > c.z0 - pad && z < c.z1 + pad)) continue;
      if (keepOff && keepOff(x, z, bush)) continue; // 흙길 위와 길섶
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
      // 그루마다 잎 색과 잎이 달린 정도(철 따라 칠해요)
      geo.cards.setAttribute('aLeaf', new InstancedBufferAttribute(new Float32Array(mine.length * 4), 4));
      const bark = add(new InstancedMesh(geo.bark, shading.bark, mine.length), mine.length);
      const cards = add(new InstancedMesh(geo.cards, shading.card, mine.length), mine.length);
      const k = NEAR_SCALE[kind] || 1.15;
      mine.forEach((t, i) => {
        q.setFromAxisAngle(up, t.turn);
        m.compose(p.set(t.x, t.y, t.z), q, sc.setScalar(t.size * k));
        bark.setMatrixAt(i, m);
        cards.setMatrixAt(i, m);
      });
      groups.push({ kind, mine, bark, cards, leaf: geo.cards.getAttribute('aLeaf') });
    });
  }

  // ── 먼 나무: 덩어리. 줄기는 따로 선 나무에만 그려요(빼곡한 숲은 우듬지에 가려 줄기가 안 보여요).
  const far = atlas ? items.filter((t) => !t.near) : items;
  const CLUMP = 7; // 이보다 넓은 숲 덩어리는 납작한 우듬지 덩어리로 그려요
  const solo = far.filter((t) => t.clump < CLUMP);
  const allPines = far.filter((t) => t.kind === 'pine'), farLeafy = far.filter((t) => t.kind !== 'pine');
  const PINE_NEAR = 2000;
  const farPines = allPines.filter((t) => Math.hypot(t.x, t.z) < PINE_NEAR), farPinesLo = allPines.filter((t) => Math.hypot(t.x, t.z) >= PINE_NEAR);
  // 덩어리 모양: 900 m 안은 조금 더 둥글게(면 80개), 그 밖과 덤불은 단순하게(면 20개)
  const round = (t) => !t.bush && Math.hypot(t.x, t.z) < 900;
  const nearLeafy = farLeafy.filter(round), farthest = farLeafy.filter((t) => !round(t));
  const trunks = add(new InstancedMesh(white(new CylinderGeometry(0.16, 0.24, 1, 5).translate(0, 0.5, 0)), shading.bark, Math.max(1, solo.length)), solo.length);
  const crowns = add(new InstancedMesh(crownGeometry(1), shading.bark, Math.max(1, nearLeafy.length)), nearLeafy.length);
  const crownsLo = add(new InstancedMesh(crownGeometry(0), shading.bark, Math.max(1, farthest.length)), farthest.length);
  const pineTops = add(new InstancedMesh(pineGeometry(false), shading.bark, Math.max(1, farPines.length)), farPines.length);
  const pineTopsLo = add(new InstancedMesh(pineGeometry(true), shading.bark, Math.max(1, farPinesLo.length)), farPinesLo.length);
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
  const placePine = (mesh) => (t, i) => {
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
    mesh.setMatrixAt(i, m);
  };
  farPines.forEach(placePine(pineTops));
  farPinesLo.forEach(placePine(pineTopsLo));

  const c = new Color();
  const trunkColor = new Color('#4a3f36');
  const twigColor = new Color().setRGB(0.36, 0.31, 0.27);
  // 잎이 진 활엽수 갓을 멀리서 본 색(잔가지 덩어리)
  const bareFar = new Color('#6f6457');
  const leafCache = new Map();
  function paint(pal, doy) {
    leafCache.clear();
    const leafOf = (kind) => {
      if (!leafCache.has(kind)) leafCache.set(kind, speciesLeaf(kind, doy, pal));
      return leafCache.get(kind);
    };
    // 가까운 나무: 그루마다 조금씩 다른 밝기, 갈래와 철에 맞는 잎 색과 잎의 양
    for (const g of groups) {
      g.mine.forEach((t, i) => {
        const k = 0.82 + 0.36 * t.tone;
        g.bark.setColorAt(i, c.setScalar(k));
        g.cards.setColorAt(i, c.setScalar(k));
        // 같은 갈래라도 그루마다 물드는 때가 조금씩 달라요.
        const L2 = speciesLeaf(g.kind, doy + (t.pick - 0.5) * 8, pal);
        g.leaf.setXYZW(i, L2.color.r, L2.color.g, L2.color.b, L2.amount);
      });
      g.leaf.needsUpdate = true;
      g.bark.instanceColor.needsUpdate = true;
      g.cards.instanceColor.needsUpdate = true;
    }
    shading.card.uniforms.uTwigColor.value.copy(twigColor);
    // 먼 나무 덩어리
    solo.forEach((t, i) => trunks.setColorAt(i, c.copy(trunkColor).multiplyScalar(0.8 + 0.4 * t.tone)));
    const tint = (mesh) => (t, i) => {
      const L = leafOf(t.kind);
      if (t.kind === 'willow') c.copy(L.color).lerp(pal.decid, 0.4);
      else c.copy(bareFar).lerp(L.color, Math.min(1, L.amount * 1.15));
      // 숲 덩어리는 밝기 차이를 크게 해서 우듬지가 하나하나 보여요.
      mesh.setColorAt(i, c.multiplyScalar(t.clump >= CLUMP ? 0.62 + 0.55 * t.tone : 0.8 + 0.4 * t.tone));
    };
    nearLeafy.forEach(tint(crowns));
    farthest.forEach(tint(crownsLo));
    const pineTint = (mesh) => (t, i) => mesh.setColorAt(i, c.copy(pal.pine).multiplyScalar(t.clump >= CLUMP ? 0.7 + 0.5 * t.tone : 0.85 + 0.3 * t.tone));
    farPines.forEach(pineTint(pineTops));
    farPinesLo.forEach(pineTint(pineTopsLo));
    for (const mesh of [trunks, crowns, crownsLo, pineTops, pineTopsLo]) if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }

  return { object3d, paint, count: items.length, near: nearItems.length };
}
