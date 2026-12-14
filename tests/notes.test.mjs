// 책 필기 모음: 획 더하기, 지우기, 되돌리기, 저장하고 다시 읽기
import test from 'node:test';
import assert from 'node:assert/strict';
import { createNotes, makeStroke, pushPoint, strokeNear } from '../src/furniture/bookNotes.js';

function memoryStorage() {
  const m = new Map();
  return {
    getItem: (k) => (m.has(k) ? m.get(k) : null),
    setItem: (k, v) => m.set(k, String(v)),
    removeItem: (k) => m.delete(k),
    size: () => m.size,
  };
}

function line(x0, y0, x1, y1, n = 10) {
  const s = makeStroke(1);
  for (let i = 0; i <= n; i++) pushPoint(s, x0 + ((x1 - x0) * i) / n, y0 + ((y1 - y0) * i) / n, 1);
  return s;
}

test('획은 0~10000 정수로 담기고, 너무 가까운 점은 건너뛰어요', () => {
  const s = makeStroke(0);
  assert.equal(pushPoint(s, 0.5, 0.25, 1), true);
  assert.equal(pushPoint(s, 0.5001, 0.2501, 1), false);
  assert.equal(pushPoint(s, 1.2, -0.1, 3), true);
  assert.deepEqual(s.p, [5000, 2500, 100, 10000, 0, 200]);
});

test('지우개는 지나가는 획만 지우고, 되돌리면 제자리로 와요', () => {
  const notes = createNotes(memoryStorage());
  const a = line(0.1, 0.1, 0.9, 0.1);
  const b = line(0.1, 0.5, 0.9, 0.5);
  notes.add('x', 3, a);
  notes.add('x', 3, b);
  assert.equal(strokeNear(a, 0.5, 0.11, 0.02), true);
  assert.equal(strokeNear(b, 0.5, 0.11, 0.02), false);
  const removed = notes.eraseAt('x', 3, 0.5, 0.11, 0.02);
  assert.equal(removed.length, 1);
  assert.deepEqual(notes.strokes('x', 3), [b]);
  notes.restore('x', 3, removed);
  assert.deepEqual(notes.strokes('x', 3), [a, b]);
  assert.equal(notes.remove('x', 3, b), true);
  assert.deepEqual(notes.strokes('x', 3), [a]);
});

test('저장한 필기는 새로 열어도 그대로 읽혀요', () => {
  const storage = memoryStorage();
  const first = createNotes(storage);
  first.add('hightop-physics', 5, line(0.2, 0.3, 0.4, 0.3));
  first.add('hightop-physics', 6, line(0.2, 0.6, 0.4, 0.7));
  assert.equal(first.save('hightop-physics'), true);
  const again = createNotes(storage);
  assert.equal(again.count('hightop-physics'), 2);
  assert.equal(again.strokes('hightop-physics', 6)[0].c, 1);
  assert.equal(again.count('xistory-algebra'), 0);
});

test('저장소가 없거나 깨져 있어도 멈추지 않아요', () => {
  const none = createNotes(null);
  none.add('a', 1, line(0, 0, 1, 1));
  assert.equal(none.save('a'), false);
  const broken = memoryStorage();
  broken.setItem('room-notes-v1:a', '{깨진');
  assert.equal(createNotes(broken).count('a'), 0);
  const full = { getItem: () => null, setItem: () => { throw new Error('QuotaExceededError'); } };
  const notes = createNotes(full);
  notes.add('a', 1, line(0, 0, 1, 1));
  assert.equal(notes.save('a'), false);
});
