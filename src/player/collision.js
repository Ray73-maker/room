// 벽과 가구에 부딪히는 계산이에요. 위에서 내려다본 평면(x, z)에서 사람을 원으로 보고,
// 겹친 만큼 장애물 밖으로 밀어내요. 밀어내는 방향이 면에 수직이라 벽을 따라 미끄러져요.
// three나 화면에 기대지 않는 순수한 계산이라 Node에서 바로 시험할 수 있어요.
//
// 고정 장애물은 layout에서 만들어요: 벽 상자(문 자리는 비워 둠), 가구 자리.
// 문짝처럼 움직이는 것은 문 쪽에서 setDynamic(id, shape)으로 알려 줘요.
// 가구는 윗면 높이(top, layout의 h)를 가져요. 발이 그 높이 언저리까지 올라가 있으면 막지 않고,
// groundAt으로 그 위에 설 수 있어요(뛰어서 침대 위에 올라가기, 2026-12-14). 벽처럼 높이가 없는 것은 늘 막아요.
//
// 같은 자리에 층이 겹쳐요(3층 방, 그 아래 2층·1층 빈 집, 계단실). 그래서 장애물은 「막는 높이 띠」를 가질 수 있어요:
// above보다 발이 높을 때만, below 이하일 때만 막아요. 방(3층)의 벽과 가구는 3층 높이에서만 막고,
// 아래층 벽은 src/outside/units.js가 층마다 띠를 달아 알려 줘요(2026-12-16).

/** 이보다 얕게 겹친 것은 밀어내지 않아요(계산 오차 때문에 끝없이 밀지 않게). */
const PUSH_TOL = 1e-9;
/** 이만큼까지 겹친 것은 '안 겹쳤다'고 봐요. */
const FREE_EPS = 1e-6;
/** 한 번에 밀어내기를 되풀이하는 횟수 한도 */
const MAX_PASSES = 24;
/** 한 걸음을 반지름의 이 비율보다 길지 않게 잘라요(얇은 문짝도 뚫지 못하게). */
const STEP_RATIO = 0.25;
/** 이보다 긴 이동은 걷기가 아니라 순간 이동으로 봐요. */
const MAX_STEPS = 240;
/** 두 장애물 사이 구석을 찾을 때, 두 면이 이보다 나란하면(sin 값) 끼는 틈으로 봐요. */
const MIN_CORNER_SIN = 0.05;

// 아래 세 함수는 점에서 장애물 겉면까지의 거리(안쪽이면 음수)를 돌려주고,
// 겉면에서 바깥으로 향하는 단위 벡터를 n에 적어요.

function distToBox(b, x, z, n) {
  const cx = x < b.x0 ? b.x0 : x > b.x1 ? b.x1 : x;
  const cz = z < b.z0 ? b.z0 : z > b.z1 ? b.z1 : z;
  const dx = x - cx;
  const dz = z - cz;
  const d2 = dx * dx + dz * dz;
  if (d2 > 1e-18) {
    const d = Math.sqrt(d2);
    n.x = dx / d;
    n.z = dz / d;
    return d;
  }
  // 점이 상자 안에 있으면 가장 가까운 면이 기준이에요.
  let m = x - b.x0;
  n.x = -1;
  n.z = 0;
  if (b.x1 - x < m) {
    m = b.x1 - x;
    n.x = 1;
    n.z = 0;
  }
  if (z - b.z0 < m) {
    m = z - b.z0;
    n.x = 0;
    n.z = -1;
  }
  if (b.z1 - z < m) {
    m = b.z1 - z;
    n.x = 0;
    n.z = 1;
  }
  return -m;
}

function distToCircle(c, x, z, n) {
  const dx = x - c.x;
  const dz = z - c.z;
  const d2 = dx * dx + dz * dz;
  if (d2 > 1e-18) {
    const d = Math.sqrt(d2);
    n.x = dx / d;
    n.z = dz / d;
    return d - c.r;
  }
  n.x = 1;
  n.z = 0;
  return -c.r;
}

function distToSegment(s, x, z, n) {
  let t = (x - s.x0) * s.ux + (z - s.z0) * s.uz;
  t = t < 0 ? 0 : t > s.len ? s.len : t;
  const dx = x - (s.x0 + s.ux * t);
  const dz = z - (s.z0 + s.uz * t);
  const d2 = dx * dx + dz * dz;
  if (d2 > 1e-18) {
    const d = Math.sqrt(d2);
    n.x = dx / d;
    n.z = dz / d;
    return d - s.half;
  }
  n.x = -s.uz;
  n.z = s.ux;
  return -s.half;
}

const box = (id, x0, x1, z0, z1) => ({ id, type: 'box', dist: distToBox, x0, x1, z0, z1 });
const circle = (id, x, z, r) => ({ id, type: 'circle', dist: distToCircle, x, z, r });

function segment(id, x0, z0, x1, z1, thickness) {
  const len = Math.hypot(x1 - x0, z1 - z0);
  const ux = len > 0 ? (x1 - x0) / len : 1;
  const uz = len > 0 ? (z1 - z0) / len : 0;
  return { id, type: 'segment', dist: distToSegment, x0, z0, x1, z1, half: thickness / 2, len, ux, uz };
}

const allFinite = (...values) => values.every((v) => Number.isFinite(v));

/** setDynamic으로 받은 모양을 계산용으로 바꿔요. 잘못된 모양은 바로 알 수 있게 오류를 내요. */
function toDynamic(id, s) {
  const shape = toDynamicShape(id, s);
  // above: 발이 이 높이보다 위에 있을 때만 막아요(계단실 맨 위 계단참 난간처럼, 그 층에만 있는 것).
  // below: 발이 이 높이 이하일 때만 막아요. 둘을 함께 주면 한 층에서만 막는 벽이 돼요.
  if (Number.isFinite(s.above)) shape.above = s.above;
  if (Number.isFinite(s.below)) shape.below = s.below;
  return shape;
}

function toDynamicShape(id, s) {
  if (s && s.type === 'segment' && allFinite(s.x0, s.z0, s.x1, s.z1)) {
    return segment(id, s.x0, s.z0, s.x1, s.z1, Number.isFinite(s.thickness) ? Math.max(0, s.thickness) : 0);
  }
  if (s && s.type === 'box' && allFinite(s.x0, s.x1, s.z0, s.z1)) {
    return box(id, Math.min(s.x0, s.x1), Math.max(s.x0, s.x1), Math.min(s.z0, s.z1), Math.max(s.z0, s.z1));
  }
  if (s && s.type === 'circle' && allFinite(s.x, s.z, s.radius)) {
    return circle(id, s.x, s.z, Math.max(0, s.radius));
  }
  throw new TypeError(
    `collision.setDynamic('${id}'): 모양을 알 수 없어요. { type: 'segment', x0, z0, x1, z1, thickness } 꼴이어야 해요.`,
  );
}

/** 벽 하나를 문 자리를 뺀 조각들로 나눠요. 문틀은 벽에 붙은 것이라 막힌 쪽에 넣어요. */
function wallPieces(wall, doors, jamb) {
  const alongX = wall.along === 'x';
  const start = alongX ? wall.x0 : wall.z0;
  const end = alongX ? wall.x1 : wall.z1;
  const gaps = doors
    .map((d) => [d.a0 + jamb, d.a1 - jamb])
    .filter(([a, b]) => b > a)
    .sort((p, q) => p[0] - q[0]);

  const pieces = [];
  let from = start;
  const add = (a, b) => {
    if (b - a <= 1e-9) return;
    const id = `wall:${wall.id}:${pieces.length}`;
    pieces.push(alongX ? box(id, a, b, wall.z0, wall.z1) : box(id, wall.x0, wall.x1, a, b));
  };
  for (const [a, b] of gaps) {
    add(from, Math.min(a, end));
    from = Math.max(from, b);
  }
  add(from, end);
  return pieces;
}

/**
 * 잠긴 바깥문 뒤를 막는 판이에요(벽 두께의 바깥쪽 절반). 문짝이 아직 등록되지 않았어도
 * 건물 밖 빈 곳으로 나가지 못하게 해요. layout에서 문의 locked를 false로 바꾸면 이 판도 없어져요.
 */
function lockedGuard(wall, door) {
  const alongX = wall.along === 'x';
  const roomSides = new Set((wall.faces ?? []).map((f) => f.side));
  const [lo, hi] = alongX ? ['z0', 'z1'] : ['x0', 'x1'];
  // 방 쪽 면이 한쪽에만 있을 때만 바깥쪽을 알 수 있어요.
  if (roomSides.has(lo) === roomSides.has(hi)) return null;
  const outer = roomSides.has(lo) ? hi : lo;
  const mid = (wall[lo] + wall[hi]) / 2;
  const t0 = outer === lo ? wall[lo] : mid;
  const t1 = outer === lo ? mid : wall[hi];
  const id = `guard:${door.id}`;
  return alongX ? box(id, door.a0, door.a1, t0, t1) : box(id, t0, t1, door.a0, door.a1);
}

function staticShapes(layout, options) {
  const shapes = [];
  const doors = layout.DOORS ?? [];
  const jamb = layout.DOOR_SPEC?.jamb ?? 0;

  for (const wall of layout.WALLS ?? []) {
    const own = doors.filter((d) => d.wall === wall.id);
    shapes.push(...wallPieces(wall, own, jamb));
    if (options.guardLocked && wall.exterior) {
      for (const door of own) {
        const guard = door.locked ? lockedGuard(wall, door) : null;
        if (guard) shapes.push(guard);
      }
    }
  }

  for (const [key, f] of Object.entries(layout.FURNITURE ?? {})) {
    const id = `furniture:${key}`;
    const shape = allFinite(f.x0, f.x1, f.z0, f.z1) ? box(id, f.x0, f.x1, f.z0, f.z1)
      : allFinite(f.x, f.z, f.radius) ? circle(id, f.x, f.z, f.radius) : null;
    if (!shape) continue;
    if (Number.isFinite(f.h)) shape.top = f.h;
    shapes.push(shape);
  }
  return shapes;
}

/** 건물(방 둘과 벽)이 차지하는 바닥 사각형들. 이 안은 방 바닥(높이 0)이에요. */
function footprints(layout) {
  const R = layout.ROOMS ?? {};
  const e = layout.T_EXT ?? 0, p = layout.T_PART ?? 0;
  const out = [];
  if (R.desk) out.push({ x0: -p, x1: R.desk.x1 + e, z0: (R.desk.z0 ?? 0) - e, z1: R.desk.z1 + e });
  if (R.bed) out.push({ x0: R.bed.x0 - e, x1: -p, z0: (R.bed.z0 ?? 0) - e, z1: R.bed.z1 + e });
  // 침대 방이 남쪽으로 더 나온 곳의 동쪽 바깥벽 자리(이 벽 밑에도 땅이 아니라 건물이 있어요)
  if (R.desk && R.bed) out.push({ x0: -p, x1: -p + e, z0: R.desk.z1 + e, z1: R.bed.z1 + e });
  return out;
}

/**
 * @param {object} layout src/layout.js 전체
 * @param {{ guardLocked?: boolean }} [options] guardLocked: 잠긴 바깥문 뒤를 막을지(기본 true)
 */
export function createCollision(layout, options = {}) {
  const fixed = staticShapes(layout, { guardLocked: options.guardLocked !== false });
  // 방(3층)의 벽과 가구는 3층 높이에서만 막아요: 3층 바닥(0)과 2층 바닥의 한가운데보다 발이 높을 때예요.
  const second = layout.BUILDING?.second;
  if (Number.isFinite(second) && second < 0) for (const s of fixed) s.above = second / 2;
  const rooms = footprints(layout);
  const inside = (x, z) => rooms.some((r) => x >= r.x0 && x <= r.x1 && z >= r.z0 && z <= r.z1);
  // 방 밖에서 디딜 곳: 땅(terrain)과, 층이 겹칠 수 있는 디딤면들(계단실의 계단참·계단).
  // src/outside/가 정해 줘요. 아무것도 없으면 방 밖에는 설 수 없어요.
  let outside = { terrain: null, dry: null, surfaces: [], solids: [] };
  const inRect = (r, x, z) => x >= r.x0 && x <= r.x1 && z >= r.z0 && z <= r.z1;
  const dynamic = new Map();
  const ignored = new Set();
  let shapes = fixed;
  const rebuild = () => {
    const base = ignored.size ? fixed.filter((s) => !ignored.has(s.id)) : fixed;
    shapes = dynamic.size ? [...base, ...dynamic.values()] : base;
  };

  const n = { x: 0, z: 0 };
  // 가장 깊이 겹친 장애물과 그 깊이·방향 (findDeepest가 채워요)
  const hit = { shape: null, depth: 0, nx: 0, nz: 0 };
  const settled = { x: 0, z: 0 };

  // 윗면이 이 높이 이하인 가구는 막지 않아요(발이 그 위로 올라가 있는 동안). 부를 때마다 정해요.
  let passBelow = -Infinity;
  const withPass = (below, fn) => {
    const before = passBelow;
    passBelow = Number.isFinite(below) ? below : -Infinity;
    try { return fn(); } finally { passBelow = before; }
  };

  function findDeepest(x, z, radius) {
    hit.shape = null;
    hit.depth = 0;
    // 높이를 주지 않고 물으면(앉아서 의자째 움직일 때 등) 방 바닥 높이로 봐요.
    const level = passBelow === -Infinity ? 0 : passBelow;
    for (let i = 0; i < shapes.length; i++) {
      if (shapes[i].top !== undefined && shapes[i].top <= passBelow) continue;
      if (shapes[i].above !== undefined && level <= shapes[i].above) continue;
      if (shapes[i].below !== undefined && level > shapes[i].below) continue;
      const depth = radius - shapes[i].dist(shapes[i], x, z, n);
      if (depth > hit.depth) {
        hit.shape = shapes[i];
        hit.depth = depth;
        hit.nx = n.x;
        hit.nz = n.z;
      }
    }
    return hit.depth;
  }

  /**
   * 두 장애물 a, b에 동시에 딱 닿는 자리(둘 사이의 구석)를 (x, z) 근처에서 찾아 settled에 적어요.
   * 두 면이 거의 나란해서 구석이 없거나 너무 멀면 false예요(지나갈 수 없는 틈).
   */
  function settleBetween(a, b, x, z, radius) {
    const x0 = x;
    const z0 = z;
    for (let i = 0; i < 12; i++) {
      const ea = radius - a.dist(a, x, z, n);
      const ax = n.x;
      const az = n.z;
      const eb = radius - b.dist(b, x, z, n);
      const bx = n.x;
      const bz = n.z;
      if (Math.abs(ea) <= PUSH_TOL && Math.abs(eb) <= PUSH_TOL) {
        settled.x = x;
        settled.z = z;
        return true;
      }
      const det = ax * bz - az * bx;
      if (Math.abs(det) < MIN_CORNER_SIN) return false;
      x += (ea * bz - eb * az) / det;
      z += (eb * ax - ea * bx) / det;
      if (Math.hypot(x - x0, z - z0) > radius) return false;
    }
    return false;
  }

  /**
   * (x, z)에서 가장 가까운 빈자리를 찾아 settled에 적어요. 찾았으면 true, 틈에 끼어 못 찾았으면 false.
   * 가장 깊이 겹친 것부터 밀어내고, 밀어낸 자리가 다른 것과 겹치면 둘 사이의 구석으로 가요.
   * 이렇게 해야 오목한 구석에서 두 장애물이 번갈아 밀어 떨리는 일이 없어요.
   */
  function settle(x, z, radius) {
    for (let pass = 0; pass < MAX_PASSES; pass++) {
      if (findDeepest(x, z, radius) <= PUSH_TOL) break;
      const a = hit.shape;
      x += hit.nx * hit.depth;
      z += hit.nz * hit.depth;
      if (findDeepest(x, z, radius) <= PUSH_TOL) break;
      const b = hit.shape;
      if (b !== a && settleBetween(a, b, x, z, radius)) {
        x = settled.x;
        z = settled.z;
      }
    }
    settled.x = x;
    settled.z = z;
    return findDeepest(x, z, radius) <= FREE_EPS;
  }

  function isFree(x, z, radius) {
    return findDeepest(x, z, radius) <= FREE_EPS;
  }

  /**
   * 발밑 높이. below 이하인 디딜 곳 가운데 가장 높은 것이에요: 방 바닥(0)과 가구 윗면, 층이 겹치는 디딤면
   * (계단실의 계단참·계단, 아래층 빈 집 바닥), 건물 밖의 땅. 디딜 곳이 하나도 없으면 -Infinity예요
   * (그 자리로는 걸어 들어가지 못해요).
   */
  function groundAt(x, z, below = 0) {
    let g = -Infinity;
    const inRoom = inside(x, z);
    // 방 바닥은 발이 그 높이에 있을 때만 디뎌요(같은 자리 아래층에 서 있으면 아래층 바닥을 디뎌요).
    if (inRoom && below >= -1e-6) g = 0;
    for (const s of outside.surfaces) {
      if (!inRect(s, x, z)) continue;
      const h = typeof s.h === 'function' ? s.h(x, z) : s.y;
      if (h <= below + 1e-6 && h > g) g = h;
    }
    // 건물 밖에서는 땅을 늘 밟아요(땅 밑으로 들어갈 수는 없어요). 건물이 선 자리(방 자리와 solids)와 물에는 땅이 없어요.
    if (!inRoom && outside.terrain && !outside.solids.some((r) => inRect(r, x, z)) && (!outside.dry || outside.dry(x, z))) {
      g = Math.max(g, outside.terrain(x, z));
    }
    for (const s of shapes) {
      if (s.top === undefined || s.top > below || s.top <= g) continue;
      if (s.above !== undefined && below <= s.above) continue;
      if (s.dist(s, x, z, n) < 0) g = s.top;
    }
    return g;
  }

  function resolve(x, z, radius) {
    if (settle(x, z, radius)) return { x: settled.x, z: settled.z };
    // 좁은 틈에 끼어 밀어내기만으로는 못 나오는 자리예요. 가까운 곳부터 둘러보며 빈자리를 찾아요.
    for (let ring = 1; ring <= 200; ring++) {
      const d = ring * 0.02;
      for (let k = 0; k < 24; k++) {
        const a = (k / 24) * Math.PI * 2 + ring * 0.37;
        const cx = x + Math.cos(a) * d;
        const cz = z + Math.sin(a) * d;
        if (isFree(cx, cz, radius)) return { x: cx, z: cz };
      }
    }
    return { x: settled.x, z: settled.z };
  }

  /**
   * (fromX, fromZ)에서 (toX, toZ)로 걸어가요. 긴 이동은 짧게 잘라 한 걸음씩 풀기 때문에
   * 프레임이 길게 끊겨도 벽이나 문짝을 뚫고 지나가지 않아요.
   */
  function move(fromX, fromZ, toX, toZ, radius) {
    let x = fromX;
    let z = fromZ;
    // 문짝이 밀고 들어온 것처럼 출발 자리가 이미 막혀 있으면 먼저 빠져나와요.
    if (!isFree(x, z, radius)) {
      const p = resolve(x, z, radius);
      x = p.x;
      z = p.z;
    }
    const dx = toX - fromX;
    const dz = toZ - fromZ;
    const dist = Math.hypot(dx, dz);
    if (!(dist > 0)) return { x, z };

    const steps = Math.ceil(dist / Math.max(radius * STEP_RATIO, 0.01));
    if (steps > MAX_STEPS) return resolve(toX, toZ, radius);
    const sx = dx / steps;
    const sz = dz / steps;
    for (let i = 0; i < steps; i++) {
      // 끼어서 못 푼 걸음은 내딛지 않아요. 그 자리에 서 있는 편이 안전해요.
      if (!settle(x + sx, z + sz, radius)) break;
      x = settled.x;
      z = settled.z;
    }
    return { x, z };
  }

  return {
    /** 움직이는 장애물을 등록하거나(shape), 지워요(null). 같은 id로 다시 부르면 바뀌어요. */
    setDynamic(id, shapeOrNull) {
      if (shapeOrNull == null) dynamic.delete(id);
      else dynamic.set(id, toDynamic(id, shapeOrNull));
      rebuild();
    },
    /** 둥근 가구 하나를 옮겨요(바퀴 달린 의자). id는 'furniture:chair' 꼴이에요. */
    moveFurniture(id, x, z) {
      const s = fixed.find((f) => f.id === id);
      if (s && s.type === 'circle' && allFinite(x, z)) { s.x = x; s.z = z; }
    },
    /** 이 가구를 잠깐 없는 셈 쳐요(앉아서 의자째 움직이는 동안 의자 자신). */
    ignore(id, on) {
      if (on) ignored.add(id); else ignored.delete(id);
      rebuild();
    },
    /** 원(x, z, radius)을 모든 장애물 밖으로 내보낸 자리를 돌려줘요. passBelow: 윗면이 이 높이 이하인 가구는 지나가요. */
    resolve: (x, z, radius, below) => withPass(below, () => resolve(x, z, radius)),
    /** 그 자리에 설 수 있는지 알려 줘요. */
    isFree: (x, z, radius, below) => withPass(below, () => isFree(x, z, radius)),
    /** 걸어서 옮겨요(계약에 더한 것). 조작 쪽은 resolve 대신 이것을 써요. */
    move: (fromX, fromZ, toX, toZ, radius, below) => withPass(below, () => move(fromX, fromZ, toX, toZ, radius)),
    /** 발밑 높이(가구 윗면, 방 바닥 0, 건물 밖이면 계단이나 땅). below보다 높은 윗면은 디딜 수 없어요. */
    groundAt,
    /**
     * 방 밖에서 디딜 곳을 정해요. terrain(x, z): 땅 높이(장면 좌표), dry(x, z): 설 수 있는 땅인지(물·너무 먼 곳은 false),
     * surfaces: [{ x0, x1, z0, z1, y } 또는 { …, h(x, z) }] 층이 겹쳐도 되는 디딤면, solids: 땅이 없는 사각형(건물이 선 자리)
     */
    setOutside({ terrain = null, dry = null, surfaces = [], solids = [] } = {}) {
      outside = { terrain, dry, surfaces, solids };
    },
    /** 바깥(땅·빈 집·계단실)의 디딤면이 준비됐는지 */
    get outsideReady() { return !!outside.terrain || outside.surfaces.length > 0; },
    /** (x, z)가 건물 안(방이나 벽 자리)인지. 천장은 건물 안에만 있어요. */
    inside,
    /** (x, z)에 디딜 곳이 있는지(높이는 따지지 않아요). */
    canStand: (x, z) => Number.isFinite(groundAt(x, z, Infinity)),
    /** 지금 계산에 쓰는 장애물 목록의 사본이에요(진단 화면용). */
    debugShapes() {
      return shapes.map(({ dist, ...rest }) => ({ ...rest }));
    },
  };
}
