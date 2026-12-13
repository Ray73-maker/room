// 재질의 겉면 무늬를 코드로 그려요. 내려받는 그림은 없어요.
// 무늬는 실제 크기(미터) 기준이에요. 상자의 무늬 좌표를 실제 좌표로 매겨 두었기 때문에(src/world/util.js),
// 벽이 크든 작든 무늬의 굵기가 같아요.
import { CanvasTexture, NoColorSpace, RepeatWrapping } from 'three';
import { woodFloorMaps } from './wood.js';

function random(seed) {
  let s = seed >>> 0 || 1;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}

/** 가장자리가 이어지는 잡음. period는 한 변에 들어가는 덩어리 수예요. */
function tileNoise(size, period, seed) {
  const rnd = random(seed);
  const grid = new Float32Array(period * period);
  for (let i = 0; i < grid.length; i++) grid[i] = rnd();
  const out = new Float32Array(size * size);
  const s = (t) => t * t * (3 - 2 * t);
  for (let y = 0; y < size; y++) {
    const gy = (y / size) * period, y0 = Math.floor(gy), fy = s(gy - y0), y1 = (y0 + 1) % period;
    for (let x = 0; x < size; x++) {
      const gx = (x / size) * period, x0 = Math.floor(gx), fx = s(gx - x0), x1 = (x0 + 1) % period;
      const a = grid[y0 * period + x0], b = grid[y0 * period + x1], c = grid[y1 * period + x0], d = grid[y1 * period + x1];
      out[y * size + x] = a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy;
    }
  }
  return out;
}

function fbm(size, period, octaves, seed) {
  const out = new Float32Array(size * size);
  let amp = 0.5, total = 0;
  for (let o = 0; o < octaves; o++) {
    const n = tileNoise(size, period << o, seed + o * 17);
    for (let i = 0; i < out.length; i++) out[i] += n[i] * amp;
    total += amp;
    amp *= 0.5;
  }
  for (let i = 0; i < out.length; i++) out[i] /= total;
  return out;
}

function grayTexture(size, valueAt, metres) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d');
  const img = g.createImageData(size, size);
  for (let i = 0; i < size * size; i++) {
    const v = Math.max(0, Math.min(255, Math.round(valueAt(i) * 255)));
    img.data[i * 4] = img.data[i * 4 + 1] = img.data[i * 4 + 2] = v;
    img.data[i * 4 + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  const t = new CanvasTexture(c);
  t.wrapS = t.wrapT = RepeatWrapping;
  t.colorSpace = NoColorSpace;
  t.anisotropy = 4;
  t.repeat.set(1 / metres, 1 / metres); // 무늬 한 장이 metres 미터
  return t;
}

/** 재질 모음에 겉면 무늬를 입혀요. 방의 것들을 만들기 전에 한 번 불러요. */
export function decorate(materials) {
  if (typeof document === 'undefined') return;
  const set = (name, props) => {
    const m = materials.get(name);
    Object.assign(m, props);
    m.needsUpdate = true;
  };

  // 벽지: 가는 섬유결이 있는 잔무늬 (한 장 0.5 m)
  const wallN = fbm(512, 96, 2, 11), wallStreak = fbm(512, 8, 2, 12);
  const wallpaper = grayTexture(512, (i) => 0.5 + (wallN[i] - 0.5) * 0.9 + (wallStreak[i] - 0.5) * 0.25, 0.5);
  set('wall', { bumpMap: wallpaper, bumpScale: 0.5 });
  set('ceiling', { bumpMap: wallpaper, bumpScale: 0.18 }); // 등 바로 옆이라 조금만 줘도 도드라져요

  // 칠한 겉면: 가구, 문, 창틀의 아주 얕은 오돌토돌함 (한 장 0.3 m)
  const paintN = fbm(256, 40, 2, 21);
  const paint = grayTexture(256, (i) => 0.5 + (paintN[i] - 0.5) * 0.6, 0.3);
  for (const name of ['doorLeaf', 'doorFrame', 'baseboard', 'moulding']) set(name, { bumpMap: paint, bumpScale: 0.35 });
  set('furnitureWhite', { bumpMap: paint, bumpScale: 0.15 }); // 가구는 매끈한 칠이라 더 얕게 해요

  // 천: 굵은 주름 위에 촘촘한 올 (한 장 1 m, 올 간격 약 6 mm)
  const size = 1024, threads = 160;
  const fold = fbm(size, 3, 3, 31);
  const cloth = grayTexture(size, (i) => {
    const x = i % size, y = (i / size) | 0;
    const weave = Math.sin((x / size) * Math.PI * 2 * threads) * Math.sin((y / size) * Math.PI * 2 * threads);
    return 0.5 + (fold[i] - 0.5) * 0.85 + weave * 0.07;
  }, 1);
  set('bedding', { bumpMap: cloth, bumpScale: 5, roughness: 0.96 });
  set('pillow', { bumpMap: cloth, bumpScale: 4, roughness: 0.96 });
  set('mattress', { bumpMap: cloth, bumpScale: 1.5 });
  set('chairFabric', { bumpMap: cloth, bumpScale: 1.5 });

  // 바닥: 널의 색, 이음매의 골, 널마다 조금씩 다른 윤기
  const wood = woodFloorMaps();
  const floor = materials.get('floor');
  floor.color.set(0xffffff);
  set('floor', { map: wood.map, bumpMap: wood.bump, bumpScale: 1.2, roughnessMap: wood.roughness, roughness: 1 });
}
