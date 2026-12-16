// 흙길(OUTSIDE.lanes): 사용자가 지도에 그린 길을 화면에 그려진 땅 위에 띠로 얹어요(2026-12-16).
// 땅 그물눈은 멀수록 굵어서(큰 판), 길 띠도 그 판의 높이를 그대로 읽어 따라가요. 그래서 길이 땅에 묻히거나 뜨지 않아요.
// 여의도 흙길(src/outside/roads.js)은 땅 색에 칠하는 방식이고, 이 파일은 서울 어디에나 쓸 수 있는 띠 방식이에요.
import { BufferAttribute, BufferGeometry, Mesh } from 'three';

/**
 * 꺾인 선을 부드러운 곡선(캣멀-롬)으로 바꾸고 step(m)마다 다시 찍어요.
 * 돌려주는 점: { x, z, tx, tz(나아가는 쪽 단위 벡터), s(시작에서 잰 길이) }
 */
export function smoothLine(pts, step) {
  if (!pts || pts.length < 2) return [];
  const P = (i) => pts[Math.max(0, Math.min(pts.length - 1, i))];
  // 1) 곡선을 잘게 찍어요.
  const dense = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = P(i - 1), p1 = P(i), p2 = P(i + 1), p3 = P(i + 2);
    const len = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
    const n = Math.max(2, Math.ceil(len / Math.min(step * 0.5, 2)));
    for (let k = 0; k < n; k++) {
      const t = k / n, t2 = t * t, t3 = t2 * t;
      const f = (a, b, c, d) => 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (3 * b - a - 3 * c + d) * t3);
      dense.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]);
    }
  }
  dense.push([...pts[pts.length - 1]]);
  // 2) 길이를 따라 고른 간격으로 다시 찍어요.
  const acc = [0];
  for (let i = 1; i < dense.length; i++) acc.push(acc[i - 1] + Math.hypot(dense[i][0] - dense[i - 1][0], dense[i][1] - dense[i - 1][1]));
  const total = acc[acc.length - 1];
  const count = Math.max(1, Math.round(total / step));
  const out = [];
  let j = 0;
  for (let i = 0; i <= count; i++) {
    const s = (total * i) / count;
    while (j < dense.length - 2 && acc[j + 1] < s) j++;
    const seg = acc[j + 1] - acc[j] || 1;
    const t = (s - acc[j]) / seg;
    out.push({ x: dense[j][0] + (dense[j + 1][0] - dense[j][0]) * t, z: dense[j][1] + (dense[j + 1][1] - dense[j][1]) * t, s });
  }
  for (let i = 0; i < out.length; i++) {
    const a = out[Math.max(0, i - 1)], b = out[Math.min(out.length - 1, i + 1)];
    const d = Math.hypot(b.x - a.x, b.z - a.z) || 1;
    out[i].tx = (b.x - a.x) / d;
    out[i].tz = (b.z - a.z) / d;
  }
  return out;
}

/** 길 가운데 선들까지의 거리를 빨리 재는 찾기 표(칸 크기 cell m). lines: [{ pts: [{x, z}…] 또는 [[x, z]…], half }] */
export function laneIndex(lines, cell = 24) {
  const map = new Map();
  const segs = [];
  const key = (i, j) => i * 73856093 + j * 19349663;
  for (const line of lines) {
    const pts = line.pts.map((p) => (Array.isArray(p) ? p : [p.x, p.z]));
    const pad = (line.half ?? 2) + cell;
    for (let i = 0; i < pts.length - 1; i++) {
      const [x0, z0] = pts[i], [x1, z1] = pts[i + 1];
      const id = segs.length;
      segs.push([x0, z0, x1, z1, line.half ?? 2]);
      const i0 = Math.floor((Math.min(x0, x1) - pad) / cell), i1 = Math.floor((Math.max(x0, x1) + pad) / cell);
      const j0 = Math.floor((Math.min(z0, z1) - pad) / cell), j1 = Math.floor((Math.max(z0, z1) + pad) / cell);
      for (let a = i0; a <= i1; a++) {
        for (let b = j0; b <= j1; b++) {
          const k = key(a, b);
          if (!map.has(k)) map.set(k, []);
          map.get(k).push(id);
        }
      }
    }
  }
  /** (x, z)에서 가장 가까운 길섶까지의 거리(길 위면 음수). 칸 크기보다 멀면 Infinity예요. */
  function edge(x, z) {
    const list = map.get(key(Math.floor(x / cell), Math.floor(z / cell)));
    if (!list) return Infinity;
    let best = Infinity;
    for (const id of list) {
      const [x0, z0, x1, z1, half] = segs[id];
      const dx = x1 - x0, dz = z1 - z0;
      const t = Math.max(0, Math.min(1, ((x - x0) * dx + (z - z0) * dz) / (dx * dx + dz * dz || 1)));
      const d = Math.hypot(x - x0 - dx * t, z - z0 - dz * t) - half;
      if (d < best) best = d;
    }
    return best;
  }
  return { edge, count: segs.length };
}

/**
 * 길 하나의 띠 모양. read(x, z) → { y, depth }는 화면에 그려진 땅의 높이와 물낯에서 잰 높이예요.
 * 길을 따라 step마다, 가로로 lateral개 점을 땅에 붙이고, 땅이 평평한 구간은 점을 솎아 내요(tol m 안에서 곧으면).
 */
export function laneGeometry(line, read, { step = 0.5, lateral = 5, spacing = 0, lift = 0.03, tol = 0.012, margin = 0.7, fadeLen = 4 } = {}) {
  const half = line.width / 2;
  // 집 앞처럼 땅 그물눈이 촘촘한 곳은 가로 점도 촘촘해야 둑 어깨에서 띠가 땅 밑으로 묻히지 않아요(spacing m 간격).
  if (spacing > 0) lateral = Math.max(lateral, 2 * Math.ceil((half + margin) / spacing) + 1);
  const path = smoothLine(line.pts, step);
  const total = path.length ? path[path.length - 1].s : 0;
  const [fadeIn, fadeOut] = line.fade ?? [false, false];
  // 길 끝에서 흐려지는 정도(0~1)
  const fadeAt = (s) => {
    let f = 1;
    if (fadeIn) f = Math.min(f, s / fadeLen);
    if (fadeOut) f = Math.min(f, (total - s) / fadeLen);
    return Math.max(0, Math.min(1, f));
  };
  const rows = [];
  for (const p of path) {
    const row = { s: p.s, pts: [] };
    for (let j = 0; j < lateral; j++) {
      const off = ((j / (lateral - 1)) * 2 - 1) * (half + margin);
      const x = p.x - p.tz * off, z = p.z + p.tx * off;
      const r = read(x, z);
      if (!r) { row.pts = null; break; }
      row.pts.push({ x, y: r.y + lift, z, off, depth: r.depth });
    }
    if (row.pts) rows.push(row);
  }
  if (rows.length < 2) return null;
  // 솎아 내기: a와 b 사이의 줄들이 모두 a–b를 곧게 이은 것과 tol 안에서 같으면 사이 줄을 버려요.
  const keep = [0];
  let a = 0;
  const straight = (i0, i1) => {
    const A = rows[i0], B = rows[i1], span = B.s - A.s || 1;
    const fa = fadeAt(A.s), fb = fadeAt(B.s);
    for (let k = i0 + 1; k < i1; k++) {
      const t = (rows[k].s - A.s) / span;
      // 끝이 흐려지는 구간(fadeLen)은 줄을 남겨야 흐려짐이 길게 늘어지지 않아요.
      if (Math.abs(fadeAt(rows[k].s) - (fa + (fb - fa) * t)) > 0.03) return false;
      for (let j = 0; j < lateral; j++) {
        const p = rows[k].pts[j], pa = A.pts[j], pb = B.pts[j];
        if (Math.abs(p.y - (pa.y + (pb.y - pa.y) * t)) > tol) return false;
        if (Math.abs(p.depth - (pa.depth + (pb.depth - pa.depth) * t)) > 0.05 && Math.min(p.depth, pa.depth, pb.depth) < 0.6) return false;
        if (Math.hypot(p.x - (pa.x + (pb.x - pa.x) * t), p.z - (pa.z + (pb.z - pa.z) * t)) > 0.06) return false;
      }
    }
    return true;
  };
  for (let b = 2; b < rows.length; b++) {
    if (rows[b].s - rows[a].s > 60 || !straight(a, b)) {
      keep.push(b - 1);
      a = b - 1;
    }
  }
  if (keep[keep.length - 1] !== rows.length - 1) keep.push(rows.length - 1);

  const n = keep.length;
  const pos = new Float32Array(n * lateral * 3), lane = new Float32Array(n * lateral * 4);
  keep.forEach((ri, i) => {
    const row = rows[ri];
    const f = fadeAt(row.s);
    row.pts.forEach((p, j) => {
      const o = (i * lateral + j) * 3, q = (i * lateral + j) * 4;
      pos[o] = p.x; pos[o + 1] = p.y; pos[o + 2] = p.z;
      lane[q] = p.off; lane[q + 1] = half; lane[q + 2] = p.depth; lane[q + 3] = f * f * (3 - 2 * f);
    });
  });
  const index = [];
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < lateral - 1; j++) {
      const p = i * lateral + j, q = p + lateral;
      index.push(p, p + 1, q, p + 1, q + 1, q);
    }
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(pos, 3));
  g.setAttribute('aLane', new BufferAttribute(lane, 4));
  g.setIndex(index);
  g.computeVertexNormals();
  g.computeBoundingSphere();
  return { geometry: g, path, rows: n, length: total };
}

/** 여러 띠 모양을 하나로 합쳐요(그리기 호출을 줄이려고요). */
function mergeLanes(list) {
  let nv = 0, ni = 0;
  for (const g of list) { nv += g.getAttribute('position').count; ni += g.index.count; }
  const pos = new Float32Array(nv * 3), nor = new Float32Array(nv * 3), lane = new Float32Array(nv * 4);
  const index = nv > 65535 ? new Uint32Array(ni) : new Uint16Array(ni);
  let v = 0, k = 0;
  for (const g of list) {
    pos.set(g.getAttribute('position').array, v * 3);
    nor.set(g.getAttribute('normal').array, v * 3);
    lane.set(g.getAttribute('aLane').array, v * 4);
    const src = g.index.array;
    for (let i = 0; i < src.length; i++) index[k++] = src[i] + v;
    v += g.getAttribute('position').count;
    g.dispose();
  }
  const out = new BufferGeometry();
  out.setAttribute('position', new BufferAttribute(pos, 3));
  out.setAttribute('normal', new BufferAttribute(nor, 3));
  out.setAttribute('aLane', new BufferAttribute(lane, 4));
  out.setIndex(new BufferAttribute(index, 1));
  out.computeBoundingSphere();
  return out;
}

/**
 * 흙길 띠를 만들어요. 돌려주는 것: { object3d, lines(부드럽게 한 가운데 선과 반폭), index(길까지 거리 찾기 표), info }
 * 가까운 길(가운데에서 nearRadius 안)은 0.5 m마다, 먼 길은 2 m마다 땅 높이를 읽어요.
 */
export function createLanes(ctx, { O, read, material }) {
  const cfg = O.lanes;
  if (!cfg || !cfg.lines?.length) return null;
  const parts = [], lines = [];
  let rows = 0;
  for (const line of cfg.lines) {
    const near = line.pts.every(([x, z]) => Math.hypot(x, z) < 400);
    const made = laneGeometry(line, read, { step: near ? 0.5 : 2, spacing: near ? 0.34 : 0, lift: cfg.lift ?? 0.03 });
    if (!made) continue;
    parts.push(made.geometry);
    rows += made.rows;
    lines.push({ id: line.id, name: line.name, kind: line.kind, width: line.width, half: line.width / 2, pts: made.path, length: made.length, lampAt: line.lampAt ?? null });
  }
  if (!parts.length) return null;
  const mesh = new Mesh(mergeLanes(parts), material);
  mesh.name = 'outside-lanes';
  mesh.frustumCulled = false;
  // 반투명한 것끼리는 renderOrder 순서로 그려요. 방 창 유리·방충망(0)보다 먼저 그려야 창 너머로 볼 때 길이 유리 위에 덧칠되지 않아요.
  mesh.renderOrder = -3;
  mesh.userData.static = true;
  return { object3d: mesh, lines, index: laneIndex(lines), info: { rows, lines: lines.length } };
}
