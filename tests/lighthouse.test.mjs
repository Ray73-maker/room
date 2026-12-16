// 등대(2026-12-16): 강 한가운데에 놓이는지, 세 단 탑의 높이가 맞는지, 섬에서 디딜 곳과 배가 막히는 곳을 확인해요.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as L from '../src/layout.js';
import { SITE } from '../src/sun.js';
import { createTerrainModel } from '../src/outside/terrain.js';
import { placeByRiver } from '../src/outside/index.js';
import { lighthousePlan, placeLighthouse } from '../src/outside/lighthouse.js';

const O = L.OUTSIDE, T = O.lighthouse;
const model = placeByRiver(createTerrainModel(O, SITE), O, L);
const water = (x, z) => model.sample(x, z).water >= 0.5;
const site = placeLighthouse(O, water);
const plan = lighthousePlan(O, site);

test('등대는 사용자가 고른 방위의 강 한가운데에 있어요', () => {
  assert.ok(site, '자리를 찾지 못함');
  const az = ((Math.atan2(site.x, -site.z) * 180) / Math.PI + 360) % 360;
  assert.ok(Math.abs(az - T.bearing) < 0.5, `방위 ${az.toFixed(1)}°`);
  assert.ok(site.distance >= T.distance[0] && site.distance <= T.distance[1], `거리 ${site.distance} m`);
  // 양쪽 기슭에서 충분히 멀고(섬과 돌 비탈보다 훨씬 넓은 물), 섬 둘레가 모두 물이에요.
  assert.ok(site.bank >= 250, `기슭까지 ${site.bank} m`);
  for (let k = 0; k < 24; k++) {
    const a = (k / 24) * Math.PI * 2;
    assert.ok(water(site.x + Math.cos(a) * (plan.reach + 30), site.z + Math.sin(a) * (plan.reach + 30)), `섬 둘레 ${k}번 방향이 뭍`);
  }
  // 걸어 다니는 건물 둘레(150 m)와 겹치지 않아요.
  assert.ok(site.distance - plan.reach > O.walkRadius + 50);
});

test('탑은 네모·팔각·둥근 세 단이고 꼭대기까지 120 m예요', () => {
  const y = plan.y;
  assert.equal(T.height, 120);
  assert.ok(y.plaza < y.terrace && y.terrace < y.tier1 && y.tier1 < y.tier2 && y.tier2 < y.tier3 && y.tier3 < y.lantern && y.lantern < y.cap && y.cap < y.top);
  assert.equal(y.top, T.height);
  // 위로 갈수록 좁아져요.
  assert.ok(T.podium.half > T.tier1.half0 && T.tier1.half0 > T.tier1.half1 && T.tier1.half1 > T.tier2.r0 && T.tier2.r0 > T.tier2.r1 && T.tier2.r1 > T.tier3.r0 && T.tier3.r0 >= T.tier3.r1);
  // 첫째 단이 가장 높고(알렉산드리아 등대처럼), 단마다 높이가 줄어요.
  assert.ok(T.tier1.height > T.tier2.height && T.tier2.height > T.tier3.height);
});

test('선창에서 계단으로 마당에, 큰 계단으로 기단 위에 걸어 올라가요', () => {
  const Q = T.quay, P = T.podium, h = plan.heightAt;
  assert.equal(h(0, Q.at + Q.length - 1), Q.top);
  assert.equal(h(-30, 0), plan.y.plaza);
  assert.equal(h(P.half - 3, 0), plan.y.terrace);
  // 선창 끝에서 기단 위 계단 머리까지 한 걸음(8 cm)씩 걸으면, 발밑이 끊기지 않고 한 걸음에 6 cm 넘게 오르지 않아요.
  let prev = h(0, Q.at + Q.length - 0.5);
  for (let v = Q.at + Q.length - 0.5; v >= P.half - P.wall - 1; v -= 0.08) {
    const y = h(0, v);
    assert.ok(Number.isFinite(y), `v=${v.toFixed(2)}에서 발밑이 끊김`);
    assert.ok(y - prev <= 0.06 + 1e-9 && y >= prev - 1e-9, `v=${v.toFixed(2)}에서 높이가 ${prev.toFixed(3)} → ${y.toFixed(3)}`);
    prev = y;
  }
  assert.equal(prev, plan.y.terrace);
});

test('벽·난간·탑 몸통 자리에는 서지 못하고, 축대 위에서 선창으로 뛰어내리지 못해요', () => {
  const Q = T.quay, P = T.podium, h = plan.heightAt;
  assert.equal(h(0, 0), -Infinity); // 탑 몸통
  assert.equal(h(T.tier1.half0 + 0.2, 0), -Infinity); // 탑 벽에 바짝
  assert.equal(h(P.half - 0.2, 0), -Infinity); // 난간벽
  assert.equal(h(P.half + 0.2, 5), -Infinity); // 기단 벽 바로 밖
  assert.equal(h(P.stair.width / 2 + 0.4, P.half + 4), -Infinity); // 큰 계단 옆벽
  assert.equal(h(Q.stairWidth / 2 + 1, Q.at + 0.15), -Infinity); // 축대 가장자리(계단 옆)
  assert.equal(h(plan.reach + 5, 0), -Infinity); // 섬 밖
  // 기단 위에서 난간벽 쪽으로 걸으면 떨어지기 전에 발밑이 끊겨요(마당과 6 m 차이).
  for (let u = P.half - 4; u <= P.half + 1.5; u += 0.08) {
    const y = h(u, -3);
    assert.ok(y === plan.y.terrace || y === -Infinity || u > P.half + 0.25, `u=${u.toFixed(2)}에서 ${y}`);
  }
});

test('배는 섬과 돌 비탈, 선창으로 들어가지 못하고 선창 옆 물에는 댈 수 있어요', () => {
  const Q = T.quay, b = plan.blocksLocal;
  assert.ok(b(0, 0) && b(30, 0) && b(0, Q.at + Q.length - 1));
  assert.ok(b(T.island.radius + 3, 0), '돌 비탈의 얕은 발치');
  assert.ok(!b(Q.width / 2 + 1.2, Q.at + Q.length - 3), '선창 옆 물');
  assert.ok(!b(0, Q.at + Q.length + 1.5), '선창 끝 앞 물');
  assert.ok(!b(plan.reach + 1, 0));
  // 선창 옆에 댄 배(가운데가 가장자리에서 1.2 m)에서 손 닿는 곳에 설 자리가 있어요.
  assert.equal(plan.heightAt(Q.width / 2 - 0.4, Q.at + Q.length - 3), Q.top);
  assert.ok(Q.top < 1.4, '선창이 물낯에서 너무 높으면 배에서 못 올라가요');
});

test('섬 좌표와 장면 좌표를 오가도 같은 자리예요', () => {
  for (const [u, v] of [[0, 0], [12, -7], [-30, 41]]) {
    const [x, z] = plan.toWorld(u, v), [u2, v2] = plan.toLocal(x, z);
    assert.ok(Math.abs(u - u2) < 1e-9 && Math.abs(v - v2) < 1e-9);
  }
  // 선창은 거주지 쪽으로 나 있어요.
  const [qx, qz] = plan.quay.end;
  assert.ok(Math.hypot(qx, qz) < Math.hypot(site.x, site.z));
});
