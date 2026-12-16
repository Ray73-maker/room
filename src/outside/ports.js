// 항구(나무 잔교)의 자리를 정해요(2026-12-16, 사용자: 「각 항구마다 배를 하나씩 배치하세요」).
// 멀리 있는 땅은 화면에 성기게 그려져서 지형 모형의 물가와 그려진 물가가 달라요. 잔교와 배는 눈에 보이는
// 그려진 땅에 맞아야 하므로, 목표 자리에서 가장 가까운 「그려진 물가」를 찾아 그 물가에 곧게(물 쪽으로) 놓아요.
// 여기에는 계산만 있어요(그리는 것은 src/outside/ferry.js).

/**
 * 목표 자리에서 가까운 물가 후보들을 가까운 순서로 돌려줘요.
 * @param {(x:number,z:number)=>boolean} wet 그려진 땅에서 물인지
 * @param {number} px @param {number} pz 목표 자리
 * @param {{ max?: number, toward?: number[]|null }} [o] toward: 이 방향(단위 벡터) 쪽 물가만 봐요
 * @returns {{ x:number, z:number, s:number, startWet:boolean }[]}
 */
export function shoreCandidates(wet, px, pz, { max = 700, toward = null } = {}) {
  const startWet = wet(px, pz);
  const out = [];
  for (let k = 0; k < 96; k++) {
    const a = (k / 96) * Math.PI * 2, ux = Math.sin(a), uz = -Math.cos(a);
    if (toward && ux * toward[0] + uz * toward[1] < 0.6) continue;
    for (let s = 1; s < max; s += 1) {
      if (wet(px + ux * s, pz + uz * s) === startWet) continue;
      // 물가를 10 cm까지 좁혀요
      let lo = s - 1, hi = s;
      for (let i = 0; i < 5; i++) {
        const mid = (lo + hi) / 2;
        if (wet(px + ux * mid, pz + uz * mid) === startWet) lo = mid;
        else hi = mid;
      }
      out.push({ x: px + ux * hi, z: pz + uz * hi, s: hi, startWet, ux, uz });
      break;
    }
  }
  return out.sort((p, q) => p.s - q.s);
}

/**
 * 물가 점에서 물 쪽을 보는 방향(단위 벡터). 물가 양옆 w m의 물가 점을 이어 그 선에 곧은 방향을 써요.
 * @returns {number[]|null} [nx, nz]
 */
export function bankNormal(wet, x, z, gx, gz, w = 12) {
  const pts = [];
  for (const t of [-w, w]) {
    const qx = x - gz * t, qz = z + gx * t;
    let s = -40;
    while (s < 40 && !wet(qx + gx * s, qz + gz * s)) s += 0.5;
    if (s <= -40 || s >= 40) return null; // 옆이 온통 물이거나 온통 뭍이면 물가 선을 알 수 없어요
    pts.push([qx + gx * s, qz + gz * s]);
  }
  const tx = pts[1][0] - pts[0][0], tz = pts[1][1] - pts[0][1], n = Math.hypot(tx, tz);
  if (n < 1e-6) return null;
  let nx = tz / n, nz = -tx / n;
  if (nx * gx + nz * gz < 0) { nx = -nx; nz = -nz; }
  return [nx, nz];
}

/**
 * 잔교 하나의 자리를 정해요.
 * @param {object} o
 * @param {(x:number,z:number)=>boolean} o.wet 그려진 땅에서 물인지
 * @param {(x:number,z:number)=>boolean} o.navigable 배가 뜰 수 있는 물인지
 * @param {number[]} o.target 목표 자리 [x, z]
 * @param {object} o.P 잔교 치수(OUTSIDE.ports.pier)
 * @param {object} o.B 배 치수(OUTSIDE.ferry.boat)
 * @param {number[]|null} [o.toward]
 * @param {number[]|null} [o.normal] 물 쪽 방향을 정해 줄 때(건물 정면과 나란하게)
 * @returns {object|null}
 */
export function placePier({ wet, navigable, target, P, B, toward = null, normal = null, max = 700 }) {
  for (const c of shoreCandidates(wet, target[0], target[1], { max, toward })) {
    // 뭍에서 물 쪽으로 향하는 어림 방향
    const gx = c.startWet ? -c.ux : c.ux, gz = c.startWet ? -c.uz : c.uz;
    const n = normal ?? bankNormal(wet, c.x, c.z, gx, gz);
    if (!n) continue;
    if (toward && n[0] * toward[0] + n[1] * toward[1] < 0.5) continue; // 잔교가 바라는 쪽(맞은편)을 보게
    const spec = pierAt({ wet, navigable, shore: [c.x, c.z], n, P, B });
    if (spec) return spec;
  }
  return null;
}

/**
 * 물가 점과 물 쪽 방향이 정해졌을 때의 잔교: 뿌리는 뭍에, 끝은 배가 뜨는 물까지 닿게 길이를 맞춰요.
 * @returns {object|null} 배를 댈 물이 가까이 없으면 null
 */
export function pierAt({ wet, navigable, shore, n, P, B }) {
  const [nx, nz] = n;
  const tx = nz, tz = -nx; // 물을 보고 왼쪽(잔교의 +v 쪽)
  const rootX = shore[0] - nx * P.landward, rootZ = shore[1] - nz * P.landward;
  if (wet(rootX, rootZ)) return null;
  const side = P.boatSide >= 0 ? 1 : -1;
  const off = side * (P.width / 2 + 0.12 + B.beam / 2); // 깔판 끝에서 손이 닿게 바짝 대요
  const half = B.length / 2 - 0.15, hb = B.beam / 2;
  // 배를 대는 자리(잔교 길이 방향으로 u, 옆으로 off)의 몸통 둘레가 모두 뜨는 물이어야 해요.
  const floats = (u) => {
    for (const [a, b] of [[0, 0], [half, 0], [-half, 0], [0, hb], [0, -hb], [half * 0.6, hb * 0.8], [half * 0.6, -hb * 0.8], [-half * 0.6, hb * 0.8], [-half * 0.6, -hb * 0.8]]) {
      const uu = u + a, vv = off + b;
      if (!navigable(rootX + nx * uu + tx * vv, rootZ + nz * uu + tz * vv)) return false;
    }
    return true;
  };
  for (let len = P.length; len <= P.maxLength + 1e-6; len += 1) {
    const berthU = len - B.length / 2 - 0.5; // 배 가운데(뿌리에서 잰 거리). 이물은 잔교 끝보다 조금 안쪽이에요.
    if (!floats(berthU)) continue;
    // 잔교 끝 앞에도 물이 있어야 떠날 수 있어요.
    if (!navigable(rootX + nx * (len + 3) + tx * off, rootZ + nz * (len + 3) + tz * off)) continue;
    return {
      rootX, rootZ, nx, nz, tx, tz, length: len, width: P.width, side,
      shore: [shore[0], shore[1]],
      berth: { x: rootX + nx * berthU + tx * off, z: rootZ + nz * berthU + tz * off, heading: Math.atan2(-nx, -nz) }, // 이물이 물 쪽을 봐요
    };
  }
  return null;
}

/** 잔교 깔판 위인지(여유 pad m) */
export function onPier(p, x, z, pad = 0) {
  const dx = x - p.rootX, dz = z - p.rootZ;
  const u = dx * p.nx + dz * p.nz, v = dx * p.tx + dz * p.tz;
  return u >= -pad && u <= p.length + pad && Math.abs(v) <= p.width / 2 + pad;
}

/**
 * 거주지에서 직선으로 dist m 떨어진 북쪽 기슭의 물가(하류, 서쪽)를 찾아요: 반지름 dist의 원을 서쪽에서 남쪽으로 돌며
 * 처음 물을 만나는 곳이에요.
 * @returns {{ x:number, z:number }|null}
 */
export function shoreAtDistance(wet, dist) {
  let prev = null;
  for (let a = 0; a <= Math.PI / 2 + 1e-9; a += 0.002) {
    const x = -Math.cos(a) * dist, z = Math.sin(a) * dist; // 서쪽(a=0)에서 남쪽(a=90°)으로
    const w = wet(x, z);
    if (prev && !prev.w && w) {
      let lo = prev.a, hi = a;
      for (let i = 0; i < 10; i++) {
        const mid = (lo + hi) / 2;
        if (wet(-Math.cos(mid) * dist, Math.sin(mid) * dist)) hi = mid;
        else lo = mid;
      }
      return { x: -Math.cos(hi) * dist, z: Math.sin(hi) * dist };
    }
    prev = { a, w };
  }
  return null;
}

/**
 * 이니티움의 터와 항구들의 자리를 한꺼번에 정해요.
 * @param {object} O OUTSIDE
 * @param {object} o
 * @param {(x:number,z:number)=>boolean} o.wet 그려진 땅에서 물인지
 * @param {(x:number,z:number)=>boolean} o.floats 배가 뜰 수 있는 물인지
 * @param {(x:number,z:number)=>boolean} o.dryAt 지형 모형에서 뭍인지
 * @param {(lat:number,lon:number)=>number[]} o.local 위도·경도 → 장면 좌표 [x, z]
 * @returns {{ martAt: object|null, sites: object[], missing: string[] }}
 */
export function planPorts(O, { wet, floats, dryAt, local }) {
  const P = O.ports?.pier, B = O.ferry?.boat, M = O.mart;
  let martAt = null;
  if (M?.fromHome) {
    const shore = shoreAtDistance(wet, M.fromHome);
    // 물가 선의 방향은 건물 너비만큼 넓게 재요(건물 정면이 물가와 나란하게)
    const n = shore && (bankNormal(wet, shore.x, shore.z, 0.71, 0.71, M.width / 2) ?? bankNormal(wet, shore.x, shore.z, 0.71, 0.71));
    // 매장 가운데는 물가에서 inland m 안쪽, 정면(nx, nz)은 물 쪽이에요.
    if (n) martAt = { cx: shore.x - n[0] * M.inland, cz: shore.z - n[1] * M.inland, nx: n[0], nz: n[1], shore: [shore.x, shore.z] };
  }
  const sites = [], missing = [];
  for (const spec of P && B ? O.ports.list : []) {
    let site = null;
    if (spec.at === 'mart') {
      // 정면 가운데 앞, 건물 정면과 나란한 방향으로
      if (martAt) site = pierAt({ wet, navigable: floats, shore: martAt.shore, n: [martAt.nx, martAt.nz], P, B });
    } else if (spec.island) {
      const isl = O.islands.find((i) => i[0] === spec.island);
      if (isl) site = placePier({ wet, navigable: floats, target: local(isl[1], isl[2]), P, B, toward: spec.toward });
    } else if (spec.across) {
      // 그 항구의 잔교 끝에서 물을 건너 처음 닿는 뭍의 물가
      const from = sites.find((q) => q.id === spec.across);
      if (from) {
        const ex = from.rootX + from.nx * from.length, ez = from.rootZ + from.nz * from.length;
        let q = 20;
        while (q < 2500 && (wet(ex + from.nx * q, ez + from.nz * q) || !dryAt(ex + from.nx * q, ez + from.nz * q))) q += 2;
        if (q < 2500) site = placePier({ wet, navigable: floats, target: [ex + from.nx * (q + 6), ez + from.nz * (q + 6)], P, B, toward: spec.toward });
      }
    } else if (spec.latlon) {
      site = placePier({ wet, navigable: floats, target: local(spec.latlon[0], spec.latlon[1]), P, B });
    }
    if (site) sites.push({ ...site, id: spec.id, name: spec.name });
    else missing.push(spec.id);
  }
  return { martAt, sites, missing };
}
