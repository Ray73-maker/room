// 저장한 것 내보내기·가져오기(점검 문제 4): 방의 저장값만 모으고, 다시 열 때 풀어요.
import test from 'node:test';
import assert from 'node:assert/strict';
import { applyPending, backupFileName, collect, isRoomKey, parseBackup, PENDING_KEY, restore, stagePending } from '../src/ui/backup.js';

const fake = (init = {}) => {
  const m = new Map(Object.entries(init));
  return {
    get length() { return m.size; },
    key: (i) => [...m.keys()][i] ?? null,
    getItem: (k) => (m.has(k) ? m.get(k) : null),
    setItem: (k, v) => { m.set(k, String(v)); },
    removeItem: (k) => { m.delete(k); },
    dump: () => Object.fromEntries(m),
  };
};

test('방의 저장값만 모아요', () => {
  const s = fake({ 'room-pose': '{"x":1}', 'room.life.v1': '{"e":1}', 'room-notes-v1:physics': '[1]', other: 'x', roomy: 'y' });
  const d = collect(s, new Date('2026-12-16T12:00:00Z'));
  assert.equal(d.kind, 'room-backup');
  assert.deepEqual(Object.keys(d.items), ['room-notes-v1:physics', 'room-pose', 'room.life.v1']);
  assert.equal(isRoomKey(PENDING_KEY), false);
});

test('내보낸 글을 읽고, 남의 이름과 글이 아닌 값은 버려요', () => {
  assert.equal(parseBackup('아님'), null);
  assert.equal(parseBackup('{"kind":"x","items":{}}'), null);
  const d = parseBackup(JSON.stringify({ kind: 'room-backup', items: { 'room-pose': '1', evil: '2', 'room.life.v1': 3 } }));
  assert.deepEqual(d.items, { 'room-pose': '1' });
});

test('가져오면 방의 옛 값은 지우고 다른 값은 그대로 둬요', () => {
  const s = fake({ 'room-pose': 'old', 'room-laptop-v1': 'old', other: 'keep' });
  const n = restore(s, { items: { 'room-pose': 'new', 'room.life.v1': 'L' } });
  assert.equal(n, 2);
  assert.deepEqual(s.dump(), { other: 'keep', 'room-pose': 'new', 'room.life.v1': 'L' });
});

test('담아 둔 것은 다시 열 때 한 번만 풀어요', () => {
  const s = fake({ 'room-pose': 'old' });
  stagePending(s, collect(fake({ 'room-pose': 'new', 'room-book-places-v1': '{}' })));
  s.setItem('room-pose', 'written-on-leave'); // 나가면서 열려 있던 방이 다시 적은 값
  assert.equal(applyPending(s), 2);
  assert.deepEqual(s.dump(), { 'room-pose': 'new', 'room-book-places-v1': '{}' });
  assert.equal(applyPending(s), 0);
});

test('파일 이름에 날짜가 들어가요', () => {
  assert.equal(backupFileName(new Date(2026, 11, 6)), '방3D-저장-2026-12-06.json');
});
