// 지도(src/ui/map.js)의 좌표 바꾸기, 화살표 방향, 막대 자, 이름 목록
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { toMapUV, headingOnMap, scaleBarMeters, mapFeatures, MAP_LEVELS, zoomView, reliefFor } from '../src/ui/map.js';
import { OUTSIDE } from '../src/layout.js';
import { SITE } from '../src/sun.js';

test('지도는 위가 북쪽, 오른쪽이 동쪽이에요', () => {
  const view = { cx: 0, cz: 0, radius: 100 };
  assert.deepEqual(toMapUV(view, 0, 0), { u: 0.5, v: 0.5 });
  assert.ok(toMapUV(view, 0, -50).v < 0.5, '북쪽(−z)은 위');
  assert.ok(toMapUV(view, 50, 0).u > 0.5, '동쪽(+x)은 오른쪽');
});

test('화살표는 바라보는 쪽을 가리켜요(북 0, 동 90°, 남 180°, 서 −90°)', () => {
  const deg = (dx, dz) => Math.round((headingOnMap(dx, dz) * 180) / Math.PI);
  assert.equal(deg(0, -1), 0);
  assert.equal(deg(1, 0), 90);
  assert.equal(Math.abs(deg(0, 1)), 180);
  assert.equal(deg(-1, 0), -90);
});

test('막대 자는 지도 폭의 5분의 1 안의 깔끔한 길이예요', () => {
  for (const lv of MAP_LEVELS) {
    const m = scaleBarMeters(lv.radius);
    assert.ok(m <= (2 * lv.radius) / 5 && m >= (2 * lv.radius) / 15, `${lv.label}: ${m} m`);
  }
});

test('지도 이름 목록: 한강, 여의도, 남산, 흙길, 선착장이 들어 있어요', () => {
  const f = mapFeatures(OUTSIDE, SITE, { x: 0, z: 0 });
  assert.ok(f.rivers.some((r) => r.han && r.name === '한강'));
  assert.ok(f.islands.some((i) => i.name === '여의도'));
  assert.ok(f.islands.some((i) => i.name === '밤섬'), '밤섬 두 조각은 하나로');
  assert.ok(!f.islands.some((i) => /모래섬/.test(i.name)));
  assert.ok(f.mountains.some((m) => m.name === '남산'));
  assert.ok(f.roads.length >= 7);
  assert.ok(f.landing && f.landing[0] < -5000, '여의도 선착장은 서쪽으로 수 km');
});

test('확대·축소: 손가락 밑의 땅은 그대로 남고, 반지름은 30 m~20 km 안이에요', () => {
  const v = { cx: 100, cz: -200, radius: 1500 };
  const z = zoomView(v, 0.5, 0.8, 0.3);
  assert.equal(z.radius, 750);
  const before = { x: v.cx + 0.3 * 2 * v.radius, z: v.cz - 0.2 * 2 * v.radius };
  const uv = toMapUV(z, before.x, before.z);
  assert.ok(Math.abs(uv.u - 0.8) < 1e-9 && Math.abs(uv.v - 0.3) < 1e-9);
  assert.equal(zoomView(v, 1e-6).radius, 30);
  assert.equal(zoomView(v, 1e6).radius, 20000);
  // 높낮이 강조는 크기 단계와 맞고, 그 사이는 부드럽게 이어요.
  for (const lv of MAP_LEVELS) assert.ok(Math.abs(reliefFor(lv.radius) - lv.relief) < 1e-9);
  assert.ok(reliefFor(500) > MAP_LEVELS[0].relief && reliefFor(500) < MAP_LEVELS[1].relief);
});
