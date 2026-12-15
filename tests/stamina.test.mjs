// 힘(src/outside/stamina.js): 배를 힘껏 저으면 줄고, 쉬면 다시 차요(2026-12-15).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createStamina } from '../src/outside/stamina.js';
import { OUTSIDE } from '../src/layout.js';

const SP = OUTSIDE.ferry.sprint;
const run = (s, seconds, want, dt = 1 / 30) => {
  let on = 0;
  for (let t = 0; t < seconds - 1e-9; t += dt) if (s.step(dt, want)) on += dt;
  return on;
};

test('사용자가 고른 값: 초속 3 m, 6초, 12초', () => {
  assert.equal(SP.speed, 3.0);
  assert.equal(SP.seconds, 6);
  assert.equal(SP.recover, 12);
  assert.ok(SP.speed > OUTSIDE.ferry.speed * 1.8);
});

test('가득 찬 힘으로 6초쯤 힘껏 젓고, 다 쓰면 숨을 골라요', () => {
  const s = createStamina(SP);
  const on = run(s, 10, true);
  assert.ok(Math.abs(on - SP.seconds) < 0.1, `힘껏 저은 시간 ${on.toFixed(2)}초`);
  assert.ok(s.tired || s.value >= SP.restart, '다 쓴 뒤에는 숨을 고르거나 조금 찬 상태');
});

test('다 쓰면 30%까지 찰 때까지 다시 못 써요', () => {
  const s = createStamina(SP);
  run(s, SP.seconds + 0.05, true);
  assert.equal(s.tired, true);
  assert.equal(s.step(1 / 30, true), false);
  run(s, SP.delay + SP.recover * 0.2, false);
  assert.equal(s.tired, true, '20%쯤에서는 아직 숨을 고르는 중');
  run(s, SP.recover * 0.15, false);
  assert.equal(s.tired, false, '30%를 넘으면 다시 쓸 수 있어요');
  assert.equal(s.step(1 / 30, true), true);
});

test('쉬면 12초쯤에 다시 가득 차요(잠깐 기다린 뒤부터)', () => {
  const s = createStamina(SP);
  run(s, SP.seconds + 0.05, true);
  run(s, SP.delay + SP.recover + 0.1, false);
  assert.equal(s.value, 1);
  assert.equal(s.tired, false);
});

test('조금만 쓰면 조금만 줄어요', () => {
  const s = createStamina(SP);
  run(s, 3, true);
  assert.ok(Math.abs(s.value - 0.5) < 0.02, `${s.value}`);
  assert.equal(s.tired, false);
});
