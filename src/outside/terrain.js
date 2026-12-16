// 창밖 땅의 모양이에요. 순수 계산만 해요(three를 쓰지 않아요). 시험에서도 불러 써요.
// 좌표는 방과 같아요: +X 동쪽, +Z 남쪽, 미터. 높이 h는 해발(m)이에요.

const M_PER_DEG_LAT = 110950;

/** 위도·경도를 방 위치(site)를 가운데로 하는 미터 좌표로 바꿔요. */
export function toLocal(site, lat, lon) {
  const mPerDegLon = 111320 * Math.cos((site.lat * Math.PI) / 180);
  return { x: (lon - site.lon) * mPerDegLon, z: -(lat - site.lat) * M_PER_DEG_LAT };
}

// ── 잔물결 무늬(값 잡음). 같은 자리에서는 늘 같은 값이에요.
function hash(ix, iz) {
  let n = (ix * 374761393 + iz * 668265263) | 0;
  n = Math.imul(n ^ (n >>> 13), 1274126177);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
}
function noise(x, z) {
  const ix = Math.floor(x), iz = Math.floor(z);
  const fx = x - ix, fz = z - iz;
  const u = fx * fx * (3 - 2 * fx), v = fz * fz * (3 - 2 * fz);
  const a = hash(ix, iz), b = hash(ix + 1, iz), c = hash(ix, iz + 1), d = hash(ix + 1, iz + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
/** 여러 크기의 잔물결을 겹친 값(0~1 언저리) */
export function fbm(x, z, octaves = 4) {
  let sum = 0, amp = 0.5, f = 1;
  for (let i = 0; i < octaves; i++) {
    sum += amp * noise(x * f, z * f);
    f *= 2.03;
    amp *= 0.5;
  }
  return sum / (1 - Math.pow(0.5, octaves));
}
/** 능선처럼 뾰족한 무늬(0~1) */
function ridged(x, z) {
  let sum = 0, amp = 0.5, f = 1;
  for (let i = 0; i < 4; i++) {
    const n = 1 - Math.abs(noise(x * f, z * f) * 2 - 1);
    sum += amp * n * n;
    f *= 2.1;
    amp *= 0.5;
  }
  return sum / 0.9375;
}

const smooth = (e0, e1, x) => {
  const t = Math.min(1, Math.max(0, (x - e0) / (e1 - e0)));
  return t * t * (3 - 2 * t);
};

/**
 * 지형 모형을 만들어요. sample(x, z)가 그 자리의 해발 높이와 물·모래 정도를 알려 줘요.
 * O는 layout.js의 OUTSIDE, site는 sun.js의 SITE예요.
 */
export function createTerrainModel(O, site) {
  const granite = new Set(O.graniteMountains || []);
  const mountains = O.mountains.map(([name, lat, lon, h, r, island]) => ({ name, ...toLocal(site, lat, lon), h, r, island: !!island, granite: granite.has(name) }));
  const islands = O.islands.map(([name, lat, lon, a, b, deg, h]) => {
    const p = toLocal(site, lat, lon);
    const t = (deg * Math.PI) / 180;
    // 물가 선(OUTSIDE.islandOutlines)이 있는 섬은 타원 대신 그 선으로 모양을 정해요.
    const outline = O.islandOutlines?.[name]?.map(([la, lo]) => toLocal(site, la, lo));
    let box = null;
    if (outline) {
      box = { x0: Infinity, z0: Infinity, x1: -Infinity, z1: -Infinity };
      for (const q of outline) { box.x0 = Math.min(box.x0, q.x); box.x1 = Math.max(box.x1, q.x); box.z0 = Math.min(box.z0, q.z); box.z1 = Math.max(box.z1, q.z); }
    }
    return { name, x: p.x, z: p.z, a, b, c: Math.cos(t), s: Math.sin(t), h, outline, box };
  });
  /** 물가 선 안쪽으로 잰 거리(밖이면 음수)와 바깥쪽 방향 */
  function outlineDist(i, x, z) {
    const o = i.outline;
    let best = Infinity, nx = 0, nz = 0, inside = false;
    for (let k = 0, j = o.length - 1; k < o.length; j = k++) {
      const a = o[j], b = o[k];
      if ((a.z > z) !== (b.z > z) && x < ((b.x - a.x) * (z - a.z)) / (b.z - a.z) + a.x) inside = !inside;
      const ex = b.x - a.x, ez = b.z - a.z;
      const t = Math.max(0, Math.min(1, ((x - a.x) * ex + (z - a.z) * ez) / (ex * ex + ez * ez)));
      const px = x - (a.x + ex * t), pz = z - (a.z + ez * t);
      const d = Math.hypot(px, pz);
      if (d < best) { best = d; nx = px / (d || 1); nz = pz / (d || 1); }
    }
    return inside ? { d: best, nx: -nx, nz: -nz } : { d: -best, nx, nz };
  }
  // 물길을 마디(선분)로 나눠 두고, 하구에서 잰 거리로 물높이를 정해요.
  const segs = [];
  for (const river of O.rivers) {
    let along = 0;
    const pts = river.points.map(([lat, lon, w]) => ({ ...toLocal(site, lat, lon), w }));
    for (let i = 0; i < pts.length - 1; i++) {
      const p = pts[i], q = pts[i + 1];
      const dx = q.x - p.x, dz = q.z - p.z;
      const len = Math.hypot(dx, dz);
      const reach = Math.max(p.w, q.w) / 2 + 1500;
      segs.push({
        han: !!river.han, slope: (river.slope || 0) / 1000, along,
        x0: p.x, z0: p.z, dx, dz, len, w0: p.w, w1: q.w,
        minX: Math.min(p.x, q.x) - reach, maxX: Math.max(p.x, q.x) + reach,
        minZ: Math.min(p.z, q.z) - reach, maxZ: Math.max(p.z, q.z) + reach,
      });
      along += len;
    }
  }

  const hanLevel = (x) => O.waterLevel + Math.max(0, x) * O.waterRisePerKmEast / 1000;

  /**
   * 가장 가까운 물가까지의 거리(물 안이면 음수)와 그 물의 높이, 그리고 물이 흘러가는 방향(하구 쪽, 길이 1).
   * 물길이 꺾이는 곳에서 방향이 툭 바뀌지 않게, 둘째로 가까운 마디의 방향을 조금 섞어요.
   */
  function nearestWater(x, z) {
    let best = Infinity, level = O.waterLevel, han = false, b = null, second = Infinity, s2 = null;
    for (const s of segs) {
      if (x < s.minX || x > s.maxX || z < s.minZ || z > s.maxZ) continue;
      let t = ((x - s.x0) * s.dx + (z - s.z0) * s.dz) / (s.len * s.len);
      t = t < 0 ? 0 : t > 1 ? 1 : t;
      const px = s.x0 + s.dx * t, pz = s.z0 + s.dz * t;
      const d = Math.hypot(x - px, z - pz) - (s.w0 + (s.w1 - s.w0) * t) / 2;
      if (d < best) {
        second = best; s2 = b;
        best = d; b = s; han = s.han;
        level = s.han ? hanLevel(px) : O.waterLevel + s.slope * (s.along + s.len * t);
      } else if (d < second) {
        second = d; s2 = s;
      }
    }
    // 물길 점은 하구에서 위쪽으로 적혀 있어서, 흘러가는 쪽은 마디 방향의 반대예요.
    let fx = 0, fz = 0;
    if (b) {
      fx = -b.dx / b.len; fz = -b.dz / b.len;
      if (s2) {
        const k = Math.max(0, 1 - (second - best) / 200) * 0.5;
        fx += (-s2.dx / s2.len) * k; fz += (-s2.dz / s2.len) * k;
        const n = Math.hypot(fx, fz) || 1;
        fx /= n; fz /= n;
      }
    }
    return { d: best, level, han, fx, fz };
  }

  /** 섬 안쪽 정도(1이면 섬 한가운데 쪽, 0이면 섬 밖) */
  function islandAt(x, z) {
    let best = null, bestK = 0;
    for (const i of islands) {
      const dx = x - i.x, dz = z - i.z;
      let e, nx, nz, k;
      if (i.outline) {
        const m = 1000; // 물가 선에서 이만큼 밖은 섬과 상관없어요
        if (x < i.box.x0 - m || x > i.box.x1 + m || z < i.box.z0 - m || z > i.box.z1 + m) continue;
        const o = outlineDist(i, x, z);
        // 안쪽 거리를 타원의 e(가운데 0, 물가 1)처럼 바꿔요. 물가 선은 잔무늬로 ±25 m쯤 들쭉날쭉해요.
        e = 1 - o.d / i.b;
        nx = o.nx; nz = o.nz;
        k = smooth(1.06, 0.93, e + (fbm(x / 220, z / 220, 2) - 0.5) * 0.08);
      } else {
        const u = (dx * i.c + dz * i.s) / i.a, v = (-dx * i.s + dz * i.c) / i.b;
        e = Math.hypot(u, v);
        nx = (u * i.c) / i.a - (v * i.s) / i.b; nz = (u * i.s) / i.a + (v * i.c) / i.b; // 섬 바깥쪽
        const nl = Math.hypot(nx, nz) || 1;
        nx /= nl; nz /= nl;
        k = smooth(1.08, 0.86, e + (fbm(x / 220, z / 220, 2) - 0.5) * 0.18);
      }
      if (k > bestK) { bestK = k; best = { i, e, nx, nz }; }
    }
    return best ? { k: bestK, h: best.i.h, e: best.e, i: best.i, nx: best.nx, nz: best.nz } : null;
  }

  function mountainSum(x, z, onIsland) {
    let sum = 0, top = 0, rock = 0;
    for (const m of mountains) {
      if (m.island !== onIsland) continue;
      const dx = x - m.x, dz = z - m.z;
      const d2 = dx * dx + dz * dz;
      if (d2 > 9 * m.r * m.r) continue;
      const t = Math.sqrt(d2) / m.r;
      // 둥근 밑동 위에 능선 무늬를 얹어요. 높은 산일수록 바위가 드러나요.
      const base = Math.exp(-2.2 * t * t);
      const r0 = m.h > 250 ? 0.72 + 0.36 * ridged(x / 900 + m.r, z / 900) : 0.9 + 0.15 * fbm(x / 300, z / 300, 2);
      const rough = 1 + (r0 - 1) * smooth(0, 0.3, t); // 꼭대기는 실제 높이에 맞추고, 비탈에 능선 무늬를 내요
      const add = (m.h - O.waterLevel - 6) * base * rough;
      sum += add;
      if (add > top) top = add;
      // 화강암 산은 능선과 꼭대기 언저리에 흰 바위가 넓게 드러나요.
      if (m.granite) rock = Math.max(rock, smooth(0.4, 0.8, add / m.h) * smooth(0.42, 0.7, ridged(x / 180, z / 180) * 0.7 + fbm(x / 90, z / 90, 2) * 0.45));
      else if (m.h > 300) rock = Math.max(rock, smooth(0.45, 0.85, add / m.h) * smooth(0.25, 0.6, ridged(x / 250, z / 250)));
    }
    // 산끼리 겹치는 곳이 지나치게 솟지 않게, 가장 높은 것에 나머지를 조금만 더해요.
    return { h: top + 0.15 * (sum - top), rock };
  }

  /**
   * 한 자리의 땅. h: 해발 높이(물 밑은 바닥), surface: 물낯까지 편 높이, depth: 물낯에서 잰 땅 높이(물 밑이면 음수), water: 물이면 1,
   * sand: 물가 들판(갈대·마른 풀밭) 정도, beach: 물가 맨 모래톱 정도, rock: 바위 정도,
   * shore: 물가에서 떨어진 거리(m), level: 가까운 물의 높이.
   */
  function sample(x, z) {
    const w = nearestWater(x, z);
    const shore = w.d;
    // 강에서 멀수록 낮은 언덕이 솟아요. 강 둘레는 넓고 평평한 들판이에요.
    const hillK = smooth(250, 2600, shore);
    const land0 = w.level + 4 + 3 * fbm(x / 600, z / 600, 3) + O.hillAmplitude * hillK * (fbm(x / 2400 + 7, z / 2400, 4) - 0.25);
    const mt = mountainSum(x, z, false);
    let h = Math.max(land0, w.level + 3) + mt.h;
    // 물가: 물 안은 바닥까지 파고, 둑은 완만하게 올라가요(산이 강가에 닿은 곳은 벼랑이 돼요).
    const bank = w.level + 0.8 + Math.max(0, shore) * 0.07 + Math.max(0, shore - 90) * 0.6;
    if (shore < 0) h = w.level - 2.5 + 2.5 * smooth(-25, 0, shore);
    else h = Math.min(h, bank);
    let water = shore < 0 ? 1 : 0;
    // 물가 들판(갈대·마른 풀밭)과 그 앞의 맨 모래톱. 모래톱은 물가에서 10~28 m 폭이고, 자리마다 폭이 달라요.
    // (처음에는 22~67 m였는데, 겨울에 건물 둘레가 온통 모래밭처럼 보여서 2026-12-16에 좁혔어요. 그 뒤는 마른 풀밭이에요.)
    let sand = smooth(160, 20, shore) * (1 - hillK);
    const beachW = 10 + 18 * fbm(x / 700 + 3, z / 700 - 9, 2);
    let beach = smooth(beachW, 4, shore) * (1 - hillK);
    let rock = mt.rock;

    const isl = islandAt(x, z);
    if (isl && isl.k > 0) {
      const top = w.level + 0.6 + isl.h * (0.55 + 0.45 * (1 - Math.min(1, isl.e * isl.e))) + 1.2 * fbm(x / 120, z / 120, 2);
      const hill = mountainSum(x, z, true);
      const ih = w.level - 2.5 + (top - w.level + 2.5) * isl.k + hill.h * isl.k;
      if (ih > h) {
        h = ih;
        water = ih < w.level + 0.05 ? 1 : 0;
        // 섬 가장자리는 모래, 안쪽은 풀밭이에요.
        sand = Math.max(smooth(0.72, 0.98, isl.e), 0.12) * (1 - smooth(8, 25, hill.h));
        beach = smooth(0.84, 1.0, isl.e) * (1 - smooth(8, 25, hill.h));
        rock = Math.max(rock, smooth(10, 30, hill.h) * 0.5);
      }
    }
    // 물살: 물길을 따라 하구 쪽으로 흘러요. 모래섬 둘레에서는 섬 가장자리를 따라 돌아 흐르고, 얕은 물가에서는 느려져요.
    let fx = w.fx, fz = w.fz;
    if (isl && isl.e < 1.6) {
      const { nx, nz } = isl;
      const k = smooth(1.6, 1.0, isl.e);
      const dot = fx * nx + fz * nz;
      fx -= nx * dot * k; fz -= nz * dot * k;
      const fl = Math.hypot(fx, fz) || 1;
      fx /= fl; fz /= fl;
    }
    const speed = water ? (w.han ? O.flowSpeed.han : O.flowSpeed.stream) * smooth(0.2, 2.2, w.level - h) : 0;
    // 물에 잠긴 정도(물가에서 부드럽게 이어져요)와 물이면 물낯 높이로 편 겉면 높이
    return { h, surface: Math.max(h, w.level), depth: h - w.level, water, sand, beach, rock, shore, level: w.level, flowX: fx * speed, flowZ: fz * speed };
  }

  return { sample, mountains, islands, segs };
}

/**
 * 가운데가 촘촘하고 바깥이 성긴 둥근 격자의 점 자리(x, z)를 만들어요.
 * 0번 점은 한가운데, 그 뒤로 ring마다 segments개씩이에요.
 */
export function polarGrid(rings, segments, r0, radius) {
  const k = Math.log(radius / r0) / (rings - 1);
  const xs = new Float32Array(1 + rings * segments);
  const zs = new Float32Array(xs.length);
  let n = 1;
  for (let i = 0; i < rings; i++) {
    const r = r0 * Math.exp(k * i);
    // 칸마다 반 칸씩 엇갈리게 놓아 삼각형이 고르게 나와요.
    const off = (i % 2) * 0.5;
    for (let j = 0; j < segments; j++) {
      const a = ((j + off) / segments) * Math.PI * 2;
      xs[n] = Math.cos(a) * r;
      zs[n] = Math.sin(a) * r;
      n++;
    }
  }
  const index = [];
  for (let j = 0; j < segments; j++) index.push(0, 1 + ((j + 1) % segments), 1 + j);
  for (let i = 0; i < rings - 1; i++) {
    const a = 1 + i * segments, b = a + segments;
    for (let j = 0; j < segments; j++) {
      const j1 = (j + 1) % segments;
      index.push(a + j, a + j1, b + j);
      index.push(a + j1, b + j1, b + j);
    }
  }
  return { xs, zs, index };
}

/** 지구가 둥글어서 멀리 있는 것이 내려가 보이는 양(m). 빛이 휘는 것(0.87)도 넣었어요. */
export function curvatureDrop(d) {
  return (d * d * 0.87) / (2 * 6371000);
}

/**
 * 창 앞 물가 맞추기: (x, z)에서 (dx, dz) 쪽으로 가다 처음 물을 만나는 곳이 gap(m) 앞에 오도록 땅을 옮길 양.
 * 물을 찾지 못하면 옮기지 않아요.
 */
export function shoreShift(model, x, z, dx, dz, gap, maxDist = 6000) {
  const wet = (d) => model.sample(x + dx * d, z + dz * d).water > 0.5;
  let d = 0;
  while (d < maxDist && !wet(d)) d += 4;
  if (d >= maxDist) return { x: 0, z: 0 };
  let lo = Math.max(0, d - 4);
  while (d - lo > 0.1) {
    const m = (lo + d) / 2;
    if (wet(m)) d = m; else lo = m;
  }
  return { x: dx * (d - gap), z: dz * (d - gap) };
}

/** 땅을 shift만큼 옮겨 본 모형(방은 그대로 있고 둘레 땅이 움직여요) */
export function shiftedModel(model, shift) {
  if (!shift.x && !shift.z) return model;
  return { ...model, shift, sample: (x, z) => model.sample(x + shift.x, z + shift.z) };
}
