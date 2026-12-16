// 등대(2026-12-16, 사용자: 「파로스의 등대 느낌으로 시야가 잘 가려지지 않게 한강 가운데 섬처럼」·
// 「거대 타워처럼(알랙산드리아 등대와 유사하게)」, 높이 120 m).
// 강 한가운데의 돌섬 위에 네모 기단을 놓고, 네모 단 → 팔각 단 → 둥근 단 → 불 밝히는 정자를 차례로 쌓았어요.
// 섬의 거주지 쪽에는 배를 대는 돌 선창이 있고, 계단으로 마당에 올라 큰 계단으로 기단 위까지 걸어 올라가요.
// 밤에는 꼭대기의 불이 켜지고 두 갈래 빛이 천천히 돌아요. 숫자는 src/layout.js의 OUTSIDE.lighthouse에 있어요.
// 모두 코드로 만든 모양이에요(내려받은 모형·그림 없음).
import {
  AdditiveBlending, BufferAttribute, BufferGeometry, CanvasTexture, Color, ConeGeometry, CylinderGeometry, DoubleSide, Group, Matrix4, Mesh,
  MeshBasicMaterial, Sprite, SpriteMaterial, Vector3,
} from 'three';
import { createBlocks, look, MAT } from './blocks.js';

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
  return {
    site, q: [qx, qz], yaw: Math.atan2(qx, qz), toLocal, toWorld, outline, reach, y, heightAt, blocksLocal,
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
    prism(4, T1.half0, T1.half1, y0, y1, stone);
    k.box(-T1.half0 - 0.5, T1.half0 + 0.5, y0, y0 + 1.2, -T1.half0 - 0.5, T1.half0 + 0.5, trim); // 굽
    for (const f of [0.26, 0.52, 0.78]) {
      const yy = y0 + (y1 - y0) * f, hh = hAt(yy) + 0.22;
      k.box(-hh, hh, yy - 0.3, yy + 0.3, -hh, hh, trim); // 띠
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
    // 큰 문(선창 쪽): 돌 문틀과 박공, 짙은 문짝
    const dz = T1.half0, dw = 2.3, dh = 6.4;
    k.box(-dw, dw, y0, y0 + dh, dz - 0.4, dz + 0.12, dark);
    k.box(-dw - 0.9, -dw, y0, y0 + dh + 0.6, dz - 0.3, dz + 0.5, trim);
    k.box(dw, dw + 0.9, y0, y0 + dh + 0.6, dz - 0.3, dz + 0.5, trim);
    k.box(-dw - 1.3, dw + 1.3, y0 + dh + 0.6, y0 + dh + 1.5, dz - 0.3, dz + 0.7, trim);
    const ped = flat(new CylinderGeometry(0.01, (dw + 1.3) / Math.cos(Math.PI / 4), 1.6, 4, 1, false, Math.PI / 4));
    k.geo(ped, new Matrix4().makeScale(1, 1, 0.16).premultiply(at(0, y0 + dh + 2.3, dz + 0.2)), trim);
    ped.dispose();
    // 머리: 내민 돌림띠, 전망 마당의 난간벽, 네 귀의 뾰족 돌기둥
    const hh = T1.half1 + 0.9;
    k.box(-hh, hh, y1 - 0.9, y1, -hh, hh, trim);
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
    // 꼭대기 장식: 받침 위의 둥근 구슬과 뾰족한 창끝
    drum(0.5, 0.38, Y.cap - 0.25, Y.cap + 0.7, bronze, 12);
    const spike = new ConeGeometry(0.3, Y.top - (Y.cap + 0.7), 10);
    k.geo(spike, at(0, (Y.cap + 0.7 + Y.top) / 2, 0), bronze);
    spike.dispose();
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
  let angle = 0;
  function update(dt) {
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
    standAt, blocks, quay: plan.quay, beam: () => ({ angle, on: beams.visible, opacity: beamMat.opacity }),
  };
  // 계단 머리 두 화로의 불빛(가까이 가면 돌을 따뜻하게 비춰요)
  const lamps = [-1, 1].map((s) => {
    const [x, z] = plan.toWorld(s * (P.stair.width / 2 + 0.8), P.half - 0.9);
    return { x, y: water + Y.terrace + 2.9, z, radius: 16, color: [1.5, 0.95, 0.5] };
  });
  return {
    object3d: group, update, standAt, blocks, onIsland: (x, z) => Number.isFinite(standAt(x, z)), lamps,
    near: (x, z) => Math.hypot(x - site.x, z - site.z) <= plan.reach,
    footprint: plan.footprint, center: [site.x, site.z],
    mooring: { x: plan.quay.centre[0], z: plan.quay.centre[1], r: Math.max(Q.width, Q.length) / 2 + (T.moor ?? 12) },
    api,
  };
}
