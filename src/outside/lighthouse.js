// 등대(2026-12-16, 사용자: 「파로스의 등대 느낌으로 시야가 잘 가려지지 않게 한강 가운데 섬처럼」·
// 「거대 타워처럼(알랙산드리아 등대와 유사하게)」, 높이 120 m).
// 강 한가운데의 돌섬 위에 네모 기단을 놓고, 네모 단 → 팔각 단 → 둥근 단 → 불 밝히는 정자를 차례로 쌓았어요.
// 섬의 거주지 쪽에는 배를 대는 돌 선창이 있고, 계단으로 마당에 올라 큰 계단으로 기단 위까지 걸어 올라가요.
// 밤에는 꼭대기의 불이 켜지고 두 갈래 빛이 천천히 돌아요. 숫자는 src/layout.js의 OUTSIDE.lighthouse에 있어요.
// 모두 코드로 만든 모양이에요(내려받은 모형·그림 없음).
import {
  AdditiveBlending, BoxGeometry, BufferAttribute, BufferGeometry, CanvasTexture, Color, ConeGeometry, CylinderGeometry, DoubleSide, Group, Matrix4, Mesh,
  MeshBasicMaterial, SphereGeometry, Sprite, SpriteMaterial, Vector3,
} from 'three';
import { createBlocks, look, MAT } from './blocks.js';
import { createFlagCloth } from './flag.js';

const TAU = Math.PI * 2;

/**
 * 등대 자리: 거주지에서 본 방위(bearing)로 뻗은 선 위에서, 양쪽 기슭에서 가장 먼 물(강 한가운데)을 골라요.
 * three를 쓰지 않아서 Node에서 바로 시험할 수 있어요.
 * @param {object} O layout의 OUTSIDE
 * @param {(x: number, z: number) => boolean} water 그 자리가 물인지(지형 모형)
 * @returns {{ x: number, z: number, bank: number, distance: number } | null}
 */
export function placeLighthouse(O, water) {
  const T = O.lighthouse;
  if (!T) return null;
  const a = (T.bearing * Math.PI) / 180, dx = Math.sin(a), dz = -Math.cos(a);
  // 물가까지의 거리(16방향으로 20 m씩 더듬어요)
  const toBank = (x, z) => {
    let best = Infinity;
    for (let k = 0; k < 16; k++) {
      const ux = Math.cos((k * TAU) / 16), uz = Math.sin((k * TAU) / 16);
      for (let d = 20; d < Math.min(best, 700); d += 20) {
        if (!water(x + ux * d, z + uz * d)) { best = d; break; }
      }
    }
    return best;
  };
  const [d0, d1] = T.distance;
  const scan = (from, to, step) => {
    let best = null;
    for (let d = from; d <= to + 1e-6; d += step) {
      const x = dx * d, z = dz * d;
      if (!water(x, z)) continue;
      const bank = toBank(x, z);
      if (!best || bank > best.bank) best = { x, z, bank, distance: d };
    }
    return best;
  };
  const rough = scan(d0, d1, 50);
  if (!rough) return null;
  // 고른 자리 둘레를 한 번 더 촘촘히 봐요(기슭까지의 거리가 같으면 처음 것을 둬요).
  const fine = scan(Math.max(d0, rough.distance - 40), Math.min(d1, rough.distance + 40), 10);
  const best = fine && fine.bank > rough.bank ? fine : rough;
  return Number.isFinite(best.bank) ? best : { ...best, bank: 700 };
}

const inPoly = (poly, x, z) => {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, zi] = poly[i], [xj, zj] = poly[j];
    if (zi > z !== zj > z && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) inside = !inside;
  }
  return inside;
};
const edgeDistance = (poly, x, z) => {
  let best = Infinity;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [ax, az] = poly[j], [bx, bz] = poly[i];
    const ex = bx - ax, ez = bz - az;
    const t = Math.max(0, Math.min(1, ((x - ax) * ex + (z - az) * ez) / (ex * ex + ez * ez || 1)));
    best = Math.min(best, Math.hypot(x - ax - ex * t, z - az - ez * t));
  }
  return best;
};

/**
 * 섬과 탑의 배치를 숫자로만 만들어요(three 없이 시험할 수 있어요).
 * 섬 좌표(u, v): 섬 가운데가 원점이고 v가 거주지 쪽(선창이 난 쪽), u가 그 오른쪽이에요. 높이는 물낯에서 재요.
 * @param {object} O layout의 OUTSIDE
 * @param {{ x: number, z: number }} site 섬 가운데(장면 좌표)
 */
export function lighthousePlan(O, site) {
  const T = O.lighthouse, I = T.island, Q = T.quay, P = T.podium;
  const d = Math.hypot(site.x, site.z) || 1;
  const qx = -site.x / d, qz = -site.z / d; // 섬에서 거주지로 가는 방향 = 섬 좌표의 +v
  const toLocal = (x, z) => [(x - site.x) * qz - (z - site.z) * qx, (x - site.x) * qx + (z - site.z) * qz];
  const toWorld = (u, v) => [site.x + u * qz + v * qx, site.z - u * qx + v * qz];

  // 섬 마당의 테두리: 들쭉날쭉한 둥근 꼴을 선창 쪽에서 반듯하게 잘랐어요(돌 축대).
  const N = 40, raw = [];
  for (let i = 0; i < N; i++) {
    const phi = (i / N) * TAU;
    const r = I.radius + 2.2 * Math.sin(3 * phi + 0.7) + 1.3 * Math.sin(7 * phi + 2.1);
    raw.push([r * Math.sin(phi), r * Math.cos(phi)]);
  }
  const outline = [];
  for (let i = 0; i < N; i++) {
    const a = raw[i], b = raw[(i + 1) % N];
    const ia = a[1] <= Q.at, ib = b[1] <= Q.at;
    if (ia) outline.push(a);
    if (ia !== ib) { const t = (Q.at - a[1]) / (b[1] - a[1]); outline.push([a[0] + (b[0] - a[0]) * t, Q.at]); }
  }
  const reach = Math.max(...outline.map(([u, v]) => Math.hypot(u, v)), Q.at + Q.length) + I.skirt + 2;

  // 높이(물낯에서): 차례로 기단 → 첫째 단 → 둘째 단 → 셋째 단 → 정자 → 지붕 → 꼭대기 장식
  const y = { plaza: I.top };
  y.terrace = y.plaza + P.height;
  y.tier1 = y.terrace + T.tier1.height;
  y.tier2 = y.tier1 + T.tier2.height;
  y.tier3 = y.tier2 + T.tier3.height;
  y.lantern = y.tier3 + T.lantern.height;
  y.cap = y.lantern + T.cap.height;
  y.top = T.height;
  // 꼭대기 깃대: 지붕 끝의 받침 위에 서요. 깃면은 깃대 끝에서 조금 내려 달아요.
  if (T.flag) {
    y.poleBase = y.cap + T.flag.base;
    y.poleTop = y.poleBase + T.flag.pole;
    y.flagTop = y.poleTop - T.flag.drop;
    y.flagBottom = y.flagTop - T.flag.height;
  }

  // 디딜 수 있는 곳의 높이. 벽·난간·탑 몸통 자리는 사람 반지름만큼 여유를 두고 비워요(벽에 얼굴을 묻지 않게).
  const PAD = 0.3, sw = P.stair.width / 2;
  const heightAt = (u, v) => {
    const au = Math.abs(u), m = Math.max(au, Math.abs(v));
    if (m <= T.tier1.half0 + PAD) return -Infinity; // 탑 몸통
    const onStair = au <= sw - PAD && v > 0; // 큰 계단의 폭 안(난간벽이 틔어 있는 곳)
    if (onStair && v > P.half && v <= P.half + P.stair.run) return y.terrace - ((v - P.half) / P.stair.run) * P.height; // 큰 계단
    if (m <= P.half - P.wall - PAD) return y.terrace;
    if (m <= P.half + PAD) return onStair && v >= P.half - P.wall - PAD ? y.terrace : -Infinity; // 난간벽과 기단 벽(계단 머리만 틔어 있어요)
    if (v > P.half && v <= P.half + P.stair.run && au <= sw + 0.8 + PAD) return -Infinity; // 계단 옆 벽
    if (v > Q.at) {
      // 선창: 마당으로 오르는 계단과, 축대 아래의 낮은 돌 바닥. 축대 바로 앞(계단 옆)은 벽이라 서지 못해요.
      if (au <= Q.stairWidth / 2 && v <= Q.at + Q.stairs) return y.plaza - ((v - Q.at) / Q.stairs) * (y.plaza - Q.top);
      if (v > Q.at + PAD && au <= Q.width / 2 - 0.1 && v <= Q.at + Q.length - 0.1) return Q.top;
      return -Infinity;
    }
    return inPoly(outline, u, v) ? y.plaza : -Infinity;
  };
  // 배가 들어갈 수 없는 곳: 섬과 돌 비탈(물에 잠긴 발치는 얕아요), 선창
  const shallow = I.skirt * 0.62;
  const blocksLocal = (u, v) => {
    if (Math.hypot(u, v) > reach) return false;
    if (Math.abs(u) <= Q.width / 2 + 0.25 && v >= Q.at - 1 && v <= Q.at + Q.length + 0.25) return true;
    return inPoly(outline, u, v) || edgeDistance(outline, u, v) < shallow;
  };
  // ── 탑 안: 문간 → 들머리 방(+v 변) → 가운데 돌기둥을 감아 오르는 비탈 → 첫째 단 꼭대기의 전망 마당.
  // 층이 겹치므로 땅 높이 하나로는 못 나타내요. 비탈마다 디딤면을 따로 둬요(발 높이에 맞는 것을 골라 디뎌요).
  const IN = T.inside ?? null;
  const levels = [];
  if (IN) {
    const core = IN.core, lo = core + PAD, hi = IN.wall - PAD, Lr = 2 * core;
    const rise = (y.tier1 - y.terrace) / IN.runs, dw = IN.door.half;
    // 변 번호: 0은 +u 변(v가 줄어드는 쪽으로 올라가요), 1은 −v 변, 2는 −u 변, 3은 +v 변. [길을 따라 간 정도 t, 길 너비 쪽 자리]
    const along = (side, u, v) => (side === 0 ? [(core - v) / Lr, u] : side === 1 ? [(core - u) / Lr, -v] : side === 2 ? [(v + core) / Lr, -u] : [(u + core) / Lr, v]);
    const CORNER = [[1, -1], [-1, -1], [-1, 1], [1, 1]]; // 그 변의 비탈이 끝나는 모서리
    levels.push({ name: 'door', y0: y.terrace, y1: y.terrace, h: (u, v) => (Math.abs(u) <= dw - PAD && v >= hi - 0.05 && v <= T.tier1.half0 + PAD + 0.05 ? y.terrace : -Infinity) });
    levels.push({ name: 'hall', y0: y.terrace, y1: y.terrace, h: (u, v) => {
      const au = Math.abs(u);
      return v <= hi && au <= hi && (v >= lo || (v >= core && au >= core)) ? y.terrace : -Infinity;
    } });
    for (let k = 1; k <= IN.runs; k++) {
      const side = (k - 1) % 4, ya = y.terrace + (k - 1) * rise, yb = k === IN.runs ? y.tier1 : ya + rise, [su, sv] = CORNER[side];
      levels.push({ name: `run${k}`, side, y0: ya, y1: yb, h: (u, v) => {
        const [t, a] = along(side, u, v);
        if (a >= lo && a <= hi && t >= 0 && t <= 1) return ya + t * (yb - ya);
        // 비탈 끝의 모서리 참(마지막 비탈은 전망 마당으로 바로 이어져요)
        if (k < IN.runs && u * su >= core && u * su <= hi && v * sv >= core && v * sv <= hi) return yb;
        return -Infinity;
      } });
    }
    // 전망 마당: 팔각 둘째 단과 난간벽 사이. 비탈길이 올라오는 구멍과 그 난간, 네 귀의 돌기둥 자리는 비워요.
    const oct = T.tier2.r0 + 0.5 + PAD, pr = T.tier1.half1 + 0.85, out = pr - 0.5 - PAD, rail = IN.rail + PAD;
    levels.push({ name: 'roof', y0: y.tier1, y1: y.tier1, h: (u, v) => {
      const au = Math.abs(u), av = Math.abs(v);
      if (Math.max(au, av) > out) return -Infinity;
      if (Math.max(au, av) < oct && (au + av) / Math.SQRT2 < oct) return -Infinity;
      if (u >= -IN.wall - rail && u <= -core + rail && v >= IN.slot - rail && v < core) return -Infinity;
      if (au > pr - 0.8 - PAD && av > pr - 0.8 - PAD) return -Infinity;
      return y.tier1;
    } });
  }
  /** 탑 안에서 발 높이(물낯에서) below 이하인 디딤면 가운데 가장 높은 것. 없으면 -Infinity */
  const insideAt = (u, v, below = Infinity) => {
    let g = -Infinity;
    for (const s of levels) {
      const h = s.h(u, v);
      if (h <= below + 1e-6 && h > g) g = h;
    }
    return g;
  };
  return {
    site, q: [qx, qz], yaw: Math.atan2(qx, qz), toLocal, toWorld, outline, reach, y, heightAt, blocksLocal, levels, insideAt,
    footprint: outline.map(([u, v]) => toWorld(u, v)),
    quay: { centre: toWorld(0, Q.at + Q.length * 0.6), end: toWorld(0, Q.at + Q.length) },
  };
}

const flat = (g) => {
  const n = g.index ? g.toNonIndexed() : g;
  n.computeVertexNormals();
  if (n !== g) g.dispose();
  return n;
};

/**
 * @param {object} ctx
 * @param {{ O: object, site: { x: number, z: number }, water: number, shading: object }} opts water: 그 자리 물낯의 높이(장면 좌표)
 */
export function createLighthouse(ctx, { O, site, water, shading }) {
  const T = O.lighthouse, I = T.island, Q = T.quay, P = T.podium, T1 = T.tier1, T2 = T.tier2, T3 = T.tier3, LN = T.lantern;
  const plan = lighthousePlan(O, site);
  const Y = plan.y;
  const group = new Group();
  group.name = 'outside-lighthouse';
  group.position.set(site.x, water, site.z);
  group.rotation.y = plan.yaw;

  const stone = look(MAT.stone, T.stone), trim = look(MAT.stone, T.trim), round = look(MAT.stoneRound, T.stone);
  const roundTrim = look(MAT.stoneRound, T.trim), dark = look(MAT.metal, T.dark);
  const roof = look(MAT.metal, T.roof), fire = look(MAT.lamp, 0xffdba6), bronze = look(MAT.metal, 0x7b6a45);
  const k = createBlocks();
  const m4 = new Matrix4();
  const at = (x, y, z) => m4.makeTranslation(x, y, z);
  // 네모·팔각 기둥꼴(위로 갈수록 좁아져요). half는 변까지의 거리예요.
  const prism = (sides, half0, half1, y0, y1, lk) => {
    const c = Math.cos(Math.PI / sides);
    const g = flat(new CylinderGeometry(half1 / c, half0 / c, y1 - y0, sides, 1, false, Math.PI / sides));
    k.geo(g, at(0, (y0 + y1) / 2, 0), lk);
    g.dispose();
  };
  const drum = (r0, r1, y0, y1, lk, seg = 28) => {
    const g = new CylinderGeometry(r1, r0, y1 - y0, seg, 1, false);
    k.geo(g, at(0, (y0 + y1) / 2, 0), lk);
    g.dispose();
  };

  // ── 돌섬: 돌을 깐 마당과 물속으로 내려가는 돌 비탈
  {
    const O2 = plan.outline, n = O2.length;
    const pos = [];
    const tri = (a, b, c) => pos.push(...a, ...b, ...c);
    for (let i = 0; i < n; i++) {
      const p = O2[i], q = O2[(i + 1) % n];
      tri([0, I.top, 0], [p[0], I.top, p[1]], [q[0], I.top, q[1]]); // 윗면이 위를 보게
    }
    const top = new BufferGeometry();
    top.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3));
    top.computeVertexNormals();
    k.geo(top, null, stone);
    top.dispose();
    // 비탈: 테두리에서 바깥으로 세 줄로 쌓은 막돌. 돌마다 높이와 나온 정도, 빛깔이 조금씩 달라요(면마다 각이 져 보여요).
    // 선창 쪽의 반듯한 축대 앞에는 비탈을 두지 않아요(축대 양 끝에서는 옆으로만 흘러내리고, 끝을 막아요).
    const onCut = (p) => Math.abs(p[1] - Q.at) < 1e-6;
    // 테두리를 2 m 남짓한 돌 크기로 잘게 나눠요.
    const D = [];
    for (let i = 0; i < n; i++) {
      const p = O2[i], q = O2[(i + 1) % n];
      D.push(p);
      if (onCut(p) && onCut(q)) continue;
      const parts = Math.max(1, Math.round(Math.hypot(q[0] - p[0], q[1] - p[1]) / 2.2));
      for (let t = 1; t < parts; t++) D.push([p[0] + ((q[0] - p[0]) * t) / parts, p[1] + ((q[1] - p[1]) * t) / parts]);
    }
    const dn = D.length;
    const jit = (i, s) => Math.sin(i * 12.9898 + s * 78.233) * 0.5 + Math.sin(i * 4.1 + s * 9.7) * 0.5;
    const rows = [[0, I.top], [I.skirt * 0.3, 0.75], [I.skirt * 0.66, -1.1], [I.skirt, I.foot]];
    const ring = (kk) => D.map((p, i) => {
      const r = Math.hypot(p[0], p[1]) || 1, [off, yy] = rows[kk];
      const o = kk === 0 ? 0 : off * (1 + 0.22 * jit(i, kk));
      const dir = onCut(p) ? [Math.sign(p[0]) || 1, 0] : [p[0] / r, p[1] / r];
      return [p[0] + dir[0] * o, kk === 0 || kk === rows.length - 1 ? yy : yy + 0.6 * jit(i, kk + 5), p[1] + dir[1] * o];
    });
    const rings = rows.map((_, kk) => ring(kk));
    const tones = [[], [], []]; // 돌 빛깔 세 가지
    const tone = (i, kk) => tones[Math.floor((Math.sin(i * 7.31 + kk * 3.7) * 0.5 + 0.5) * 2.999)];
    for (let kk = 1; kk < rows.length; kk++) {
      const inner = rings[kk - 1], outer = rings[kk];
      for (let i = 0; i < dn; i++) {
        const j = (i + 1) % dn;
        if (onCut(D[i]) && onCut(D[j])) continue;
        tone(i, kk).push(...inner[i], ...outer[j], ...inner[j]); // 바깥·위를 보게
        tone(i + 31, kk).push(...inner[i], ...outer[i], ...outer[j]);
      }
    }
    // 축대 양 끝: 비탈의 잘린 면을 막아요(양면).
    for (let i = 0; i < dn; i++) {
      if (!onCut(D[i]) || (onCut(D[(i + 1) % dn]) && onCut(D[(i + dn - 1) % dn]))) continue;
      const pts = [...rings.map((r) => r[i]), [D[i][0], I.foot, D[i][1]]];
      for (let t = 1; t < pts.length - 1; t++) tones[1].push(...pts[0], ...pts[t], ...pts[t + 1], ...pts[0], ...pts[t + 1], ...pts[t]);
    }
    const rockC = new Color(T.rock);
    tones.forEach((sk, ti) => {
      if (!sk.length) return;
      const skirt = new BufferGeometry();
      skirt.setAttribute('position', new BufferAttribute(new Float32Array(sk), 3));
      skirt.computeVertexNormals();
      k.geo(skirt, null, look(MAT.plaster, rockC.clone().multiplyScalar(0.82 + 0.2 * ti).getHex()));
      skirt.dispose();
    });
  }

  // ── 선창: 축대 앞의 낮은 돌 바닥, 마당으로 오르는 계단, 배 매는 말뚝
  {
    const w = Q.width / 2, v0 = Q.at, v1 = Q.at + Q.length;
    k.box(-w, w, I.foot, Q.top, v0 - 0.4, v1, stone);
    k.box(-w - 0.15, w + 0.15, Q.top - 0.35, Q.top - 0.05, v1 - 0.02, v1 + 0.18, trim); // 선창 머리의 돌 테
    const steps = Math.max(2, Math.round((Y.plaza - Q.top) / 0.16)), rise = (Y.plaza - Q.top) / steps, tread = Q.stairs / steps;
    for (let i = 0; i < steps - 1; i++) k.box(-Q.stairWidth / 2, Q.stairWidth / 2, Q.top, Y.plaza - (i + 1) * rise, v0 + i * tread, v0 + (i + 1) * tread, stone);
    for (const [u, v] of [[-w + 0.6, v1 - 0.7], [w - 0.6, v1 - 0.7], [-w + 0.6, v0 + Q.length * 0.5], [w - 0.6, v0 + Q.length * 0.5]]) {
      const g = new CylinderGeometry(0.16, 0.2, 0.55, 10);
      k.geo(g, at(u, Q.top + 0.275, v), dark);
      g.dispose();
    }
    // 축대(마당 앞면): 선창 양옆으로 반듯한 돌 벽
    const half = Math.max(...plan.outline.filter((p) => Math.abs(p[1] - Q.at) < 1e-6).map((p) => Math.abs(p[0])), w);
    k.box(-half, half, I.foot, Y.plaza, v0 - 0.5, v0, stone);
  }

  // ── 기단: 넓은 네모 단과 난간벽, 선창 쪽의 큰 계단
  {
    const h = P.half, y0 = Y.plaza, y1 = Y.terrace, sw = P.stair.width / 2;
    k.box(-h - 0.4, h + 0.4, y0 - 0.5, y0 + 0.8, -h - 0.4, h + 0.4, trim); // 밑단
    k.box(-h, h, y0, y1, -h, h, stone);
    k.box(-h - 0.25, h + 0.25, y1 - 0.5, y1, -h - 0.25, h + 0.25, trim); // 윗단 테
    const pw = P.wall, py = y1 + P.parapet;
    k.box(-h, h, y1, py, -h, -h + pw, stone);
    k.box(-h, -h + pw, y1, py, -h + pw, h, stone);
    k.box(h - pw, h, y1, py, -h + pw, h, stone);
    k.box(-h + pw, -sw - 0.8, y1, py, h - pw, h, stone);
    k.box(sw + 0.8, h - pw, y1, py, h - pw, h, stone);
    // 큰 계단: 디딤판과 양옆의 층진 옆벽
    const steps = Math.round(P.height / 0.1667), rise = P.height / steps, tread = P.stair.run / steps;
    for (let i = 0; i < steps - 1; i++) k.box(-sw, sw, y0, y1 - (i + 1) * rise, h + i * tread, h + (i + 1) * tread, stone);
    const parts = 4, len = P.stair.run / parts;
    for (let i = 0; i < parts; i++) {
      const topY = y1 - (i * len / P.stair.run) * P.height + 0.95;
      for (const s of [-1, 1]) k.box(s * sw, s * (sw + 0.8), y0, topY, h + i * len, h + (i + 1) * len, stone);
    }
    // 계단 머리 양옆의 받침돌과 화로(밤에 불빛)
    for (const s of [-1, 1]) {
      k.box(s * (sw + 0.8) - 0.9, s * (sw + 0.8) + 0.9, y1, y1 + 1.6, h - 1.8, h, trim);
      const g = new CylinderGeometry(0.55, 0.35, 0.7, 12);
      k.geo(g, at(s * (sw + 0.8), y1 + 1.95, h - 0.9), bronze);
      g.dispose();
      const f = new ConeGeometry(0.42, 0.9, 10);
      k.geo(f, at(s * (sw + 0.8), y1 + 2.7, h - 0.9), fire);
      f.dispose();
    }
  }

  // ── 첫째 단(네모): 위로 갈수록 조금 좁아지는 높은 몸통, 띠 장식과 좁은 창, 선창 쪽의 큰 문
  {
    const y0 = Y.terrace, y1 = Y.tier1, hAt = (yy) => T1.half0 + ((yy - y0) / (y1 - y0)) * (T1.half1 - T1.half0);
    const IN = T.inside ?? null; // 탑 안(비탈길)이 있으면 몸통을 비우고 앞면에 문 구멍을 내요
    const dz = T1.half0, dw = IN?.door.half ?? 2.3, dh = IN?.door.height ?? 6.4;
    // 네모 테(안이 빈 고리): 바깥 반 너비 a, 안쪽 반 너비 b. gap이 있으면 +v 변 가운데(문 자리)를 틔워요. b가 0이면 꽉 찬 판이에요.
    const frame = (a, b, ya, yb, lk, gap = 0) => {
      if (!(b > 0)) return k.box(-a, a, ya, yb, -a, a, lk);
      k.box(-a, a, ya, yb, -a, -b, lk);
      k.box(-a, -b, ya, yb, -b, b, lk);
      k.box(b, a, ya, yb, -b, b, lk);
      if (gap > 0) {
        k.box(-a, -gap, ya, yb, b, a, lk);
        k.box(gap, a, ya, yb, b, a, lk);
      } else k.box(-a, a, ya, yb, b, a, lk);
    };
    const hole = IN ? IN.wall + 0.3 : 0; // 테의 안쪽 가장자리(바깥벽 속에 숨어요)
    if (IN) {
      prism(4, T1.half0, T1.half1, y0, y1, (nx, ny, nz) => (ny > 0.5 || nz > 0.5 ? null : stone)); // 앞면과 윗면은 따로 만들어요
      // 앞면(+v): 기울어진 면 위에 문 구멍을 남기고 세 조각
      const P3 = (u, yy) => [u, yy, hAt(yy)], yd = y0 + dh;
      const quad = (A, B, C, D) => [...A, ...B, ...C, ...A, ...C, ...D];
      const f = new BufferGeometry();
      f.setAttribute('position', new BufferAttribute(new Float32Array([
        ...quad(P3(-hAt(y0), y0), P3(-dw, y0), P3(-dw, yd), P3(-hAt(yd), yd)),
        ...quad(P3(dw, y0), P3(hAt(y0), y0), P3(hAt(yd), yd), P3(dw, yd)),
        ...quad(P3(-hAt(yd), yd), P3(hAt(yd), yd), P3(hAt(y1), y1), P3(-hAt(y1), y1)),
      ]), 3));
      f.computeVertexNormals();
      k.geo(f, null, stone);
      f.dispose();
    } else prism(4, T1.half0, T1.half1, y0, y1, stone);
    frame(T1.half0 + 0.5, hole, y0, y0 + 1.2, trim, IN ? dw + 0.9 : 0); // 굽
    for (const f of [0.26, 0.52, 0.78]) {
      const yy = y0 + (y1 - y0) * f, hh = hAt(yy) + 0.22;
      frame(hh, hole, yy - 0.3, yy + 0.3, trim); // 띠
    }
    // 좁은 창(짙은 틈): 면마다 세 줄, 띠 사이마다 두 층
    const cols = [-0.5, 0, 0.5];
    for (let r = 0; r < 8; r++) {
      const yy = y0 + 9 + r * ((y1 - y0 - 14) / 7), hh = hAt(yy + 1.2) + 0.02;
      for (const c of cols) {
        const a = c * hAt(yy) * 1.1;
        if (r === 0 && c === 0) continue; // 문 위
        k.box(a - 0.35, a + 0.35, yy, yy + 2.3, hh - 0.25, hh + 0.05, dark);
        k.box(a - 0.35, a + 0.35, yy, yy + 2.3, -hh - 0.05, -hh + 0.25, dark);
        k.box(hh - 0.25, hh + 0.05, yy, yy + 2.3, a - 0.35, a + 0.35, dark);
        k.box(-hh - 0.05, -hh + 0.25, yy, yy + 2.3, a - 0.35, a + 0.35, dark);
      }
    }
    // 큰 문(선창 쪽): 돌 문틀과 박공. 안이 있으면 늘 열린 문간이고, 없으면 짙은 문짝으로 막아요.
    if (!IN) k.box(-dw, dw, y0, y0 + dh, dz - 0.4, dz + 0.12, dark);
    k.box(-dw - 0.9, -dw, y0, y0 + dh + 0.6, dz - 0.3, dz + 0.5, trim);
    k.box(dw, dw + 0.9, y0, y0 + dh + 0.6, dz - 0.3, dz + 0.5, trim);
    k.box(-dw - 1.3, dw + 1.3, y0 + dh + 0.6, y0 + dh + 1.5, dz - 0.3, dz + 0.7, trim);
    const ped = flat(new CylinderGeometry(0.01, (dw + 1.3) / Math.cos(Math.PI / 4), 1.6, 4, 1, false, Math.PI / 4));
    k.geo(ped, new Matrix4().makeScale(1, 1, 0.16).premultiply(at(0, y0 + dh + 2.3, dz + 0.2)), trim);
    ped.dispose();
    // 머리: 내민 돌림띠, 전망 마당의 난간벽, 네 귀의 뾰족 돌기둥
    const hh = T1.half1 + 0.9;
    frame(hh, hole, y1 - 0.9, y1, trim);
    const pr = hh - 0.05, pt = 0.5, ph = 1.15;
    k.box(-pr, pr, y1, y1 + ph, -pr, -pr + pt, stone);
    k.box(-pr, pr, y1, y1 + ph, pr - pt, pr, stone);
    k.box(-pr, -pr + pt, y1, y1 + ph, -pr + pt, pr - pt, stone);
    k.box(pr - pt, pr, y1, y1 + ph, -pr + pt, pr - pt, stone);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      k.box(sx * pr - 0.8, sx * pr + 0.8, y1, y1 + 2.0, sz * pr - 0.8, sz * pr + 0.8, trim);
      const g = flat(new CylinderGeometry(0.05, 0.75 / Math.cos(Math.PI / 4), 3.6, 4, 1, false, Math.PI / 4));
      k.geo(g, at(sx * pr, y1 + 3.8, sz * pr), trim);
      g.dispose();
    }
  }

  // ── 탑 안(첫째 단): 가운데 돌기둥을 감아 오르는 비탈길. 바깥 햇빛을 받지 않고 횃불과 문으로 드는 빛만 받아요.
  const torches = []; // 횃불 자리(섬 좌표 [u, 높이, v])
  if (T.inside) {
    const IN = T.inside, y0 = Y.terrace, y1 = Y.tier1, W = IN.wall, C = IN.core, th = IN.slab, top = y1 - 0.4, mid = (C + W) / 2;
    const dw = IN.door.half, dh = IN.door.height, rise = (y1 - y0) / IN.runs, H1 = T1.half1;
    const inStone = look(MAT.stone, T.stone, true), inFire = look(MAT.lamp, 0xffdba6, true), inBronze = look(MAT.metal, 0x7b6a45, true);
    const vAt = (yy) => T1.half0 + ((yy - y0) / (y1 - y0)) * (T1.half1 - T1.half0);
    // 바깥벽의 안쪽 면(얇은 판)과 가운데 돌기둥
    k.box(W, W + 0.3, y0, top, -W - 0.3, W + 0.3, inStone);
    k.box(-W - 0.3, -W, y0, top, -W - 0.3, W + 0.3, inStone);
    k.box(-W, W, y0, top, -W - 0.3, -W, inStone);
    k.wall('x', W, -1, -W, W, y0, top, 0.3, [{ a0: -dw, a1: dw, y0, y1: y0 + dh }], inStone);
    k.box(-C, C, y0, top, -C, C, inStone);
    // 문간: 두꺼운 벽을 지나는 통로의 옆면과 윗면
    const vEnd = vAt(y0 + dh + 0.6) - 0.02;
    k.box(-dw - 0.6, -dw, y0, y0 + dh + 0.6, W, vEnd, inStone);
    k.box(dw, dw + 0.6, y0, y0 + dh + 0.6, W, vEnd, inStone);
    k.box(-dw, dw, y0 + dh, y0 + dh + 0.6, W, vEnd, inStone);
    // 안쪽 바닥(기단 윗면 바로 위에 한 겹): 들머리 방과 문간
    const floorOnly = (nx, ny) => (ny > 0.5 ? inStone : null);
    k.box(-W, W, y0, y0 + 0.02, C, W, floorOnly);
    k.box(-dw, dw, y0, y0 + 0.02, W, T1.half0 - 0.05, floorOnly);
    // 들머리 방의 −u 끝: 그 너머(비탈 밑의 빈 곳)는 막아요.
    k.box(-W, -C, y0, y0 + 3 * rise - th, C - 0.3, C, inStone);
    // 비탈 판(길을 따라 기울인 상자)과 모서리 참
    const shear = new Matrix4();
    const ramp = (side, ya, yb) => {
      const L = 2 * C, w = W - C, alongX = side === 1 || side === 3, dir = side < 2 ? -1 : 1; // 변 0·1은 좌표가 줄수록 올라가요
      const g = new BoxGeometry(alongX ? L : w, th, alongX ? w : L);
      shear.identity();
      shear.elements[alongX ? 1 : 9] = (dir * (yb - ya)) / L;
      g.applyMatrix4(shear);
      g.translate(side === 0 ? mid : side === 2 ? -mid : 0, (ya + yb) / 2 - th / 2, side === 1 ? -mid : side === 3 ? mid : 0);
      k.geo(g, null, inStone);
      g.dispose();
    };
    const CORNER = [[1, -1], [-1, -1], [-1, 1], [1, 1]];
    const hT = IN.torch.height;
    for (let i = 1; i <= IN.runs; i++) {
      const side = (i - 1) % 4, ya = y0 + (i - 1) * rise, yb = ya + rise, [su, sv] = CORNER[side];
      ramp(side, ya, yb);
      // 비탈의 횃불(바깥벽 쪽)
      for (let j = 1; j <= IN.torch.perRun; j++) {
        const t = j / (IN.torch.perRun + 1), a = C - t * 2 * C, yy = ya + t * rise + hT;
        torches.push(side === 0 ? [W - 0.14, yy, a] : side === 1 ? [a, yy, -W + 0.14] : side === 2 ? [-W + 0.14, yy, -a] : [-a, yy, W - 0.14]);
      }
      if (i === IN.runs) break;
      k.box(Math.min(su * C, su * W), Math.max(su * C, su * W), yb - th, yb, Math.min(sv * C, sv * W), Math.max(sv * C, sv * W), inStone);
      torches.push([su * (W - 0.14), yb + hT, sv * (W - 1.2)]);
    }
    torches.push([-(dw + 1.6), y0 + hT + 0.6, W - 0.14], [dw + 1.6, y0 + hT + 0.6, W - 0.14], [-W + 0.14, y0 + hT, W - 1.4]); // 들머리 방
    for (const [u, yy, v] of torches) {
      // 벽에 박은 받침과 불 그릇, 불꽃. 벽 쪽으로 붙여요.
      const n = Math.abs(u) > Math.abs(v) ? [-Math.sign(u), 0] : [0, -Math.sign(v)];
      const bx = u + n[0] * 0.14, bz = v + n[1] * 0.14;
      k.box(Math.min(u, bx) - 0.04, Math.max(u, bx) + 0.04, yy - 0.2, yy - 0.12, Math.min(v, bz) - 0.04, Math.max(v, bz) + 0.04, inBronze);
      const bowl = new CylinderGeometry(0.15, 0.09, 0.16, 10);
      k.geo(bowl, at(bx, yy - 0.04, bz), inBronze);
      bowl.dispose();
      const flame = new ConeGeometry(0.11, 0.36, 8);
      k.geo(flame, at(bx, yy + 0.22, bz), inFire);
      flame.dispose();
    }
    // 지붕 판(전망 마당의 바닥이자 안의 천장): 마지막 비탈이 올라오는 자리는 길게 틔워요.
    const roofLook = (nx, ny) => (ny > 0.5 ? stone : inStone);
    k.box(-C, H1, top, y1, -H1, H1, roofLook);
    k.box(-H1, -W, top, y1, -H1, H1, roofLook);
    k.box(-W, -C, top, y1, -H1, IN.slot, roofLook);
    k.box(-W, -C, top, y1, C, H1, roofLook);
    // 구멍 둘레의 낮은 난간(올라오는 쪽 끝은 틔어 있어요)
    const rl = IN.rail, rh = IN.railHeight;
    k.box(-W - rl, -W, y1, y1 + rh, IN.slot - rl, C, stone);
    k.box(-W - rl, -C + rl, y1, y1 + rh, IN.slot - rl, IN.slot, stone);
    k.box(-C, -C + rl, y1, y1 + rh, IN.slot, C, stone);
  }

  // ── 둘째 단(팔각)
  {
    const y0 = Y.tier1, y1 = Y.tier2, rAt = (yy) => T2.r0 + ((yy - y0) / (y1 - y0)) * (T2.r1 - T2.r0);
    prism(8, T2.r0 + 0.5, T2.r0 + 0.5, y0, y0 + 1.0, trim); // 굽
    prism(8, T2.r0, T2.r1, y0, y1, stone);
    for (const f of [0.36, 0.7]) {
      const yy = y0 + (y1 - y0) * f;
      prism(8, rAt(yy) + 0.2, rAt(yy) + 0.2, yy - 0.28, yy + 0.28, trim);
    }
    for (let r = 0; r < 4; r++) {
      const yy = y0 + 5 + r * ((y1 - y0 - 10) / 3), rr = rAt(yy + 1) + 0.02;
      k.box(-0.3, 0.3, yy, yy + 2.0, rr - 0.25, rr + 0.05, dark);
      k.box(-0.3, 0.3, yy, yy + 2.0, -rr - 0.05, -rr + 0.25, dark);
      k.box(rr - 0.25, rr + 0.05, yy, yy + 2.0, -0.3, 0.3, dark);
      k.box(-rr - 0.05, -rr + 0.25, yy, yy + 2.0, -0.3, 0.3, dark);
    }
    prism(8, T2.r1 + 0.8, T2.r1 + 0.8, y1 - 0.8, y1, trim); // 돌림띠
    prism(8, T2.r1 + 0.75, T2.r1 + 0.75, y1, y1 + 1.0, stone); // 난간벽(안쪽은 셋째 단이 차지해요)
  }

  // ── 셋째 단(둥근 단)과 불 밝히는 정자, 뾰족 지붕, 꼭대기 장식
  {
    const y0 = Y.tier2, y1 = Y.tier3;
    drum(T3.r0 + 0.35, T3.r0 + 0.35, y0, y0 + 0.9, roundTrim);
    drum(T3.r0, T3.r1, y0, y1, round);
    drum(T3.r1 + 0.6, T3.r1 + 0.6, y1 - 0.6, y1, roundTrim);
    // 정자: 둥글게 선 기둥들 사이로 불빛이 사방으로 나가요.
    const fy0 = y1, fy1 = Y.lantern;
    drum(T3.r1 + 0.35, T3.r1 + 0.35, fy0, fy0 + 0.35, roundTrim);
    for (let i = 0; i < LN.columns; i++) {
      const a = (i / LN.columns) * TAU + TAU / (LN.columns * 2);
      const g = new CylinderGeometry(LN.column * 0.86, LN.column, fy1 - fy0 - 0.95, 10);
      k.geo(g, at(Math.cos(a) * LN.ring, (fy0 + 0.35 + fy1 - 0.6) / 2, Math.sin(a) * LN.ring), roundTrim);
      g.dispose();
    }
    drum(T3.r1 + 0.45, T3.r1 + 0.45, fy1 - 0.6, fy1, roundTrim); // 기둥 위 도리
    drum(1.75, 1.5, fy0 + 0.35, fy0 + 1.15, bronze, 16); // 화로
    drum(LN.fire, LN.fire * 0.55, fy0 + 1.15, fy0 + 1.15 + (fy1 - fy0) * 0.5, fire, 14); // 불
    const cone = new ConeGeometry(T3.r1 + 0.7, Y.cap - fy1, 28);
    k.geo(cone, at(0, (fy1 + Y.cap) / 2, 0), roof);
    cone.dispose();
    if (T.flag) {
      // 꼭대기 깃대: 받침 위에 가늘어지는 깃대와 금빛 깃봉
      const F = T.flag;
      drum(0.5, 0.38, Y.cap - 0.25, Y.poleBase, bronze, 12);
      drum(F.poleBase, F.poleTop, Y.poleBase, Y.poleTop, look(MAT.metal, 0xd9dcdf), 12);
      const knob = new SphereGeometry(F.knob, 14, 10);
      k.geo(knob, at(0, Y.poleTop + F.knob * 0.7, 0), look(MAT.metal, 0xc9a24a));
      knob.dispose();
    } else {
      // 꼭대기 장식: 받침 위의 둥근 구슬과 뾰족한 창끝
      drum(0.5, 0.38, Y.cap - 0.25, Y.cap + 0.7, bronze, 12);
      const spike = new ConeGeometry(0.3, Y.top - (Y.cap + 0.7), 10);
      k.geo(spike, at(0, (Y.cap + 0.7 + Y.top) / 2, 0), bronze);
      spike.dispose();
    }
  }

  const body = new Mesh(k.build(), shading.facade);
  body.name = 'lighthouse-body';
  body.userData.static = true;
  group.add(body);

  // ── 밤의 불빛: 꼭대기에서 두 갈래 빛이 천천히 돌고, 멀리서는 반짝이는 점으로 보여요.
  const lampY = Y.tier3 + T.lantern.height * 0.5;
  const beams = new Group();
  beams.position.y = lampY;
  beams.name = 'lighthouse-beams';
  const BM = T.beam;
  const beamMat = new MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0, blending: AdditiveBlending, depthWrite: false, side: DoubleSide, fog: false });
  {
    // 빛기둥 하나: 꼭짓점이 등에 있고 멀어질수록 넓어지며 옅어지는 원뿔(색을 꼭짓점마다 줘서 끝으로 갈수록 어둡게)
    const seg = 14, rows = 6, pos = [], col = [], idx = [];
    for (let r = 0; r <= rows; r++) {
      const t = r / rows, x = 1.2 + (BM.length - 1.2) * t, rad = 0.9 + (BM.radius - 0.9) * t, fade = (1 - t) ** 2.2;
      for (let s = 0; s <= seg; s++) {
        const a = (s / seg) * TAU;
        pos.push(x, Math.cos(a) * rad, Math.sin(a) * rad);
        col.push(1.0 * fade, 0.88 * fade, 0.62 * fade);
      }
    }
    for (let r = 0; r < rows; r++) for (let s = 0; s < seg; s++) {
      const a = r * (seg + 1) + s, b = a + seg + 1;
      idx.push(a, b, a + 1, a + 1, b, b + 1);
    }
    const g = new BufferGeometry();
    g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3));
    g.setAttribute('color', new BufferAttribute(new Float32Array(col), 3));
    g.setIndex(idx);
    for (const flip of [0, Math.PI]) {
      const m = new Mesh(g, beamMat);
      m.rotation.y = flip;
      m.frustumCulled = false;
      m.renderOrder = 3;
      beams.add(m);
    }
  }
  beams.visible = false;
  group.add(beams);

  let glow = null;
  if (typeof document !== 'undefined') {
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const g2 = c.getContext('2d');
    const grad = g2.createRadialGradient(32, 32, 0, 32, 32, 32);
    grad.addColorStop(0, 'rgba(255,244,214,1)');
    grad.addColorStop(0.18, 'rgba(255,214,140,0.85)');
    grad.addColorStop(0.5, 'rgba(255,170,80,0.22)');
    grad.addColorStop(1, 'rgba(255,150,60,0)');
    g2.fillStyle = grad;
    g2.fillRect(0, 0, 64, 64);
    const map = new CanvasTexture(c);
    glow = new Sprite(new SpriteMaterial({ map, transparent: true, opacity: 0, blending: AdditiveBlending, depthWrite: false, sizeAttenuation: false, fog: false }));
    glow.position.y = lampY;
    glow.scale.setScalar(0.045);
    glow.renderOrder = 4;
    glow.visible = false;
    glow.name = 'lighthouse-glow';
    group.add(glow);
  }

  const lampWorld = new Vector3(site.x, water + lampY, site.z);

  // ── 꼭대기 태극기. 남산 태극기처럼 늘 동쪽으로 날려요(섬이 돌아앉은 만큼 되돌려 놓아요). 밤에는 아래 정자의 불빛을 받아요.
  let flag = null;
  if (T.flag) {
    const F = T.flag;
    flag = createFlagCloth(shading, { width: F.width, height: F.height, gain: F.gain, floodAt: lampWorld, segments: [48, 28] });
    flag.mesh.name = 'lighthouse-flag';
    const holder = new Group();
    holder.position.set(0, Y.flagTop, 0);
    holder.rotation.y = -plan.yaw;
    flag.mesh.position.set(F.poleTop + 0.06, 0, 0);
    holder.add(flag.mesh);
    group.add(holder);
  }

  let angle = 0;
  function update(dt) {
    flag?.update(ctx.weather?.windSpeed);
    const on = shading.facade.uniforms.uLampOn?.value ?? 0;
    angle = (angle + (dt * TAU) / BM.period) % TAU;
    beams.rotation.y = angle;
    beams.visible = on > 0.02;
    beamMat.opacity = on * BM.strength;
    if (glow) {
      glow.visible = on > 0.02;
      // 빛줄기가 보는 사람 쪽을 스칠 때 번쩍여요.
      const c = ctx.camera.position;
      const toCam = Math.atan2(-(c.z - lampWorld.z), c.x - lampWorld.x) - plan.yaw; // 묶음 안에서의 방향
      const diff = Math.abs(Math.atan2(Math.sin(2 * (toCam - angle)), Math.cos(2 * (toCam - angle)))) / 2; // 두 갈래라 반 바퀴마다
      const flash = Math.exp(-((diff / 0.16) ** 2));
      glow.material.opacity = on * (0.5 + 0.5 * flash);
      glow.scale.setScalar(0.03 + 0.03 * flash);
    }
  }

  const standAt = (x, z) => {
    if (Math.hypot(x - site.x, z - site.z) > plan.reach) return -Infinity;
    const [u, v] = plan.toLocal(x, z);
    const h = plan.heightAt(u, v);
    return Number.isFinite(h) ? water + h : -Infinity;
  };
  const blocks = (x, z) => {
    if (Math.hypot(x - site.x, z - site.z) > plan.reach) return false;
    const [u, v] = plan.toLocal(x, z);
    return plan.blocksLocal(u, v);
  };
  const api = {
    name: T.name, site, water, plan, height: Y.top, top: water + Y.top, lamp: [lampWorld.x, lampWorld.y, lampWorld.z],
    flag: T.flag ? { width: T.flag.width, height: T.flag.height, top: water + Y.flagTop, poleTop: water + Y.poleTop } : null,
    standAt, blocks, quay: plan.quay, beam: () => ({ angle, on: beams.visible, opacity: beamMat.opacity }),
  };
  // 계단 머리 두 화로의 불빛(가까이 가면 돌을 따뜻하게 비춰요)
  const lamps = [-1, 1].map((s) => {
    const [x, z] = plan.toWorld(s * (P.stair.width / 2 + 0.8), P.half - 0.9);
    return { x, y: water + Y.terrace + 2.9, z, radius: 16, color: [1.5, 0.95, 0.5] };
  });
  // 탑 안의 횃불(낮에도 타요)
  const IN = T.inside ?? null;
  if (IN) {
    for (const [u, yy, v] of torches) {
      const [x, z] = plan.toWorld(u * 0.97, v * 0.97);
      lamps.push({ x, y: water + yy + 0.3, z, radius: IN.torch.radius, color: IN.torch.color, inside: true });
    }
  }
  // 큰 문으로 드는 하늘빛: 계단실 창처럼 문을 하늘빛 판으로 봐요(가깝고 마주 보는 면일수록 밝아요).
  const windows = [];
  if (IN) {
    const [wx, wz] = plan.toWorld(0, T1.half0 - 0.3);
    windows.push({ x: wx, y: water + Y.terrace + IN.door.height / 2, z: wz, area: 2 * IN.door.half * IN.door.height, normal: [-plan.q[0], 0, -plan.q[1]], open: IN.daylight });
  }
  // 탑 안의 디딤면(층이 겹쳐요): 충돌 계산이 발 높이에 맞는 것을 골라 디뎌요.
  const span = T1.half0 * Math.SQRT2 + 2;
  const surfaces = plan.levels.map((s) => ({
    x0: site.x - span, x1: site.x + span, z0: site.z - span, z1: site.z + span,
    h: (x, z) => {
      const [u, v] = plan.toLocal(x, z), y = s.h(u, v);
      return Number.isFinite(y) ? water + y : -Infinity;
    },
  }));
  return {
    object3d: group, update, standAt, blocks, onIsland: (x, z) => Number.isFinite(standAt(x, z)), lamps, surfaces, windows,
    near: (x, z) => Math.hypot(x - site.x, z - site.z) <= plan.reach,
    footprint: plan.footprint, center: [site.x, site.z],
    mooring: { x: plan.quay.centre[0], z: plan.quay.centre[1], r: Math.max(Q.width, Q.length) / 2 + (T.moor ?? 12) },
    api,
  };
}
