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

test('방은 여의도 모래섬의 땅 위에 있고, 둘레에 한강과 샛강이 흘러요', () => {
  const here = model.sample(0, 0);
  assert.equal(here.water, 0);
  assert.ok(here.h > layout.OUTSIDE.waterLevel + 2, `방 아래 땅 높이 ${here.h}`);
  assert.equal(at(37.54, 126.92).water, 1, '북쪽 한강');
  assert.equal(at(37.519, 126.925).water, 1, '남쪽 샛강');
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
