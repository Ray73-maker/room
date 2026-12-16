// 베란다 배치(src/outside/veranda.js의 verandaPlan)를 시험해요.  실행: node --test
import test from 'node:test';
import assert from 'node:assert/strict';
import * as L from '../src/layout.js';
import { verandaPlan } from '../src/outside/veranda.js';

const P = verandaPlan(L);
const bed = L.ROOMS.bed, V = L.BUILDING.veranda;

test('베란다는 1·2·3층에 하나씩 있고 3면이 유리예요', () => {
  assert.deepEqual(P.floors.map((f) => f.id), ['3f', '2f', '1f']);
  for (const F of P.floors) {
    assert.deepEqual(F.sides.map((s) => s[0]), ['west', 'south', 'east']);
    assert.ok(F.ceil - F.y > 2.1, `${F.name} 천장 높이 ${F.ceil - F.y}`);
  }
});

test('위층 베란다는 침대 방 남쪽 바깥벽 밖에 붙어 있고 방 안으로 들어오지 않아요', () => {
  const outer = bed.z1 + L.T_EXT;
  assert.ok(P.up.z0 >= outer - 1e-9, `바깥벽 면 ${outer} · 베란다 ${P.up.z0}`);
  assert.ok(Math.abs(P.up.z1 - (outer + V.depth)) < 1e-9);
  assert.ok(P.up.x0 >= bed.x0 - L.T_EXT - 1e-9 && P.up.x1 <= bed.x1 + L.T_EXT + L.BUILDING.clad + 1e-9);
});

test('베란다 문은 침대 방 남쪽 벽 안에 나 있고, 방 바닥에서 베란다 바닥까지 디딤면이 이어져요', () => {
  const d = L.DOORS.find((x) => x.id === 'veranda');
  assert.equal(d.wall, 'bed-south');
  assert.ok(d.a0 > bed.x0 + 0.2 && d.a1 < bed.x1 - 0.2 && d.a1 - d.a0 > 1.5, `문 ${d.a0}~${d.a1}`);
  const F = P.floors[0], s = F.surfaces[0];
  assert.equal(s.y, 0);
  assert.ok(s.z0 <= bed.z1 + 1e-9 && s.z1 >= P.up.z1 - 1e-9 && s.x0 <= d.a0 && s.x1 >= d.a1);
  // 닫힌 문은 문 자리 전체를, 열린 문은 붙박이 짝이 선 동쪽 반만 막아요.
  const shut = F.doorShape(false), open = F.doorShape(true);
  assert.ok(shut.x0 < d.a0 + 0.1 && shut.x1 > d.a1 - 0.1);
  assert.ok(open.x0 > (d.a0 + d.a1) / 2 - 0.1 && open.x1 > d.a1 - 0.1);
});

test('층마다 부딪힘은 그 층 높이에서만 막아요', () => {
  const [f3, f2, f1] = P.floors;
  assert.ok(f3.bandOf.above > L.BUILDING.second && f3.bandOf.below === undefined);
  assert.ok(f2.bandOf.above < f2.y + 1.5 && f2.bandOf.below > f2.y);
  assert.ok(f1.bandOf.below > f1.y && f1.bandOf.above === undefined);
});
