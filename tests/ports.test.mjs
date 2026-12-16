// 항구(나무 잔교)와 이니티움의 자리(2026-12-16): 그려진 물가에 맞춰 놓이는지 확인해요.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as L from '../src/layout.js';
import { SITE } from '../src/sun.js';
import { createTerrainModel, polarGrid, curvatureDrop, toLocal } from '../src/outside/terrain.js';
import { placeByRiver } from '../src/outside/index.js';
import { gridReader } from '../src/outside/ferry.js';
import { planPorts, onPier } from '../src/outside/ports.js';

const O = L.OUTSIDE;
const model = placeByRiver(createTerrainModel(O, SITE), O, L);
const groundY = -O.floorAboveGround, siteH = model.sample(0, 0).h;
const grid = polarGrid(O.rings, O.segments, 6, O.radius);
const ys = new Float32Array(grid.xs.length), ds = new Float32Array(grid.xs.length);
for (let i = 0; i < grid.xs.length; i++) {
  const s = model.sample(grid.xs[i], grid.zs[i]);
  ys[i] = groundY + (s.surface - siteH) - curvatureDrop(Math.hypot(grid.xs[i], grid.zs[i]));
  ds[i] = Math.max(-5, Math.min(5, s.depth));
}
const read = gridReader({ xs: grid.xs, zs: grid.zs, index: grid.index, rings: O.rings, segments: O.segments, r0: 6, radius: O.radius, y: (i) => ys[i], depth: (i) => ds[i] });
const wet = (x, z) => (read(x, z)?.depth ?? 1) < 0;
const dryAt = (x, z) => model.sample(x, z).water < 0.5;
const floats = (x, z) => !dryAt(x, z) && (read(x, z)?.depth ?? 1) < -O.ferry.minDepth;
const local = (lat, lon) => { const q = toLocal(SITE, lat, lon); return [q.x - (model.shift?.x ?? 0), q.z - (model.shift?.z ?? 0)]; };
const plan = planPorts(O, { wet, floats, dryAt, local });

test('항구마다 잔교 자리를 찾아요', () => {
  assert.deepEqual(plan.missing, []);
  assert.deepEqual(plan.sites.map((s) => s.id), O.ports.list.map((s) => s.id));
});

test('잔교 뿌리는 그려진 뭍에, 배를 대는 자리는 배가 뜨는 물에 있어요', () => {
  const B = O.ferry.boat;
  for (const s of plan.sites) {
    assert.ok(!wet(s.rootX, s.rootZ), `${s.id}: 뿌리가 물`);
    assert.ok(s.length >= O.ports.pier.length && s.length <= O.ports.pier.maxLength, `${s.id}: 길이 ${s.length}`);
    assert.ok(Math.abs(Math.hypot(s.nx, s.nz) - 1) < 1e-6, `${s.id}: 방향이 단위 벡터가 아님`);
    // 배 몸통의 이물·고물·양 옆이 모두 뜨는 물
    const fx = -Math.sin(s.berth.heading), fz = -Math.cos(s.berth.heading);
    for (const [u, v] of [[0, 0], [B.length / 2 - 0.15, 0], [-(B.length / 2 - 0.15), 0], [0, B.beam / 2], [0, -B.beam / 2]]) {
      const x = s.berth.x + fx * u + fz * v, z = s.berth.z + fz * u - fx * v;
      assert.ok(floats(x, z), `${s.id}: 배 대는 자리가 물이 아님(${u}, ${v})`);
      assert.ok(!onPier(s, x, z, 0.05), `${s.id}: 배가 잔교와 겹침`);
    }
    // 이물이 물 쪽(잔교가 뻗은 쪽)을 봐요
    assert.ok(fx * s.nx + fz * s.nz > 0.99, `${s.id}: 이물 방향`);
    // 깔판 끝에서 배 옆구리까지 손이 닿아요
    const dx = s.berth.x - s.rootX, dz = s.berth.z - s.rootZ;
    const side = Math.abs(dx * s.tx + dz * s.tz) - s.width / 2 - B.beam / 2;
    assert.ok(side > 0.05 && side < 0.3, `${s.id}: 깔판과 배 사이 ${side.toFixed(2)} m`);
  }
});

test('이니티움은 거주지에서 직선 0.9 km의 북쪽 기슭에서 강을 보고 서요', () => {
  const M = O.mart, m = plan.martAt;
  assert.ok(m, '터를 찾지 못함');
  assert.ok(Math.abs(Math.hypot(m.shore[0], m.shore[1]) - M.fromHome) < 1, '물가까지 거리');
  assert.ok(m.shore[0] < 0 && m.shore[1] > 0, '하류 쪽(서남쪽) 기슭');
  // 정면 앞(처마와 앞마당)까지 모두 그려진 뭍이고, 정면 쪽으로 더 가면 물이에요.
  const tx = m.nz, tz = -m.nx;
  for (let u = -M.width / 2 - 5; u <= M.width / 2 + 5; u += 5) {
    for (let v = -M.depth / 2 - 7; v <= M.depth / 2 + M.overhang + M.yard; v += 4) {
      assert.ok(!wet(m.cx + tx * u + m.nx * v, m.cz + tz * u + m.nz * v), `터가 물에 걸림(${u}, ${v})`);
    }
  }
  assert.ok(wet(m.cx + m.nx * (M.inland + 6), m.cz + m.nz * (M.inland + 6)), '정면 앞이 강이 아님');
  // 이니티움 나루는 정면 가운데 앞에, 건물 정면과 나란히 놓여요.
  const p = plan.sites.find((s) => s.id === 'initium');
  assert.ok(Math.abs(p.nx - m.nx) < 1e-9 && Math.abs(p.nz - m.nz) < 1e-9);
  assert.ok(Math.abs((p.rootX - m.cx) * tx + (p.rootZ - m.cz) * tz) < 0.01, '정면 가운데에서 벗어남');
});

test('노들섬 나루와 북쪽 기슭 나루는 물을 사이에 두고 마주 봐요', () => {
  const a = plan.sites.find((s) => s.id === 'nodeul'), b = plan.sites.find((s) => s.id === 'north');
  assert.ok(a.nz < -0.5, '노들섬 나루는 북쪽을 봄');
  assert.ok(b.nz > 0.5, '북쪽 기슭 나루는 남쪽을 봄');
  assert.ok(b.rootZ < a.rootZ, '북쪽 기슭이 더 북쪽');
  const d = Math.hypot(a.rootX - b.rootX, a.rootZ - b.rootZ);
  assert.ok(d > 100 && d < 900, `두 나루 사이 ${d.toFixed(0)} m`);
});
