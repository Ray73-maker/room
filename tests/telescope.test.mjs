import { test } from 'node:test';
import assert from 'node:assert/strict';
import { zoomFov } from '../src/ui/telescope.js';
import { TELESCOPE } from '../src/layout.js';

const tanHalf = (deg) => Math.tan((deg * Math.PI) / 360);

test('망원경 배율만큼 화면 속 물체가 커지게 시야각을 좁혀요', () => {
  assert.equal(zoomFov(60, 1), 60);
  for (const z of TELESCOPE.zooms) {
    const f = zoomFov(60, z);
    assert.ok(f < 60 && f > 0, `${z}배 → ${f}°`);
    assert.ok(Math.abs(tanHalf(60) / tanHalf(f) - z) < 1e-9, `${z}배`);
  }
  assert.ok(TELESCOPE.zooms.includes(TELESCOPE.start));
});
