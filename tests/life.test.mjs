// 생활 수치(체력·졸림·배고픔) 계산을 확인해요.
import test from 'node:test';
import assert from 'node:assert/strict';
import { away, canRun, createLife, describe, eat, slowFactor, tick } from '../src/life/stats.js';
import { LIFE } from '../src/layout.js';

const H = 3600;
const near = (a, b, tol = 1e-6) => Math.abs(a - b) < tol;

test('침대에서 7시간 자면 졸림이 다 풀리고, 짧게 자면 그만큼만 풀려요', () => {
  const s = createLife(LIFE, { energy: 0.2, sleepy: 1, hunger: 0 });
  away(s, LIFE, 7 * H, true);
  assert.ok(near(s.sleepy, 0));
  assert.equal(s.energy, 1);
  const nap = createLife(LIFE, { energy: 1, sleepy: 1, hunger: 0 });
  away(nap, LIFE, 1 * H, true);
  assert.ok(near(nap.sleepy, 1 - 1 / 7));
});

test('침대 밖에서 비우면 체력만 차고 졸림은 늘어요', () => {
  const s = createLife(LIFE, { energy: 0, sleepy: 0.5, hunger: 0.5 });
  away(s, LIFE, 2 * H, false);
  assert.equal(s.energy, 1);
  assert.ok(near(s.sleepy, 0.5 + 2 / 16));
  assert.ok(near(s.hunger, 0.5 + 2 / 6));
});

test('배고픔은 자는 동안 더 천천히 늘고, 「많이 배고픔」에서 멈춰요', () => {
  const awake = createLife(LIFE, { energy: 1, sleepy: 0, hunger: 0 });
  const asleep = createLife(LIFE, { energy: 1, sleepy: 0, hunger: 0 });
  away(awake, LIFE, 3 * H, false);
  away(asleep, LIFE, 3 * H, true);
  assert.ok(asleep.hunger < awake.hunger * 0.5);
  away(awake, LIFE, 100 * H, false);
  assert.equal(awake.hunger, 1);
  assert.equal(slowFactor(awake, LIFE), LIFE.slow);
});

test('달리면 체력이 줄고, 바닥나면 조금 찰 때까지 못 달려요', () => {
  const s = createLife(LIFE, { energy: 1, sleepy: 0, hunger: 0 });
  tick(s, LIFE, 6 * 60, { moving: true, running: true });
  assert.ok(near(s.energy, 0.5, 1e-3));
  tick(s, LIFE, 7 * 60, { moving: true, running: true });
  assert.equal(s.energy, 0);
  assert.equal(canRun(s), false);
  tick(s, LIFE, 60, { rest: 'sit' });
  assert.equal(canRun(s), false);
  tick(s, LIFE, 3 * 60, { rest: 'sit' });
  assert.equal(canRun(s), true);
});

test('먹으면 배고픔이 줄고, 배가 부르면 더 못 먹어요', () => {
  const s = createLife(LIFE, { energy: 1, sleepy: 0, hunger: 0.6 });
  assert.equal(eat(s, LIFE, 'rice'), true);
  assert.ok(near(s.hunger, 0.1));
  assert.equal(eat(s, LIFE, 'fridge'), true);
  assert.equal(s.hunger, 0);
  assert.equal(eat(s, LIFE, 'fridge'), false);
});

test('저장한 값이 깨져 있으면 처음 값으로 시작하고, 말로 풀어 줘요', () => {
  const s = createLife(LIFE, { energy: 'x' });
  assert.deepEqual({ energy: s.energy, sleepy: s.sleepy, hunger: s.hunger }, LIFE.start);
  const d = describe(createLife(LIFE, { energy: 1, sleepy: 0.8, hunger: 1 }));
  assert.equal(d.find((x) => x.key === 'sleepy').word, '몹시 졸림');
  assert.equal(d.find((x) => x.key === 'hunger').word, '많이 배고픔');
  assert.equal(d.find((x) => x.key === 'energy').bad, false);
});
