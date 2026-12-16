// 흙길 띠와 가로등 자리(src/outside/lanes.js, lamps.js)
import test from 'node:test';
import assert from 'node:assert/strict';
import { smoothLine, laneIndex, laneGeometry } from '../src/outside/lanes.js';
import { lampSpots } from '../src/outside/lamps.js';
import * as L from '../src/layout.js';
import { createTerrainModel } from '../src/outside/terrain.js';
import { placeByRiver } from '../src/outside/index.js';
import { SITE } from '../src/sun.js';

const O = L.OUTSIDE;

test('꺾인 선을 부드럽게 하면 처음과 끝을 지나고 간격이 고르다', () => {
  const pts = [[0, 0], [10, 0], [20, 10], [20, 30]];
  const path = smoothLine(pts, 0.5);
  assert.ok(Math.hypot(path[0].x, path[0].z) < 1e-6);
  const last = path[path.length - 1];
  assert.ok(Math.hypot(last.x - 20, last.z - 30) < 1e-6);
  for (let i = 1; i < path.length; i++) {
    const d = Math.hypot(path[i].x - path[i - 1].x, path[i].z - path[i - 1].z);
    assert.ok(d > 0.3 && d < 0.7, `간격 ${d}`);
    assert.ok(Math.abs(Math.hypot(path[i].tx, path[i].tz) - 1) < 1e-6);
  }
  // 가운데 점들도 지나요.
  for (const [x, z] of pts) assert.ok(Math.min(...path.map((p) => Math.hypot(p.x - x, p.z - z))) < 0.3);
});

test('길까지의 거리: 길 위는 음수, 길섶 밖은 양수', () => {
  const idx = laneIndex([{ pts: [[0, 0], [100, 0]], half: 2 }]);
  assert.ok(Math.abs(idx.edge(50, 0) + 2) < 1e-9);
  assert.ok(Math.abs(idx.edge(50, 3) - 1) < 1e-9);
  assert.ok(Math.abs(idx.edge(-3, 0) - 1) < 1e-9);
  assert.equal(idx.edge(50, 500), Infinity);
});

test('길 띠는 땅에 붙고, 평평한 곳은 점을 솎아 낸다', () => {
  const read = (x, z) => ({ y: 0.1 * x - 0.05 * z, depth: 2 });
  const line = { width: 4, pts: [[0, 0], [40, 0], [80, 0]], fade: [true, false] };
  const made = laneGeometry(line, read, { step: 0.5, lift: 0.03 });
  const pos = made.geometry.getAttribute('position'), lane = made.geometry.getAttribute('aLane');
  for (let i = 0; i < pos.count; i++) {
    assert.ok(Math.abs(pos.getY(i) - (0.1 * pos.getX(i) - 0.05 * pos.getZ(i) + 0.03)) < 1e-4);
    assert.equal(lane.getY(i), 2);
  }
  assert.ok(made.rows <= 6, `줄 수 ${made.rows}`); // 80 m 곧은 길, 평평한 비탈: 60 m마다 한 줄이면 돼요
  // 시작은 흐려지고(0), 끝은 또렷해요(1).
  assert.equal(lane.getW(0), 0);
  assert.equal(lane.getW(pos.count - 1), 1);
  // 울퉁불퉁한 땅에서는 솎지 않아요.
  const bumpy = laneGeometry(line, (x, z) => ({ y: Math.sin(x) * 0.3, depth: 2 }), { step: 0.5 });
  assert.ok(bumpy.rows > 100);
});

test('가로등은 약 9 m마다, 길섶 밖 마른 땅에 선다', () => {
  const LL = O.lanes.lamps;
  const path = smoothLine([[0, 0], [90, 0]], 0.5);
  const lines = [{ id: 'a', kind: 'river', half: 2, length: 90, pts: path, lampAt: [18, 0] }];
  // 남쪽(+z)이 낮은 땅(강 쪽)
  const read = (x, z) => ({ y: -0.05 * z, depth: 3 - 0.2 * z });
  const idx = laneIndex(lines);
  const spots = lampSpots(lines, read, LL, { onLane: idx.edge });
  assert.ok(spots.length >= 9 && spots.length <= 11, `등 ${spots.length}개`);
  for (let i = 1; i < spots.length; i++) assert.ok(Math.abs(spots[i].x - spots[i - 1].x - LL.every) < 0.3);
  assert.ok(spots.some((s) => Math.abs(s.x - 18) < 0.6), '정한 자리에 등 하나');
  for (const s of spots) {
    assert.equal(s.kind, 'bollard');
    assert.ok(s.z > 2, '강 쪽 길섶');
    assert.ok(idx.edge(s.x, s.z) > 0);
    assert.ok(Math.abs(Math.hypot(s.ax, s.az) - 1) < 1e-6 && s.az < 0, '길 쪽을 봐요');
  }
  // 강가가 아닌 길에는 금속 가로등
  const land = lampSpots([{ ...lines[0], kind: 'land' }], read, LL, { onLane: idx.edge });
  assert.ok(land.length > 0 && land.every((s) => s.kind === 'pole'));
});

test('집 앞 길은 마른 땅 위에 있고 건물과 겹치지 않는다', () => {
  const model = placeByRiver(createTerrainModel(O, SITE), O, L);
  const D = L.ROOMS.desk, B = L.ROOMS.bed, T = L.T_EXT;
  // 건물 터(방 바깥벽)
  const inBuilding = (x, z) => (x > D.x0 - 0.01 && x < D.x1 + T && z > -T && z < D.z1 + T) || (x > B.x0 - T && x < D.x0 && z > -T && z < B.z1 + T);
  for (const line of O.lanes.lines) {
    const half = line.width / 2;
    for (const p of smoothLine(line.pts, 0.5)) {
      for (const off of [-half, 0, half]) {
        const x = p.x - p.tz * off, z = p.z + p.tx * off;
        assert.ok(model.sample(x, z).water < 0.5, `${line.id} (${x.toFixed(1)}, ${z.toFixed(1)}) 물`);
        assert.ok(!inBuilding(x, z), `${line.id} (${x.toFixed(1)}, ${z.toFixed(1)}) 건물`);
      }
    }
  }
  // 강변길 가운데 선은 건물 남동 모서리에서 2.5 m 넘게 떨어져요(길섶이 모서리에 닿지 않게).
  const river = smoothLine(O.lanes.lines.find((l) => l.id === 'riverside').pts, 0.5);
  const corner = [D.x1 + T, D.z1 + T];
  assert.ok(Math.min(...river.map((p) => Math.hypot(p.x - corner[0], p.z - corner[1]))) > 2.5);
  // 잔교는 강변길의 강 쪽 길섶에서 시작해요.
  const idx = laneIndex([{ pts: river, half: 2 }]);
  assert.ok(idx.edge(O.ferry.x, O.ferry.root) > -0.25, `잔교 뿌리가 길 안쪽 ${idx.edge(O.ferry.x, O.ferry.root).toFixed(2)}`);
  assert.ok(model.sample(O.ferry.x, O.ferry.root).water < 0.5, '잔교 뿌리는 뭍');
});

test('둑 어깨처럼 꺾인 땅에서도 길 띠가 땅 밑으로 묻히지 않고, 끝 흐려짐은 정한 길이(4 m)에서 끝나요', () => {
  // 길 가운데에서 1.9 m 벗어난 곳부터 가파르게 꺼지는 땅(가로 점 사이에 꺾임이 있어요)
  const ground = (x, z) => ({ y: z > 1.9 ? -0.6 * (z - 1.9) : 0, depth: 3 });
  const line = { id: 't', width: 4, fade: [true, true], pts: [[0, 0], [40, 0], [100, 0]] };
  const made = laneGeometry(line, ground, { step: 0.5, spacing: 0.34, lift: 0.03 });
  const P = made.geometry.getAttribute('position'), A = made.geometry.getAttribute('aLane'), I = made.geometry.index.array;
  let worst = 0, fadeAt4 = null;
  for (let t = 0; t < I.length; t += 3) {
    const v = [I[t], I[t + 1], I[t + 2]].map((i) => ({ x: P.getX(i), y: P.getY(i), z: P.getZ(i), f: A.getW(i) }));
    const c = { x: (v[0].x + v[1].x + v[2].x) / 3, y: (v[0].y + v[1].y + v[2].y) / 3, z: (v[0].z + v[1].z + v[2].z) / 3, f: (v[0].f + v[1].f + v[2].f) / 3 };
    if (Math.abs(c.z) < 2) worst = Math.min(worst, c.y - ground(c.x, c.z).y);
  }
  assert.ok(worst > -0.03, `길 폭 안에서 띠가 땅 밑 ${(-worst * 100).toFixed(1)} cm까지 묻혀요`);
  // 솎아 낸 뒤에도 끝에서 4 m 들어온 곳에 줄이 남아 있고, 거기서 흐려짐이 끝나 있어야 해요.
  for (let i = 0; i < P.count; i++) if (Math.abs(P.getX(i) - 4) < 0.3) fadeAt4 = Math.max(fadeAt4 ?? 0, A.getW(i));
  assert.ok(fadeAt4 !== null && fadeAt4 > 0.95, `끝에서 4 m 들어온 곳의 흐려짐이 ${fadeAt4}예요(1에 가까워야 해요)`);
});
