// 건물 앞 한강의 작은 나무 잔교와 나룻배(2026-12-14, 사용자 요청 「배 타기」).
// 배를 누르면(손이 닿는 거리 안) 올라타서 앉고, 이동 막대·W/S로 노를 저어 나아가고 A/D로 돌아요.
// 노를 젓지 않으면 천천히 멈춰서 제자리에 떠 있어요(사용자가 고름). 한강 어디든 배 밑이 걸리지 않는 물에서 다니고,
// 화면에 그려진 물가에 닿으면 멈춰요. 잔교나 뭍 가까이에서 「내리기」로 내려요.
// 숫자는 src/layout.js의 OUTSIDE.ferry에 있어요.
import { BufferAttribute, BufferGeometry, CylinderGeometry, Group, Matrix4, Mesh, Object3D, Quaternion, Vector3 } from 'three';
import { createBlocks, look, MAT } from './blocks.js';
import { hullGeometry } from './pier.js';
import { createWake } from './wake.js';
import { createStamina } from './stamina.js';

// 나무 빛깔(무늬 없이 칠만 해요. 배는 움직여서, 땅에 붙은 무늬를 쓰면 무늬가 미끄러져 보여요)
const PLAIN = MAT.metal;
const HULL = 0x5f4c39, RAIL = 0x6e5944, THWART = 0x7a6650, FLOOR = 0x6a5846, FLOOR2 = 0x73604c, OAR = 0x8a7458;
const DECK = 0x8b7860, POST = 0x4d4033, BEAM = 0x54463a, GRIP = 0x6b5640; // 손잡이는 손때가 묻어 조금 짙어요

/**
 * 화면에 그려진 땅 그물눈(src/outside/terrain.js의 polarGrid)에서 (x, z)의 높이와 물 깊이를 읽어요.
 * 둥근 격자라서 반지름과 각도로 칸을 바로 찾아요(배가 다니는 1 km 안에서도 한 번에 몇 개만 따져요).
 */
export function gridReader({ xs, zs, index, rings, segments, r0, radius, y, depth }) {
  const k = Math.log(radius / r0) / (rings - 1);
  const tri = (a, b, c, x, z) => {
    const x0 = xs[a], z0 = zs[a];
    const d = (zs[b] - zs[c]) * (x0 - xs[c]) + (xs[c] - xs[b]) * (z0 - zs[c]);
    if (Math.abs(d) < 1e-12) return null;
    const wa = ((zs[b] - zs[c]) * (x - xs[c]) + (xs[c] - xs[b]) * (z - zs[c])) / d;
    const wb = ((zs[c] - z0) * (x - xs[c]) + (x0 - xs[c]) * (z - zs[c])) / d;
    const wc = 1 - wa - wb;
    if (wa < -1e-6 || wb < -1e-6 || wc < -1e-6) return null;
    return { y: wa * y(a) + wb * y(b) + wc * y(c), depth: wa * depth(a) + wb * depth(b) + wc * depth(c) };
  };
  return (x, z) => {
    const r = Math.hypot(x, z);
    const ang = Math.atan2(z, x);
    const turn = (((ang / (Math.PI * 2)) % 1) + 1) % 1;
    if (r < r0) {
      const j = Math.floor(turn * segments);
      for (const jj of [j, j - 1, j + 1]) {
        const s = ((jj % segments) + segments) % segments;
        const hit = tri(0, 1 + ((s + 1) % segments), 1 + s, x, z);
        if (hit) return hit;
      }
      return null;
    }
    const i0 = Math.floor(Math.log(r / r0) / k);
    for (const i of [i0, i0 - 1, i0 + 1]) {
      if (i < 0 || i >= rings - 1) continue;
      const a = 1 + i * segments, b = a + segments;
      const j0 = Math.floor(turn * segments - (i % 2) * 0.5);
      for (const jj of [j0, j0 - 1, j0 + 1]) {
        const j = ((jj % segments) + segments) % segments, j1 = (j + 1) % segments;
        const hit = tri(a + j, a + j1, b + j, x, z) || tri(a + j1, b + j1, b + j, x, z);
        if (hit) return hit;
      }
    }
    return null;
  };
}

/**
 * @param {object} opts
 * @param {(x:number,z:number)=>number} opts.terrainAt 땅(물이면 물낯)의 높이
 * @param {(x:number,z:number)=>number} opts.waterAt 물낯 높이
 * @param {(x:number,z:number)=>boolean} opts.wetAt 지형 모형에서 물인지
 * @param {(x:number,z:number)=>({y:number,depth:number}|null)} opts.read 화면에 그려진 땅에서 읽기
 */
export function createFerry(ctx, { material, foam, terrainAt, waterAt: modelWater, wetAt, read }) {
  // 배와 물결 자국은 화면에 그려진 물낯에 떠요. 멀리서는 땅 격자 칸이 커서, 물가 가까이의 그려진 물낯이
  // 지형 모형의 물보다 높거나 낮을 수 있어요(여의도 앞에서 0.5 m쯤). 모형에 띄우면 배가 잠겨 보였어요.
  const waterAt = (x, z) => {
    const r = read(x, z);
    return r && r.depth < 0 ? r.y : modelWater(x, z);
  };
  const F = ctx.layout.OUTSIDE.ferry;
  if (!F) return null;
  const W = F.width, x0 = F.x - W / 2, x1 = F.x + W / 2;
  const zRoot = F.root, zEnd = F.root + F.length;
  const B0 = F.boat;

  // ── 잔교: 뿌리의 땅보다 조금 높게, 끝까지 같은 높이로 깔아요(뿌리에서 걸어 올라설 수 있게 턱이 낮아요).
  let deckTop = -Infinity;
  for (const x of [x0, F.x, x1]) deckTop = Math.max(deckTop, terrainAt(x, zRoot) + 0.04);
  const water0 = waterAt(F.x, zEnd);
  deckTop = Math.max(deckTop, water0 + 0.5);
  const k = createBlocks();
  const plain = (c) => look(PLAIN, c);
  const bedAt = (x, z) => (wetAt(x, z) ? waterAt(x, z) - 1.6 : terrainAt(x, z) - 0.3); // 물속이면 강바닥까지
  // 기둥: 2.4 m마다 양쪽에 한 쌍. 끝 기둥은 배를 매게 조금 높아요.
  const posts = [];
  for (let z = zRoot + 0.3; z <= zEnd - 0.1; z += F.postEvery) posts.push(z);
  posts.push(zEnd - 0.12);
  posts.forEach((z, i) => {
    const last = i === posts.length - 1;
    for (const x of [x0 + 0.08, x1 - 0.08]) {
      k.box(x - 0.07, x + 0.07, bedAt(x, z), deckTop + (last ? 0.5 : -0.05), z - 0.07, z + 0.07, plain(POST));
    }
    k.box(x0, x1, deckTop - 0.24, deckTop - 0.1, z - 0.07, z + 0.07, plain(BEAM)); // 기둥머리를 가로지르는 들보
  });
  for (const x of [x0 + 0.22, x1 - 0.22]) k.box(x - 0.05, x + 0.05, deckTop - 0.18, deckTop - 0.04, zRoot, zEnd, plain(BEAM)); // 세로 들보
  // 깔판: 폭 20 cm 널을 2.5 cm 틈을 두고 가로로 깔아요. 널마다 바랜 정도가 조금씩 달라요.
  for (let z = zRoot + 0.02, n = 0; z + 0.2 <= zEnd + 1e-6; z += 0.225, n++) {
    const fade = 0.88 + 0.24 * ((Math.sin(n * 12.9898) * 43758.5453) % 1 + 1) % 1;
    const c = look(PLAIN, DECK);
    c.color.multiplyScalar(fade);
    k.box(x0 - 0.02, x1 + 0.02, deckTop - 0.04, deckTop, z, z + 0.2, c);
  }
  // 잔교 끝 등불: 배를 대는 쪽 맞은편 끝 기둥 위에 작은 등을 달아요(밤에 잔교와 배가 검게만 보여서 2026-12-16에 넣음).
  // 해가 지면 건물 처마 등과 함께 켜져요. 빛은 건물 겉과 같은 방식으로 잔교 널과 배를 비춰요.
  const lampX = B0.side >= 0 ? x0 + 0.08 : x1 - 0.08, lampZ = zEnd - 0.12, lampY = deckTop + 0.5;
  k.box(lampX - 0.05, lampX + 0.05, lampY, lampY + 0.11, lampZ - 0.05, lampZ + 0.05, look(MAT.lamp, 0xffe2b0));
  k.box(lampX - 0.08, lampX + 0.08, lampY + 0.11, lampY + 0.135, lampZ - 0.08, lampZ + 0.08, plain(0x2b2a28));
  const pierLamp = { x: lampX, y: lampY + 0.06, z: lampZ, radius: 6.5, color: [1.25, 0.9, 0.52], inside: false };
  const pier = new Mesh(k.build(), material);
  pier.name = 'outside-ferry-pier';
  pier.userData.static = true;

  // ── 나룻배: 길이 방향이 +X인 모양을 만들어 두고, 통째로 돌려 놓아요. 물낯이 0이에요.
  const B = F.boat;
  const hull = hullGeometry(B.length, B.beam, B.depth);
  const lift = -B.sink; // 몸통 밑을 물에 조금 잠기게
  const bk = createBlocks();
  const hm = new Matrix4().makeTranslation(0, lift, 0);
  bk.geo(hull.geometry, hm, plain(HULL));
  // 뱃전 위 테두리
  for (let i = 0; i < hull.sec.length - 1; i++) {
    for (const j of [0, 3]) {
      const a = new Vector3(...hull.sec[i][j]).setY(hull.sec[i][j][1] + lift + 0.02);
      const b = new Vector3(...hull.sec[i + 1][j]).setY(hull.sec[i + 1][j][1] + lift + 0.02);
      bk.bar(a, b, 0.07, 0.05, plain(RAIL));
    }
  }
  const halfW = (t) => (B.beam / 2) * (1 - 0.42 * Math.abs(t) ** 3);
  const seatY = B.depth - 0.12 + lift;
  // 가로 앉을깨 두 개(사람이 앉는 것은 고물 쪽)
  for (const t of [F.seat.t, 0.45]) {
    const w = halfW(t) - 0.04, x = (t * B.length) / 2;
    bk.box(x - 0.13, x + 0.13, seatY - 0.04, seatY, -w, w, plain(THWART));
  }
  // 바닥 널: 몸통 안쪽을 꼭 맞게 덮어서 배 안으로 물낯이 비치지 않게 해요.
  // 배가 출렁이고(3 cm) 옆·앞뒤로 기울어도(1.5 cm, 3.5 cm) 물낯이 올라오지 않는 높이(물낯 위 8 cm)에 깔고,
  // 몸통 바닥이 그보다 높아지는 이물·고물 끝까지 이어요. 널 다섯 장은 색을 조금씩 달리해요.
  {
    const floorY = 0.08;
    const at = (i) => { const S = hull.sec[i]; return { x: S[0][0], yb: S[1][1] + lift, ys: S[0][1] + lift, wb: S[2][2], w: S[3][2] }; };
    const lerp = (a, b, f) => ({ x: a.x + (b.x - a.x) * f, yb: a.yb + (b.yb - a.yb) * f, ys: a.ys + (b.ys - a.ys) * f, wb: a.wb + (b.wb - a.wb) * f, w: a.w + (b.w - a.w) * f });
    const half = (q) => (q.wb + ((q.w - q.wb) * (floorY - q.yb)) / (q.ys - q.yb)) - 0.008; // 그 높이에서 몸통 안쪽 반폭
    const pts = [];
    for (let i = 0; i < hull.sec.length - 1; i++) {
      const a = at(i), b = at(i + 1);
      for (let k = 0; k < 4; k++) {
        const q = lerp(a, b, k / 4), r = lerp(a, b, (k + 1) / 4);
        if (q.yb <= floorY) pts.push(q);
        if ((q.yb <= floorY) !== (r.yb <= floorY)) pts.push(lerp(q, r, (floorY - q.yb) / (r.yb - q.yb))); // 몸통 바닥과 만나는 곳
      }
    }
    const last = at(hull.sec.length - 1);
    if (last.yb <= floorY) pts.push(last);
    const planks = 5;
    for (let j = 0; j < planks; j++) {
      const s0 = -1 + (2 * j) / planks, s1 = -1 + (2 * (j + 1)) / planks;
      const pos = [];
      for (let k = 0; k < pts.length - 1; k++) {
        const p = pts[k], q = pts[k + 1];
        if (q.x - p.x < 1e-5) continue;
        const hp = Math.max(0, half(p)), hq = Math.max(0, half(q));
        const A = [p.x, floorY, s0 * hp], Bv = [p.x, floorY, s1 * hp], Cv = [q.x, floorY, s1 * hq], Dv = [q.x, floorY, s0 * hq];
        pos.push(...A, ...Bv, ...Cv, ...A, ...Cv, ...Dv);
      }
      const g = new BufferGeometry();
      g.setAttribute('position', new BufferAttribute(new Float32Array(pos), 3));
      g.setAttribute('normal', new BufferAttribute(new Float32Array(pos.length).map((_, i) => (i % 3 === 1 ? 1 : 0)), 3));
      bk.geo(g, null, plain(j % 2 ? FLOOR2 : FLOOR));
      g.dispose();
    }
  }
  // 노걸이(놋좆): 양쪽 뱃전
  const lockT = F.seat.t + 0.12, lockX = (lockT * B.length) / 2, lockY = B.depth + lift + 0.05;
  for (const s of [-1, 1]) bk.box(lockX - 0.04, lockX + 0.04, lockY - 0.05, lockY + 0.13, s * halfW(lockT) - 0.04, s * halfW(lockT) + 0.04, plain(POST));
  // 뱃머리 횃불(2026-12-16, 사용자: 「뱃머리에 조그만 횟불 배치」): 이물 끝 바로 뒤에 짧은 나무 자루를 세우고
  // 쇠 받침에 불을 붙여 둬요. 눈높이보다 낮아서 앞을 가리지 않아요. 불꽃은 따로 만들어 일렁이게 해요.
  const bowLamp = new Vector3(B.length / 2 - 0.17, B.depth + lift + 0.44, 0);
  bk.box(bowLamp.x - 0.016, bowLamp.x + 0.016, B.depth + lift - 0.1, bowLamp.y - 0.05, -0.016, 0.016, plain(0x4d4033));
  bk.box(bowLamp.x - 0.035, bowLamp.x + 0.035, bowLamp.y - 0.05, bowLamp.y - 0.015, -0.035, 0.035, plain(0x2b2a28));
  const TORCH = [1.3, 0.78, 0.36]; // 불빛(주황)
  const boatLamp = { x: 0, y: 0, z: 0, radius: 5, color: [...TORCH], inside: false, live: true };
  const hullMesh = new Mesh(bk.build(), material);
  const flame = (() => {
    const fk = createBlocks();
    // 불꽃: 겉(주황)과 속(밝은 노랑) 두 겹의 뾰족한 꼴. 등 재질의 '안쪽' 값으로 낮에도 타는 것처럼 빛나요.
    const outer = new CylinderGeometry(0.004, 0.034, 0.13, 7);
    fk.geo(outer, new Matrix4().makeTranslation(0, 0.065, 0), look(MAT.lamp, 0xff8a2a, true));
    const inner = new CylinderGeometry(0.003, 0.02, 0.085, 6);
    fk.geo(inner, new Matrix4().makeTranslation(0, 0.05, 0), look(MAT.lamp, 0xffd27a, true));
    outer.dispose(); inner.dispose();
    const m = new Mesh(fk.build(), material);
    m.position.set(bowLamp.x, bowLamp.y - 0.018, 0);
    m.name = 'outside-ferry-torch';
    return m;
  })();

  // 노: 노걸이를 축으로 휘저어요. 곧은 막대 하나가 축을 지나 바깥(s 쪽)으로 뻗고, 끝의 날이 물에 닿게
  // 아래로 기울어요. 안쪽 끝은 둥근 손잡이이고, 손이 그 자리를 쥐어요(src/character/reach.js). 손잡이는
  // 앉은 사람의 무릎 위로 지나가고, 손 조금 안쪽에서 끝나요(무릎을 뚫지 않게).
  const SLOPE = 0.39; // 바깥으로 1 m 가면 내려가는 높이(m)
  const onOar = (s, u, dy = 0) => new Vector3(0, -SLOPE * u + dy, s * u); // u: 축에서 바깥으로 잰 거리(안쪽은 -)
  const oars = [-1, 1].map((s) => {
    const ok = createBlocks();
    ok.bar(onOar(s, -0.35), onOar(s, 1.5), 0.042, 0.042, plain(OAR));
    ok.bar(onOar(s, 1.08), onOar(s, 1.62), 0.15, 0.022, plain(OAR));
    // 손잡이: 둥근 자루(지름 3.6 cm)
    const a = onOar(s, -0.5), b = onOar(s, -0.33);
    const cyl = new CylinderGeometry(0.018, 0.018, a.distanceTo(b), 10);
    const turn = new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), b.clone().sub(a).normalize());
    ok.geo(cyl, new Matrix4().compose(a.clone().add(b).multiplyScalar(0.5), turn, new Vector3(1, 1, 1)), plain(GRIP));
    const m = new Mesh(ok.build(), material);
    const pivot = new Group();
    pivot.position.set(lockX, lockY + 0.12, s * halfW(lockT));
    pivot.add(m);
    const tip = new Object3D(); // 노 날 끝(물에 들어가는지 봐요)
    tip.position.copy(onOar(s, 1.62));
    const grip = new Object3D(); // 손이 쥐는 자리(손잡이 가운데)
    grip.position.copy(onOar(s, -0.42));
    m.add(tip, grip);
    // 손잡이가 뻗은 쪽(안쪽을 향해요), 노 막대 자리에서
    const axis = onOar(s, -1).sub(onOar(s, 0)).normalize();
    return { s, pivot, mesh: m, tip, grip, axis, at: new Vector3() };
  });

  // 물결: 몸통이 물에 잠긴 곳(물낯 0 아래)의 길이와 폭을 알려 줘요.
  const waterline = [];
  for (let i = 0; i < hull.sec.length; i++) {
    const S = hull.sec[i], yb = S[1][1] + lift, ys = S[0][1] + lift, wb = S[2][2], w = S[3][2], x = S[0][0];
    if (i > 0) {
      const P = hull.sec[i - 1], pyb = P[1][1] + lift;
      if ((pyb < 0) !== (yb < 0)) { const f = pyb / (pyb - yb); waterline.push([P[0][0] + (x - P[0][0]) * f, P[2][2] + (wb - P[2][2]) * f]); }
    }
    if (yb < 0) waterline.push([x, wb + ((w - wb) * -yb) / (ys - yb)]);
  }
  const wake = foam && waterline.length > 1 ? createWake({ material: foam, waterAt, waterline }) : null;

  const boat = new Group();
  boat.name = 'outside-ferry-boat';
  boat.add(hullMesh, flame, ...oars.map((o) => o.pivot));
  // 방 안 빛 계산(반사광·구석 그늘)에는 끼지 않아요. 누르기 광선은 닿아야 해서 바깥 묶음(noRaycast) 밖에 따로 둬요.
  boat.userData.skipGI = true;
  boat.userData.noAO = true;

  // ── 배의 자리와 움직임
  const state = {
    x: B.side >= 0 ? x1 + 0.12 + B.beam / 2 : x0 - 0.12 - B.beam / 2, // 잔교 옆에 바짝 대어 두었어요(깔판 끝에서 손이 닿게)
    z: B.at,
    heading: Math.PI, // 이물이 남쪽(강 쪽)을 봐요. 방향은 몸 방향(yaw)과 같은 꼴이에요(0이 북쪽, 늘면 왼쪽으로 돌아요).
    v: 0, w: 0, t: 0, phase: 0, row: 0, bob: 0, roll: 0, pitch: 0, riding: false, stow: 1,
    sprint: false, hard: 0, // 힘껏 젓는 중인지, 노 젓는 박자를 올리는 정도(0~1, 부드럽게 따라가요)
  };
  const SP = F.sprint ?? null;
  const stamina = SP ? createStamina(SP) : null;
  const home = { x: state.x, z: state.z, heading: state.heading };
  const fwd = (h) => [-Math.sin(h), -Math.cos(h)];
  const right = (h) => [Math.cos(h), -Math.sin(h)];

  // 다닐 수 있는 물: 지형 모형과 화면에 그려진 땅 모두 물이고, 배 밑이 걸리지 않을 만큼 깊어요.
  const navigable = (x, z) => {
    if (F.range && Math.hypot(x - F.x, z - zRoot) > F.range) return false;
    if (x > x0 - 0.06 && x < x1 + 0.06 && z > zRoot - 0.5 && z < zEnd + 0.06) return false; // 잔교
    if (!wetAt(x, z)) return false;
    const r = read(x, z);
    return !!r && r.depth < -F.minDepth;
  };
  // 몸통 둘레의 몇 점(이물, 고물, 양 옆)이 모두 물 위여야 해요.
  const fits = (x, z, h) => {
    const [fx, fz] = fwd(h), [rx, rz] = right(h);
    const half = B.length / 2 - 0.15, side = B.beam / 2;
    for (const [u, v] of [[0, 0], [half, 0], [-half, 0], [0, side], [0, -side], [half * 0.6, side * 0.8], [half * 0.6, -side * 0.8], [-half * 0.6, side * 0.8], [-half * 0.6, -side * 0.8]]) {
      if (!navigable(x + fx * u + rx * v, z + fz * u + rz * v)) return false;
    }
    return true;
  };

  // 배 옆에서 내릴 수 있는 자리(잔교 깔판이나 뭍): 보는 쪽에 가까운 것부터.
  const R = ctx.layout.PLAYER.radius;
  function landings(viewYaw) {
    const out = [];
    const col = ctx.collision;
    if (!col?.canStand) return out;
    const [fx, fz] = fwd(state.heading), [rx, rz] = right(state.heading);
    const water = waterAt(state.x, state.z);
    for (const u of [0, 0.35, -0.35, 0.7, -0.7]) {
      for (const s of [1, -1]) {
        for (let d = B.beam / 2 + 0.3; d <= B.beam / 2 + F.leave; d += 0.15) {
          const along = (u * B.length) / 2;
          const x = state.x + fx * along + rx * s * d, z = state.z + fz * along + rz * s * d;
          if (!col.canStand(x, z) || !col.isFree(x, z, R)) continue;
          const y = col.groundAt(x, z, Infinity);
          if (!(y < water + 1.4)) continue; // 너무 높은 둑은 못 올라가요
          const a = Math.atan2(-(x - state.x), -(z - state.z));
          const off = Math.abs(Math.atan2(Math.sin(a - viewYaw), Math.cos(a - viewYaw)));
          out.push({ x, z, y, off });
          break;
        }
      }
    }
    // 이물 앞
    for (let d = B.length / 2 + 0.2; d <= B.length / 2 + F.leave; d += 0.15) {
      const x = state.x + fx * d, z = state.z + fz * d;
      if (!col.canStand(x, z) || !col.isFree(x, z, R)) continue;
      const y = col.groundAt(x, z, Infinity);
      if (y < water + 1.4) out.push({ x, z, y, off: Math.abs(Math.atan2(Math.sin(state.heading - viewYaw), Math.cos(state.heading - viewYaw))) });
      break;
    }
    return out.sort((p, q) => p.off - q.off);
  }

  const seatLocal = () => (F.seat.t * B.length) / 2;
  const seatPos = () => {
    const [fx, fz] = fwd(state.heading), s = seatLocal();
    return { x: state.x + fx * s, z: state.z + fz * s };
  };
  const eyeY = () => waterAt(state.x, state.z) + state.bob + seatY + F.seat.eye;

  let leaveCheck = 0, canLeave = false;
  function drive(dt, f, r, viewYaw, hard = false) {
    // 노 젓기: 앞으로는 빠르게, 뒤로는 느리게. 손을 떼면 물의 저항으로 천천히 멈춰요(떠내려가지 않아요).
    // 힘껏 젓기: 앞으로 저을 때만, 힘이 남아 있는 동안 빨라져요(다 쓰면 숨을 고를 때까지 보통 빠르기).
    state.sprint = stamina ? stamina.step(dt, hard && f > 0.3) : false;
    state.hard += ((state.sprint ? 1 : 0) - state.hard) * (1 - Math.exp(-dt * 4));
    const target = f > 0 ? f * (state.sprint ? SP.speed : F.speed) : f * F.back;
    state.v += (target - state.v) * (1 - Math.exp(-dt * (f ? (state.sprint ? 1.3 : 0.9) : 0.6)));
    if (!f && Math.abs(state.v) < 0.01) state.v = 0;
    // 돌기: 한쪽 노만 저어 제자리에서도 돌 수 있어요. 오른쪽(D)이면 시계 방향(방향 값이 줄어요).
    const wt = -r * F.turn;
    state.w += (wt - state.w) * (1 - Math.exp(-dt * (r ? 2.2 : 3.5)));
    if (!r && Math.abs(state.w) < 1e-3) state.w = 0;
    let dYaw = 0;
    const dist = Math.abs(state.v * dt);
    const steps = Math.max(1, Math.ceil(dist / 0.1));
    for (let i = 0; i < steps; i++) {
      const h = state.heading + (state.w * dt) / steps;
      const [fx, fz] = fwd(h);
      const nx = state.x + (fx * state.v * dt) / steps, nz = state.z + (fz * state.v * dt) / steps;
      if (fits(nx, nz, h)) {
        dYaw += h - state.heading;
        state.x = nx; state.z = nz; state.heading = h;
      } else if (fits(state.x, state.z, h)) {
        dYaw += h - state.heading;
        state.heading = h;
        state.v *= 0.3; // 물가나 잔교에 닿으면 멈춰요
      } else {
        // 잔교나 물가에 붙어 돌지 못하면 노로 밀어내듯 배를 조금 비켜 가며 돌아요.
        const push = Math.max(0.006, (Math.abs(state.w) * dt * 2.4) / steps);
        const [rx, rz] = right(h);
        let moved = false;
        for (const [a, b] of [[rx, rz], [-rx, -rz], [-fx, -fz], [fx, fz]]) {
          const px = state.x + a * push, pz = state.z + b * push;
          if (r && fits(px, pz, h)) { // 돌기 키를 누르고 있을 때만 밀어내요
            dYaw += h - state.heading;
            state.x = px; state.z = pz; state.heading = h;
            state.v *= 0.3;
            moved = true;
            break;
          }
        }
        if (!moved) {
          state.v = 0;
          state.w = 0;
          break;
        }
      }
    }
    leaveCheck -= dt;
    if (leaveCheck <= 0) {
      leaveCheck = 0.25;
      canLeave = landings(viewYaw).length > 0;
    }
    const p = seatPos();
    // 몸은 가로 널빤지에 이물 쪽을 보고 앉은 그대로예요(2026-12-15, 사용자 요청 「몸 전체가 아니라 머리만」).
    // 둘러보면 고개가 먼저 돌고, 더 뒤를 보면 윗몸이 따라 비틀려요(다리와 엉덩이는 그대로, src/character/self.js).
    return {
      x: p.x, z: p.z, eyeY: eyeY(), roll: state.roll * 0.7, bodyYaw: state.heading, seatFixed: true, dYaw, canStand: canLeave,
      sprint: stamina ? { on: state.sprint, value: stamina.value, tired: stamina.tired } : null,
    };
  }

  function board() {
    const player = ctx.player;
    if (!player || player.resting) return;
    state.riding = true;
    state.v = state.w = 0;
    canLeave = landings(player.getPose().yaw).length > 0;
    const p = seatPos();
    player.sit({
      x: p.x, z: p.z, eyeY: eyeY(),
      bodyYaw: state.heading,
      canStand: canLeave,
      standText: '내리기',
      moveText: '노 젓기',
      drive,
      standAt: (yaw) => landings(yaw),
      onStand() { state.riding = false; state.v = state.w = 0; },
    });
  }

  ctx.interact?.add(boat, {
    id: 'ferry-boat',
    label: () => (ctx.player?.resting ? null : '배에 타기'),
    onUse: board,
  });

  // ── 매 장면: 물결에 흔들리고, 노를 저으면 노가 움직여요.
  const lampAt = new Vector3();
  function place() {
    boat.position.set(state.x, waterAt(state.x, state.z) + state.bob, state.z);
    lampAt.copy(bowLamp).applyEuler(boat.rotation).add(boat.position); // 등불 빛의 자리(지난 장면의 기울기를 써도 티가 안 나요)
    boatLamp.x = lampAt.x; boatLamp.y = lampAt.y; boatLamp.z = lampAt.z;
    boat.rotation.set(state.roll, state.heading + Math.PI / 2, state.pitch, 'YXZ'); // 몸통의 X가 이물 쪽이라 X축으로 좌우로, Z축으로 앞뒤로 기울어요
  }
  function update(dt) {
    state.t += dt;
    const t = state.t;
    state.bob = Math.sin(t * 1.3) * 0.02 + Math.sin(t * 0.47 + 1) * 0.012;
    state.roll = Math.sin(t * 1.1) * 0.022 + Math.sin(t * 2.3 + 1) * 0.008;
    state.pitch = Math.sin(t * 0.8 + 0.5) * 0.012 - state.v * 0.006;
    // 횃불이 일렁여요: 불꽃은 키와 기울기가, 불빛은 세기가 조금씩 흔들려요(나아갈 때는 불꽃이 뒤로 누워요).
    const fl = 0.5 + 0.25 * Math.sin(t * 11.3) + 0.15 * Math.sin(t * 17.9 + 1.3) + 0.1 * Math.sin(t * 29.1 + 0.4);
    flame.scale.set(0.9 + 0.2 * fl, 0.8 + 0.45 * fl, 0.9 + 0.2 * fl);
    flame.rotation.set(0.12 * Math.sin(t * 7.1), 0, 0.1 * Math.sin(t * 5.3 + 2) + Math.min(0.5, Math.max(-0.2, state.v * 0.16)));
    for (let i = 0; i < 3; i++) boatLamp.color[i] = TORCH[i] * (0.78 + 0.3 * fl);
    // 노: 젓는 만큼 빠르게 휘젓고, 쉴 때는 날을 물 위로 들어 둬요.
    const rowing = state.riding ? Math.min(1, Math.abs(state.v) / F.speed + Math.abs(state.w) / F.turn) : 0;
    state.row += (rowing - state.row) * (1 - Math.exp(-dt * 3));
    state.phase += dt * Math.PI * 2 * 0.55 * state.row * (1 + 0.7 * state.hard); // 힘껏 저을 때는 박자가 빨라요
    // 배에서 내려 있는 동안에도 힘은 다시 차요(타고 있을 때는 drive에서 셈해요).
    if (!state.riding && stamina) {
      stamina.step(dt, false);
      state.sprint = false;
      state.hard = 0;
    }
    // 아무도 타지 않으면 노를 배 안으로 걷어 들여 뱃전을 따라 눕혀 둬요(잔교에 바짝 대어 두어서요).
    state.stow += ((state.riding ? 0 : 1) - state.stow) * (1 - Math.exp(-dt * 2.5));
    const k = state.stow;
    for (const o of oars) {
      const sweep = 0.45 * (1 + 0.25 * state.hard) * Math.sin(state.phase) * state.row;
      const up = 0.1 * (1 - state.row) + (0.22 * Math.max(0, Math.cos(state.phase)) - 0.03) * state.row; // 저을 때는 날이 물에 잠겨요
      // 곧게 갈 때는 두 노가 함께 앞뒤로 움직여요. 제자리에서 돌 때는 한쪽은 앞으로, 다른 쪽은 뒤로 저어요.
      // (노는 양쪽이 서로 거울처럼 놓여서, 같은 쪽으로 움직이려면 돌리는 방향이 반대예요.)
      const dir = state.w !== 0 && Math.abs(state.v) < 0.3 ? Math.sign(state.w) : o.s;
      o.pivot.rotation.set(-o.s * (up * (1 - k) + 0.3 * k), sweep * dir * (1 - k) + o.s * (Math.PI / 2 + 0.2) * k, 0, 'YXZ');
    }
    place();
    if (wake) {
      boat.updateMatrixWorld(true);
      for (const o of oars) o.tip.getWorldPosition(o.at);
      wake.update(dt, { x: state.x, z: state.z, heading: state.heading, v: state.v, w: state.w, row: state.row, tips: oars.map((o) => o.at) });
    }
  }
  update(0);

  const api = {
    state: () => ({
      x: state.x, z: state.z, heading: state.heading, v: state.v, riding: state.riding, canLeave,
      sprint: state.sprint, stamina: stamina ? stamina.value : 1, tired: stamina ? stamina.tired : false,
    }),
    /** 시험용: 그 자리의 물 높이(지형 모형)와 화면에 그려진 물낯 높이 */
    level: (x, z) => ({ model: modelWater(x, z), drawn: read(x, z)?.y ?? null, depth: read(x, z)?.depth ?? null, boat: waterAt(x, z) }),
    /** 시험용: 힘을 정해요(0~1) */
    setStamina: (v) => stamina?.set(v),
    /**
     * 노 손잡이의 쥐는 자리(세상 좌표)와 손잡이가 뻗은 쪽(안쪽). 타고 있지 않으면 null이에요.
     * 내 몸(src/character/self.js)이 두 손을 여기로 뻗어 노를 쥐어요.
     */
    grips() {
      if (!state.riding) return null;
      for (const o of oars) {
        o.grip.getWorldPosition(o.gripAt || (o.gripAt = new Vector3()));
        o.mesh.getWorldQuaternion(o.q || (o.q = new Quaternion()));
        (o.axisAt || (o.axisAt = new Vector3())).copy(o.axis).applyQuaternion(o.q);
      }
      return oars.map((o) => ({ pos: o.gripAt, axis: o.axisAt }));
    },
    /** 시험용: 물결 자국 점 수, 퍼지는 동그라미 수, 보이는지 */
    wake: () => wake?.info() ?? null,
    home,
    deckTop,
    /** 시험용: 배를 정한 자리로 옮겨요(물이 아니면 그대로) */
    moveTo(x, z, heading = state.heading) {
      if (!fits(x, z, heading)) return false;
      state.x = x; state.z = z; state.heading = heading; state.v = state.w = 0; place();
      return true;
    },
  };

  return {
    pier,
    boat,
    wake: wake?.mesh ?? null,
    lamps: [pierLamp, boatLamp], // 둘째(뱃머리 등)는 배를 따라 움직여요
    update,
    // 뿌리 1 m는 땅에서 깔판 높이까지 완만한 비탈로 디뎌요(턱이 몇 cm라도 걸어서는 못 올라서서요).
    surfaces: [
      { x0, x1, z0: zRoot, z1: zRoot + 1, h: (x, z) => terrainAt(x, zRoot) + (deckTop - terrainAt(x, zRoot)) * Math.min(1, Math.max(0, z - zRoot)) },
      { x0, x1, z0: zRoot + 1, z1: zEnd, y: deckTop },
    ],
    solids: [{ x0, x1, z0: zRoot, z1: zEnd }],
    api,
  };
}
