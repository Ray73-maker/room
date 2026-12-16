// 흙길의 가로등(2026-12-16, 사용자 요청): 길을 따라 약 9 m마다 서요.
// 강가 길은 무릎 높이의 낮은 길등, 그 밖의 길은 짙은 금속 가로등이에요(사용자가 고름).
// 해가 지면 건물 등과 함께 켜지고(uLampOn), 등 둘레의 길바닥에 따뜻한 빛이 번져요.
// 등이 많아도 가볍게, 같은 모양을 한 번에 여러 개 그려요(인스턴스).
import { BufferAttribute, BufferGeometry, CylinderGeometry, Group, InstancedMesh, Matrix4, Mesh, Quaternion, Vector3 } from 'three';
import { createBlocks, look, MAT } from './blocks.js';

/** 낮은 길등: 짙은 기둥, 윗부분의 빛 나는 띠와 가림 고리, 뚜껑 */
export function bollardGeometry(B) {
  const k = createBlocks();
  const dark = look(MAT.metal, B.color), lamp = look(MAT.lamp, 0xfff0d2);
  const cyl = (r0, r1, y0, y1, lk, seg = 14) => {
    const g = new CylinderGeometry(r1, r0, y1 - y0, seg, 1, false);
    k.geo(g, new Matrix4().makeTranslation(0, (y0 + y1) / 2, 0), lk);
    g.dispose();
  };
  const h = B.height, r = B.radius;
  cyl(r * 1.45, r * 1.45, 0, 0.03, dark); // 바닥 판
  cyl(r, r, 0.03, h - 0.2, dark); // 기둥
  cyl(r * 0.78, r * 0.78, h - 0.2, h - 0.045, lamp, 12); // 빛 나는 띠
  for (const y of [h - 0.165, h - 0.125, h - 0.085]) cyl(r * 1.04, r * 1.04, y, y + 0.014, dark); // 눈부심을 가리는 고리
  cyl(r * 1.12, r * 1.12, h - 0.045, h, dark); // 뚜껑
  return k.build();
}

/** 금속 가로등: 위로 갈수록 가늘어지는 기둥, 길 쪽(+X)으로 뻗은 팔, 아래로 비추는 납작한 등 */
export function poleGeometry(P) {
  const k = createBlocks();
  const dark = look(MAT.metal, P.color), lamp = look(MAT.lamp, 0xfff0d2);
  const h = P.height, r = P.radius;
  const cyl = (r0, r1, y0, y1, lk, seg = 12) => {
    const g = new CylinderGeometry(r1, r0, y1 - y0, seg, 1, false);
    k.geo(g, new Matrix4().makeTranslation(0, (y0 + y1) / 2, 0), lk);
    g.dispose();
  };
  cyl(r * 1.6, r * 1.5, 0, 0.3, dark); // 밑동
  cyl(r, r * 0.62, 0.3, h, dark); // 기둥
  k.bar(new Vector3(0, h - 0.12, 0), new Vector3(P.arm - 0.3, h + 0.02, 0), 0.07, 0.07, dark); // 팔
  k.box(P.arm - 0.34, P.arm + 0.3, h - 0.02, h + 0.06, -0.12, 0.12, dark); // 등갓
  k.box(P.arm - 0.28, P.arm + 0.24, h - 0.035, h - 0.02, -0.09, 0.09, lamp); // 빛 나는 판
  return k.build();
}

/**
 * 길을 따라 가로등이 설 자리를 정해요.
 * lines: createLanes가 돌려준 길(부드러운 가운데 선), read(x, z) → { y, depth }: 그려진 땅,
 * blocked(x, z): 건물·잔교처럼 설 수 없는 곳, onLane(x, z): 길섶까지의 거리(길 위면 음수)
 * 돌려주는 것: [{ x, y, z, kind: 'bollard' | 'pole', ax, az(길 쪽 단위 벡터), up: [nx, ny, nz], px, pz(길바닥 빛의 가운데) }]
 */
export function lampSpots(lines, read, L, { blocked = () => false, onLane = () => Infinity } = {}) {
  const out = [];
  for (const line of lines) {
    const kind = line.kind === 'river' ? 'bollard' : 'pole';
    const spec = L[kind];
    const pts = line.pts, total = line.length;
    if (total < 3) continue;
    // 등 간격의 시작: lampAt이 있으면 그 자리에 하나가 서게, 없으면 양 끝이 고르게 남게 맞춰요.
    let phase = (total % L.every) / 2;
    if (line.lampAt) {
      let best = Infinity;
      for (const p of pts) {
        const d = Math.hypot(p.x - line.lampAt[0], p.z - line.lampAt[1]);
        if (d < best) { best = d; phase = p.s % L.every; }
      }
    }
    const at = (s) => {
      let i = 0;
      while (i < pts.length - 2 && pts[i + 1].s < s) i++;
      const a = pts[i], b = pts[i + 1], t = Math.max(0, Math.min(1, (s - a.s) / (b.s - a.s || 1)));
      return { x: a.x + (b.x - a.x) * t, z: a.z + (b.z - a.z) * t, tx: a.tx, tz: a.tz };
    };
    const spots = [];
    for (let s = phase; s <= total - 0.5; s += L.every) if (s >= 0.5) spots.push(at(s));
    // 어느 쪽에 세울지: 강가 길은 물에 가까운 쪽(땅이 낮은 쪽), 그 밖의 길은 나아가는 쪽의 오른쪽이에요.
    let side = 1;
    if (kind === 'bollard') {
      let lo = 0, hi = 0;
      for (const p of spots) {
        const off = line.half + 2.5;
        const a = read(p.x - p.tz * off, p.z + p.tx * off), b = read(p.x + p.tz * off, p.z - p.tx * off);
        lo += a ? a.depth : 9;
        hi += b ? b.depth : 9;
      }
      side = lo <= hi ? 1 : -1;
    }
    for (const p of spots) {
      let placed = null;
      // 길섶 바깥(정한 거리, 그다음 길섶 바로 옆)을 양쪽 다 살핀 뒤에, 안 되면 길 안쪽 가장자리에 세워요.
      const tries = [];
      for (const off of [line.half + spec.offset, line.half + 0.12]) for (const sd of [side, -side]) tries.push([off, sd]);
      for (const sd of [side, -side]) tries.push([line.half - 0.25, sd]);
      for (const [off, sd] of tries) {
        const x = p.x - p.tz * off * sd, z = p.z + p.tx * off * sd;
        const r = read(x, z);
        if (!r || r.depth < 0.45 || blocked(x, z)) continue;
        if (off > line.half) {
          if (onLane(x, z) < 0.1) continue; // 길 위(다른 길 포함)에는 세우지 않아요
          // 둑 비탈처럼 길섶보다 많이 꺼진 자리에는 세우지 않아요(등이 기울어 묻혀요).
          const edge = read(p.x - p.tz * line.half * sd, p.z + p.tx * line.half * sd);
          if (edge && Math.abs(r.y - edge.y) > 0.12) continue;
        }
        placed = { x, y: r.y, z, sd };
        break;
      }
      if (!placed) continue;
      const ax = p.tz * placed.sd, az = -p.tx * placed.sd; // 등에서 길 가운데 쪽
      // 땅의 기울기(길바닥 빛을 땅에 눕혀요)
      const e = 0.8;
      const hx0 = read(placed.x - e, placed.z), hx1 = read(placed.x + e, placed.z), hz0 = read(placed.x, placed.z - e), hz1 = read(placed.x, placed.z + e);
      let nx = 0, nz = 0;
      if (hx0 && hx1 && hz0 && hz1) { nx = -(hx1.y - hx0.y) / (2 * e); nz = -(hz1.y - hz0.y) / (2 * e); }
      const nl = Math.hypot(nx, 1, nz);
      const reach = kind === 'pole' ? spec.arm : 0.6; // 빛의 가운데는 길 쪽으로 조금 들어가요
      const px = placed.x + ax * reach, pz = placed.z + az * reach;
      const pr = read(px, pz);
      out.push({ x: placed.x, y: placed.y, z: placed.z, kind, ax, az, up: [nx / nl, 1 / nl, nz / nl], px, py: pr ? pr.y : placed.y, pz, line: line.id });
    }
  }
  return out;
}

/**
 * 길바닥에 번진 빛의 모양: 등마다 둥근 그물(고리 8겹 × 24칸)을 그려진 땅에 붙여요. 비탈이나 물가에서도 뜨지 않아요.
 * aPool: (가운데에서 잰 거리 0~1의 x·z 성분, 물낯에서 잰 높이)
 */
export function poolGeometry(spots, read, L, lift = 0.05, { radius = (s) => L[s.kind].pool, center = (s) => [s.px, s.pz], RINGS = 8, SEG = 24 } = {}) {
  const per = 1 + RINGS * SEG;
  const pos = new Float32Array(spots.length * per * 3), pool = new Float32Array(spots.length * per * 3);
  const index = [];
  spots.forEach((s, n) => {
    const R = radius(s), base = n * per, [cx, cz] = center(s);
    const put = (i, u, v) => {
      const x = cx + u * R, z = cz + v * R;
      const r = read(x, z);
      pos[(base + i) * 3] = x;
      pos[(base + i) * 3 + 1] = (r ? r.y : s.py) + lift;
      pos[(base + i) * 3 + 2] = z;
      pool[(base + i) * 3] = u;
      pool[(base + i) * 3 + 1] = v;
      pool[(base + i) * 3 + 2] = r ? r.depth : 1;
    };
    put(0, 0, 0);
    for (let k = 1; k <= RINGS; k++) {
      for (let j = 0; j < SEG; j++) {
        const a = (j / SEG) * Math.PI * 2, rr = k / RINGS;
        put(1 + (k - 1) * SEG + j, Math.cos(a) * rr, Math.sin(a) * rr);
      }
    }
    for (let j = 0; j < SEG; j++) {
      const j1 = (j + 1) % SEG;
      index.push(base, base + 1 + j1, base + 1 + j);
      for (let k = 1; k < RINGS; k++) {
        const a = base + 1 + (k - 1) * SEG, b = a + SEG;
        index.push(a + j, a + j1, b + j, a + j1, b + j1, b + j);
      }
    }
  });
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(pos, 3));
  g.setAttribute('aPool', new BufferAttribute(pool, 3));
  g.setIndex(index);
  g.computeBoundingSphere();
  return g;
}

/**
 * 가로등을 그려요. material: 건물 겉 재질(등이 uLampOn으로 켜져요), glow: 길바닥 빛 재질.
 * read(x, z): 그려진 땅(길바닥 빛을 땅에 붙여요).
 * 돌려주는 것: { object3d, spots, solids(걸어 다닐 때 부딪히는 기둥: { x, z, radius }) }
 */
export function createLamps(ctx, { spots, L, material, glow, shade, read, lift = 0.03 }) {
  if (!spots.length) return null;
  const group = new Group();
  group.name = 'outside-lamps';
  const m = new Matrix4(), q = new Quaternion(), p = new Vector3(), one = new Vector3(1, 1, 1), yAxis = new Vector3(0, 1, 0);
  const byKind = { bollard: spots.filter((s) => s.kind === 'bollard'), pole: spots.filter((s) => s.kind === 'pole') };
  const geos = { bollard: bollardGeometry, pole: poleGeometry };
  for (const kind of ['bollard', 'pole']) {
    const list = byKind[kind];
    if (!list.length) continue;
    const mesh = new InstancedMesh(geos[kind](L[kind]), material, list.length);
    mesh.name = `outside-lamps-${kind}`;
    list.forEach((s, i) => {
      // 모양의 +X가 길 쪽을 보게 돌려요(Y축 둘레).
      q.setFromAxisAngle(yAxis, Math.atan2(-s.az, s.ax));
      mesh.setMatrixAt(i, m.compose(p.set(s.x, s.y - 0.02, s.z), q, one));
    });
    mesh.instanceMatrix.needsUpdate = true;
    mesh.frustumCulled = false;
    mesh.userData.static = true;
    group.add(mesh);
  }
  // 기둥 밑동의 그늘: 기둥 반지름의 다섯 배쯤 되는 작은 둥근 그늘
  if (shade && read) {
    const g = poolGeometry(spots, read, L, lift + 0.01, { radius: (s) => (L[s.kind].radius ?? 0.07) * 5, center: (s) => [s.x, s.z], RINGS: 2, SEG: 12 });
    const blobs = new Mesh(g, shade);
    blobs.name = 'outside-lamp-shade';
    blobs.frustumCulled = false;
    blobs.renderOrder = -2; // 길 띠 위에(방 창 유리보다는 먼저)
    group.add(blobs);
  }
  // 길바닥에 번진 빛: 땅에 붙인 둥근 그물을 더하기 섞기로 그려요.
  if (glow && read) {
    const pools = new Mesh(poolGeometry(spots, read, L, lift + 0.02), glow);
    pools.name = 'outside-lamp-pools';
    pools.frustumCulled = false;
    pools.renderOrder = -1; // 길 띠와 밑동 그늘 위에 얹어요(방 창 유리보다는 먼저)
    group.add(pools);
  }
  const solids = spots.map((s) => ({ x: s.x, z: s.z, radius: (L[s.kind].radius ?? 0.07) + 0.02 }));
  return { object3d: group, spots, solids };
}
