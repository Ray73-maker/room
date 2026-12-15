// 건물 겉과 계단실(바깥 재질)이 방 안의 바닥·천장·벽 면과 같은 자리에 겹치지 않는지 봐요.
// 겹치면 그래픽 칩에 따라 두 면이 번갈아 그려져, 걸레받이 앞에 검은 점선이 보였어요(2026-12-15, 아이패드).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Scene } from 'three';
import * as L from '../src/layout.js';
import { createBuilding } from '../src/outside/building.js';
import { createStairwell } from '../src/outside/stairwell.js';

function overlaps(root) {
  const rooms = Object.values(L.ROOMS), H = L.CEILING_H, E = 0.003;
  const found = [];
  root.traverse((o) => {
    if (!o.geometry) return;
    o.updateMatrixWorld(true);
    const p = o.geometry.clone().applyMatrix4(o.matrixWorld).getAttribute('position').array;
    for (let i = 0; i < p.length; i += 9) {
      const xs = [p[i], p[i + 3], p[i + 6]], ys = [p[i + 1], p[i + 4], p[i + 7]], zs = [p[i + 2], p[i + 5], p[i + 8]];
      const flat = (a) => Math.max(...a) - Math.min(...a) < 1e-6;
      const ov = (a, lo, hi) => Math.min(Math.max(...a), hi) - Math.max(Math.min(...a), lo);
      for (const r of rooms) {
        const hit =
          (flat(ys) && (Math.abs(ys[0]) < E || Math.abs(ys[0] - H) < E) && ov(xs, r.x0, r.x1) > 1e-3 && ov(zs, r.z0, r.z1) > 1e-3) ||
          (flat(xs) && (Math.abs(xs[0] - r.x0) < E || Math.abs(xs[0] - r.x1) < E) && ov(zs, r.z0, r.z1) > 1e-3 && ov(ys, 0, H) > 1e-3) ||
          (flat(zs) && (Math.abs(zs[0] - r.z0) < E || Math.abs(zs[0] - r.z1) < E) && ov(xs, r.x0, r.x1) > 1e-3 && ov(ys, 0, H) > 1e-3);
        if (hit) found.push(`${r.name}: x ${Math.min(...xs).toFixed(3)}~${Math.max(...xs).toFixed(3)}, y ${Math.min(...ys).toFixed(3)}~${Math.max(...ys).toFixed(3)}, z ${Math.min(...zs).toFixed(3)}~${Math.max(...zs).toFixed(3)}`);
      }
    }
  });
  return found;
}

test('건물 겉이 방 안 면과 겹치지 않음', () => {
  const b = createBuilding({ layout: L }, { material: null });
  assert.deepEqual(overlaps(b.object3d).slice(0, 3), []);
});

test('계단실이 방 안 면과 겹치지 않음', () => {
  const s = createStairwell({ layout: L, params: {}, scene: new Scene() }, { material: null, terrainAt: () => L.BUILDING.ground });
  assert.deepEqual(overlaps(s.object3d).slice(0, 3), []);
});
