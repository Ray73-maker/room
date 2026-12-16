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

test('꼭대기 깃대에 가로:세로 3:2 태극기가 지붕 위로 떠서 달려요', () => {
  const y = plan.y, F = T.flag;
  assert.ok(F, '깃발 값이 없음');
  assert.ok(Math.abs(F.width / F.height - 1.5) < 1e-9, '국기 비율 3:2');
  // 깃대는 뾰족 지붕 끝의 받침에서 시작해 탑 높이 위로 솟아요.
  assert.ok(y.poleBase > y.cap && y.poleTop > y.top, `깃대 ${y.poleBase}~${y.poleTop}`);
  assert.ok(y.flagTop < y.poleTop && y.flagTop - y.flagBottom === F.height);
  // 바람이 약해 깃면 끝이 처져도(세로의 9%) 지붕 끝에 닿지 않아요.
  assert.ok(y.flagBottom - 0.09 * F.height > y.cap + 2, `깃면 아래 ${y.flagBottom}, 지붕 끝 ${y.cap}`);
  // 탑에 견주어 지나치게 크지 않아요(사용자가 남산의 처음 태극기를 「너무 많이 커요」라고 했어요).
  assert.ok(F.width <= T.tier3.r1 * 2 + 2 && y.poleTop - y.top <= 12);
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

// ── 탑 안(2026-12-17, 사용자: 「탑 위까지 올라가기」): 문간에서 비탈길을 올라 첫째 단 꼭대기의 전망 마당까지
const IN = T.inside;
const ground = (u, v, below) => Math.max(plan.insideAt(u, v, below), plan.heightAt(u, v));

test('탑 안 비탈길의 치수가 맞아요', () => {
  assert.ok(IN.core < IN.wall && IN.wall < T.tier1.half1, '바깥벽 안쪽 면이 탑 밖으로 나가면 안 돼요');
  assert.ok(IN.core >= T.tier2.r0 + 0.5, '팔각 둘째 단은 가운데 돌기둥 위에 앉아요');
  assert.ok(IN.wall - IN.core >= 2.4, '비탈길이 너무 좁아요');
  const rise = (plan.y.tier1 - plan.y.terrace) / IN.runs, slope = rise / (2 * IN.core);
  assert.ok(slope > 0.15 && slope < 0.4, `기울기 ${slope.toFixed(3)}`);
  // 같은 변의 위아래 비탈 사이에 사람이 지나갈 높이가 있어요.
  assert.ok(4 * rise - IN.slab > 2.4);
  // 마지막 비탈이 지붕 판 밑을 지날 때 머리가 닿지 않게, 구멍이 충분히 일찍 시작돼요.
  const last = plan.levels.find((s) => s.name === `run${IN.runs}`);
  const c = (IN.core + IN.wall) / 2;
  assert.ok(last.h(-c, IN.slot) + 2.0 <= plan.y.tier1 - 0.4, '구멍이 시작되는 곳의 머리 위 높이');
  assert.equal(plan.levels.length, IN.runs + 3); // 문간, 들머리 방, 비탈들, 전망 마당
});

test('기단 위에서 문으로 들어가 비탈길을 걸어 전망 마당까지 올라가요', () => {
  const c = (IN.core + IN.wall) / 2;
  let u = 0, v = T.podium.half - 2, feet = plan.y.terrace, length = 0;
  const go = (tu, tv) => {
    const n = Math.ceil(Math.hypot(tu - u, tv - v) / 0.08), du = (tu - u) / n, dv = (tv - v) / n;
    for (let i = 0; i < n; i++) {
      u += du; v += dv; length += Math.hypot(du, dv);
      const g = ground(u, v, feet + 0.06); // 한 걸음에 6 cm까지만 올라요(걷기와 같은 규칙)
      assert.ok(Number.isFinite(g), `(${u.toFixed(2)}, ${v.toFixed(2)})에서 발밑이 끊김(발 ${feet.toFixed(2)})`);
      assert.ok(g >= feet - 0.25, `(${u.toFixed(2)}, ${v.toFixed(2)})에서 ${feet.toFixed(2)} → ${g.toFixed(2)}로 떨어짐`);
      feet = g;
    }
  };
  go(0, c); // 문간을 지나 들머리 방으로
  assert.equal(feet, plan.y.terrace);
  go(c, c); // 들머리 방의 +u 끝(비탈이 시작되는 모서리)
  const corners = [[c, -c], [-c, -c], [-c, c], [c, c]];
  for (let k = 1; k <= IN.runs; k++) {
    go(...corners[(k - 1) % 4]);
    const want = plan.y.terrace + (k * (plan.y.tier1 - plan.y.terrace)) / IN.runs;
    assert.ok(Math.abs(feet - want) < 1e-6, `비탈 ${k}의 끝 높이 ${feet.toFixed(3)} (기대 ${want.toFixed(3)})`);
  }
  assert.ok(Math.abs(feet - plan.y.tier1) < 1e-9);
  assert.ok(length > 200 && length < 320, `길이 ${length.toFixed(0)} m`);
  // 전망 마당을 한 바퀴 돌아요(팔각 단과 난간벽 사이).
  const r = T.tier1.half1 - 0.6;
  for (const [tu, tv] of [[-r, r], [r - 1.2, r], [r, r - 1.2], [r, -r + 1.2], [r - 1.2, -r], [-r + 1.2, -r], [-r, -r + 1.2]]) go(tu, tv);
  assert.equal(feet, plan.y.tier1);
});

test('탑 안에서는 길 밖으로 나가지 못하고, 전망 마당에서 떨어지지 않아요', () => {
  const c = (IN.core + IN.wall) / 2, top = plan.y.tier1, at = (u, v, feet) => ground(u, v, feet + 0.06);
  assert.equal(at(0, 0, plan.y.terrace), -Infinity); // 가운데 돌기둥
  assert.equal(at(IN.core - 0.1, c, plan.y.terrace), plan.y.terrace); // 들머리 방 안쪽(돌기둥 옆)... 방은 +v 변 전체
  assert.equal(at(IN.wall - 0.1, c, plan.y.terrace), -Infinity); // 바깥벽에 바짝
  assert.equal(at(IN.door.half + 0.5, T.tier1.half0 - 1, plan.y.terrace), -Infinity); // 문간 옆의 벽 속
  assert.equal(at(-c, 0, plan.y.terrace), -Infinity); // 들머리 방 너머(비탈 밑의 빈 곳)는 막혀 있어요
  // 비탈 위에 서 있을 때, 같은 자리 위층의 비탈로 솟아오르지 않아요.
  const r1 = plan.levels.find((s) => s.name === 'run1'), r5 = plan.levels.find((s) => s.name === 'run5');
  assert.ok(r5.h(c, 0) - r1.h(c, 0) > 20);
  assert.equal(at(c, 0, r1.h(c, 0)), r1.h(c, 0));
  assert.equal(at(c, 0, r5.h(c, 0)), r5.h(c, 0));
  // 전망 마당: 팔각 단 속, 난간벽 너머, 비탈길 구멍으로는 못 가요.
  assert.equal(at(0, T.tier2.r0 - 1, top), -Infinity);
  assert.equal(at(T.tier1.half1 + 0.5, 0, top), -Infinity);
  assert.equal(at(T.tier1.half1 - 0.6, 0, top), top);
  // 구멍 한가운데에는 마당 바닥이 없어요(그 아래의 비탈만 있어요).
  assert.ok(at(-c, IN.slot + 3, top) < top - 1);
  assert.equal(plan.levels.find((s) => s.name === 'roof').h(-c, IN.slot + 3), -Infinity);
});
