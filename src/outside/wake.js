// 나룻배가 남기는 물결이에요. 모두 코드로 그린 거품 무늬이고, 그리기 호출 하나로 그려요.
// - 자국: 고물 뒤로 끌리며 V자로 벌어지는 두 줄과 가운데 흐트러진 거품(나아가는 게 보이게)
// - 이물 물결: 나아갈 때 이물 양옆으로 갈라지는 물결
// - 동그라미: 노가 물에 들어가고 나올 때, 그리고 가만히 떠 있을 때 배 둘레로 퍼지는 물결
import { BufferAttribute, BufferGeometry, DynamicDrawUsage, Mesh } from 'three';

const TRAIL = 64; // 자국 점 수(STEP m 간격)
const STEP = 0.3;
const LIFE = 9; // 자국이 사라지는 데 걸리는 시간(초)
const BOW = 12; // 이물 물결 한쪽의 마디 수
const RINGS = 14;
const LIFT = 0.02; // 물낯 위로 띄우는 높이(물낯과 겹치지 않게)

/**
 * material: 거품 재질(shading.foam)
 * waterAt(x, z): 물낯 높이
 * waterline: [[x, 반폭], …] 몸통이 물에 잠긴 곳의 폭(배 안 좌표, x가 이물 쪽)
 */
export function createWake({ material, waterAt, waterline }) {
  const nTrail = (TRAIL + 1) * 2, nBow = (BOW + 1) * 2 * 2, nRing = RINGS * 4;
  const count = nTrail + nBow + nRing;
  const pos = new Float32Array(count * 3);
  const foam = new Float32Array(count * 4); // 무늬 좌표 x, y, 세기, 종류(0 자국, 1 이물, 2 동그라미)
  const index = [];
  for (let i = 0; i < TRAIL; i++) { const a = i * 2; index.push(a, a + 1, a + 3, a, a + 3, a + 2); }
  for (let side = 0; side < 2; side++) {
    const o = nTrail + side * (BOW + 1) * 2;
    for (let i = 0; i < BOW; i++) { const a = o + i * 2; index.push(a, a + 1, a + 3, a, a + 3, a + 2); }
  }
  for (let i = 0; i < RINGS; i++) { const a = nTrail + nBow + i * 4; index.push(a, a + 1, a + 2, a, a + 2, a + 3); }
  const geometry = new BufferGeometry();
  const posAttr = new BufferAttribute(pos, 3).setUsage(DynamicDrawUsage);
  const foamAttr = new BufferAttribute(foam, 4).setUsage(DynamicDrawUsage);
  geometry.setAttribute('position', posAttr);
  geometry.setAttribute('aFoam', foamAttr);
  geometry.setIndex(index);
  const mesh = new Mesh(geometry, material);
  mesh.name = 'outside-ferry-wake';
  mesh.frustumCulled = false;
  mesh.renderOrder = -1; // 방 창 유리(0)보다 먼저 그려요
  mesh.raycast = () => {};
  mesh.userData.skipGI = true;
  mesh.userData.noAO = true;
  mesh.userData.noRaycast = true;
  mesh.visible = false;

  // 몸통 물 닿는 곳: 이물 끝과 고물 끝, 그 사이 반폭
  const bowX = waterline[waterline.length - 1][0], sternX = waterline[0][0];
  const halfAt = (x) => {
    if (x <= waterline[0][0]) return waterline[0][1];
    for (let i = 0; i < waterline.length - 1; i++) {
      const [x0, w0] = waterline[i], [x1, w1] = waterline[i + 1];
      if (x <= x1) return w0 + ((w1 - w0) * (x - x0)) / Math.max(1e-6, x1 - x0);
    }
    return waterline[waterline.length - 1][1];
  };

  // 이물에서 갈라진 물결은 일정한 각도(약 20°)로 벌어지며 고물 뒤 자국의 두 줄로 이어져요. 느리면 덜 벌어지고 옅어요.
  const bowStart = bowX + 0.12;
  const fan = (v) => 0.05 + 0.31 * Math.min(1, Math.max(0, v) / 1.2);
  const armAt = (back, v) => 0.1 + back * fan(v); // 이물에서 back m 뒤에서 몸통 바깥으로 벌어진 너비

  let now = 0;
  const trail = []; // 새것이 앞: { x, z, dx, dz, y, t0, v }
  const rings = Array.from({ length: RINGS }, () => ({ on: false }));
  let ringNext = 0, idleIn = 1.5;
  const tipIn = [false, false];

  function ring(x, z, o) {
    const r = rings[ringNext];
    ringNext = (ringNext + 1) % RINGS;
    Object.assign(r, { on: true, x, z, y: waterAt(x, z) + LIFT, t0: now, dx: 1, dz: 0, ra: 0.1, rb: 0.1, grow: 0.5, life: 1.4, str: 0.8 }, o);
  }

  const put = (i, x, y, z, u, v, a, k) => {
    pos[i * 3] = x; pos[i * 3 + 1] = y; pos[i * 3 + 2] = z;
    foam[i * 4] = u; foam[i * 4 + 1] = v; foam[i * 4 + 2] = a; foam[i * 4 + 3] = k;
  };

  /**
   * b: { x, z, heading, v, w, riding, row, tips: [{ x, y, z }] }
   */
  function update(dt, b) {
    now += dt;
    const fx = -Math.sin(b.heading), fz = -Math.cos(b.heading); // 이물 쪽
    const px = -fz, pz = fx; // 옆쪽
    const speed = Math.abs(b.v) + Math.abs(b.w) * 0.9;
    let any = false;

    // ── 자국: 고물이 STEP만큼 움직일 때마다 점을 남겨요.
    const sx = b.x + fx * sternX, sz = b.z + fz * sternX;
    if (speed > 0.05) {
      const last = trail[0];
      if (!last || Math.hypot(sx - last.x, sz - last.z) >= STEP) {
        trail.unshift({ x: sx, z: sz, dx: fx, dz: fz, y: waterAt(sx, sz) + LIFT, t0: now, v: speed });
        if (trail.length > TRAIL) trail.length = TRAIL;
      }
    }
    while (trail.length && now - trail[trail.length - 1].t0 > LIFE) trail.pop();
    const head = { x: sx, z: sz, dx: fx, dz: fz, y: waterAt(sx, sz) + LIFT, t0: now, v: speed };
    const pts = trail.length ? [head, ...trail] : [];
    for (let i = 0; i <= TRAIL; i++) {
      const p = pts[Math.min(i, pts.length - 1)];
      if (!p || i >= pts.length) {
        const q = pts[pts.length - 1] || head;
        put(i * 2, q.x, q.y, q.z, -1, 0, 0, 0);
        put(i * 2 + 1, q.x, q.y, q.z, 1, 0, 0, 0);
        continue;
      }
      const age = now - p.t0;
      const w = Math.min(4.5, halfAt(sternX) + armAt(bowStart - sternX + p.v * age, p.v));
      const fade = (1 - age / LIFE) ** 1.5;
      const a = Math.max(0, fade * Math.min(1, p.v / 0.9) * 0.9) * (i === 0 ? Math.min(1, speed / 0.3) : 1);
      if (a > 0.003) any = true;
      const nx = -p.dz, nz = p.dx;
      put(i * 2, p.x + nx * w, p.y, p.z + nz * w, -1, 0, a, 0);
      put(i * 2 + 1, p.x - nx * w, p.y, p.z - nz * w, 1, 0, a, 0);
    }

    // ── 이물 물결: 앞으로 나아갈 때만, 빠를수록 넓고 진하게
    const ahead = Math.max(0, Math.min(1, b.v / 1.2));
    const y0 = waterAt(b.x, b.z) + LIFT;
    for (let side = 0; side < 2; side++) {
      const s = side ? 1 : -1, o = nTrail + side * (BOW + 1) * 2;
      for (let i = 0; i <= BOW; i++) {
        const f = i / BOW;
        // 이물 끝보다 조금 앞(물이 부딪쳐 솟는 곳)에서 시작해 고물까지
        const lx = bowStart - f * (bowStart - sternX);
        const hw = lx > bowX ? (halfAt(bowX) * (bowStart - lx)) / 0.12 : halfAt(lx) + 0.015;
        const spread = armAt(bowStart - lx, b.v) - (hw - halfAt(Math.min(lx, bowX)));
        const cx = b.x + fx * lx, cz = b.z + fz * lx;
        const a = ahead * 0.85;
        put(o + i * 2, cx + px * hw * s, y0, cz + pz * hw * s, 0, f, a, 1);
        put(o + i * 2 + 1, cx + px * (hw + spread) * s, y0, cz + pz * (hw + spread) * s, 1, f, a, 1);
      }
    }
    if (ahead > 0.01) any = true;

    // ── 노 끝이 물에 들어가고 나올 때 동그라미
    (b.tips || []).forEach((t, k) => {
      const inside = b.row > 0.3 && t.y < waterAt(t.x, t.z);
      if (inside !== tipIn[k]) {
        if (inside) {
          ring(t.x, t.z, { ra: 0.08, rb: 0.08, grow: 0.55, life: 1.5, str: 0.85 });
          ring(t.x, t.z, { ra: 0.02, rb: 0.02, grow: 0.22, life: 0.7, str: 0.9 });
        } else ring(t.x, t.z, { ra: 0.05, rb: 0.05, grow: 0.4, life: 1.0, str: 0.5 });
        tipIn[k] = inside;
      }
    });
    // 가만히 떠 있을 때도 출렁임에 맞춰 배 둘레로 옅은 물결이 퍼져요.
    idleIn -= dt;
    if (idleIn <= 0) {
      idleIn = 2.6;
      if (speed < 0.25) ring(b.x, b.z, { dx: fx, dz: fz, ra: (bowX - sternX) / 2 + 0.15, rb: halfAt(0) + 0.15, grow: 0.3, life: 3.2, str: 0.28 });
    }
    rings.forEach((r, i) => {
      const o = nTrail + nBow + i * 4;
      const age = now - (r.t0 ?? 0);
      if (!r.on || age > r.life) {
        r.on = false;
        for (let k = 0; k < 4; k++) put(o + k, 0, -1e4, 0, 0, 0, 0, 2);
        return;
      }
      any = true;
      const ra = r.ra + r.grow * age, rb = r.rb + r.grow * age;
      const a = r.str * (1 - age / r.life) ** 1.3;
      const qx = -r.dz, qz = r.dx;
      const corner = (u, v) => [r.x + r.dx * ra * u + qx * rb * v, r.z + r.dz * ra * u + qz * rb * v];
      [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([u, v], k) => {
        const [x, z] = corner(u, v);
        put(o + k, x, r.y, z, u, v, a, 2);
      });
    });

    mesh.visible = any;
    if (any) {
      posAttr.needsUpdate = true;
      foamAttr.needsUpdate = true;
    }
  }

  const info = () => ({ trail: trail.length, rings: rings.filter((r) => r.on).length, visible: mesh.visible });
  return { mesh, update, info };
}
