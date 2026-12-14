// 창밖 지형 계산을 시험해요.  실행: node --test
import test from 'node:test';
import assert from 'node:assert/strict';
import * as layout from '../src/layout.js';
import { SITE } from '../src/sun.js';
import { createTerrainModel, toLocal, curvatureDrop } from '../src/outside/terrain.js';
import { dayOfYear, seasonPalette } from '../src/outside/season.js';

const model = createTerrainModel(layout.OUTSIDE, SITE);
const at = (lat, lon) => {
  const p = toLocal(SITE, lat, lon);
  return model.sample(p.x, p.z);
};

test('방 자리(한남동)는 땅이고, 남쪽에 한강이 흐르고, 북쪽 뒤로 남산과 매봉산이 솟아요', () => {
  const here = model.sample(0, 0);
  assert.equal(here.water, 0);
  assert.ok(here.h > layout.OUTSIDE.waterLevel + 2, `방 아래 땅 높이 ${here.h}`);
  assert.equal(at(37.524, 127.01).water, 1, '남쪽 한강');
  assert.equal(at(37.537, 126.92).water, 1, '서쪽 멀리 여의도 북쪽 한강');
  assert.ok(at(37.5512, 126.9882).h > 200, '남산');
  assert.ok(at(37.548, 127.016).h > 120, '매봉산');
});

test('큰 산은 실제 높이 언저리로 솟아요', () => {
  for (const [name, lat, lon, h, , island] of layout.OUTSIDE.mountains) {
    if (island || h < 300 || name.includes('능선')) continue; // 능선은 이웃 산과 이어 주는 자리예요
    const s = at(lat, lon);
    assert.ok(s.h > h * 0.8 && s.h < h * 1.15, `${name}: ${s.h.toFixed(0)} m (실제 ${h} m)`);
  }
});

test('멀리 있는 것은 지구가 둥근 만큼 내려가요', () => {
  assert.ok(Math.abs(curvatureDrop(10000) - 6.83) < 0.1);
});

test('계절 색: 12월은 잎 진 숲, 7월은 푸른 숲', () => {
  const dec = seasonPalette(dayOfYear(2026, 12, 14)).decid;
  const jul = seasonPalette(dayOfYear(2027, 7, 20)).decid;
  assert.ok(dec.r > dec.g * 0.95, '12월 숲은 갈색');
  assert.ok(jul.g > jul.r * 1.3, '7월 숲은 초록');
  assert.equal(dayOfYear(2026, 1, 1), 1);
  assert.equal(dayOfYear(2026, 12, 31), 365);
});

test('남쪽 창 바깥벽에서 10 m 앞이 한강이에요', async () => {
  const { placeByRiver } = await import('../src/outside/index.js');
  const placed = placeByRiver(model, layout.OUTSIDE, layout);
  const w = layout.WINDOWS.find((x) => x.id === 'south');
  const wall = layout.WALLS.find((x) => x.id === w.wall);
  const u = (w.a0 + w.a1) / 2;
  assert.equal(placed.sample(u, wall.z1 + 8).water, 0, '8 m 앞은 물가 땅');
  assert.equal(placed.sample(u, wall.z1 + 12).water, 1, '12 m 앞은 물');
  assert.equal(placed.sample(u, wall.z1 + 200).water, 1, '200 m 앞도 물(강폭)');
  assert.equal(placed.sample(0, 0).water, 0, '건물 자리는 땅');
});

test('강물은 하구(서쪽) 쪽으로 흐르고, 물가로 갈수록 느려져요', async () => {
  const L = await import('../src/layout.js');
  const { SITE } = await import('../src/sun.js');
  const { createTerrainModel } = await import('../src/outside/terrain.js');
  const { placeByRiver } = await import('../src/outside/index.js');
  const m = placeByRiver(createTerrainModel(L.OUTSIDE, SITE), L.OUTSIDE, L);
  const mid = m.sample(0, 200), edge = m.sample(0, 25), land = m.sample(0, -50);
  assert.ok(mid.flowX < -0.4, `가운데 물살이 서쪽으로: ${mid.flowX}`);
  assert.ok(Math.hypot(mid.flowX, mid.flowZ) <= L.OUTSIDE.flowSpeed.han + 1e-9, '한강 빠르기를 넘지 않음');
  assert.ok(Math.hypot(edge.flowX, edge.flowZ) < Math.hypot(mid.flowX, mid.flowZ), '물가는 더 느림');
  assert.equal(Math.hypot(land.flowX, land.flowZ), 0, '땅에는 물살이 없음');
});
