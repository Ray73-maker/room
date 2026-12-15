// 노트북 문서와 파일(src/ui/laptopStore.js): 그 기기 안에만 저장하는 문서·파일 다루기
import test from 'node:test';
import assert from 'node:assert/strict';
import { FIXED_FILE, createLaptopStore, notesToPages } from '../src/ui/laptopStore.js';
import { createNotes, makeStroke, pushPoint } from '../src/furniture/bookNotes.js';

function memory() {
  const m = new Map();
  return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)), removeItem: (k) => m.delete(k), m };
}

test('처음에는 빈파일 하나만 있고 문서는 없어요', () => {
  const s = createLaptopStore(memory());
  assert.deepEqual(s.files().map((f) => f.id), [FIXED_FILE.id]);
  assert.equal(s.allDocs().length, 0);
  assert.equal(s.removeFile(FIXED_FILE.id), false, '빈파일은 지우지 못해요');
});

test('문서와 파일을 만들고, 옮기고, 다시 열어도 그대로예요', () => {
  const mem = memory();
  let t = 0;
  const s = createLaptopStore(mem, () => ++t);
  const f = s.newFile();
  assert.equal(f.name, '새 파일 1');
  const h = s.newHand();
  assert.equal(h.title, '새 문서 1');
  const st = makeStroke(1);
  pushPoint(st, 0.1, 0.2);
  pushPoint(st, 0.3, 0.4);
  h.pages[0].push(st);
  s.touch(h);
  const o = s.newOffice({ file: f.id, text: '안녕하세요' });
  assert.equal(s.docs(f.id).length, 1);
  assert.equal(s.docs(null).length, 1);
  assert.ok(s.move(h.id, FIXED_FILE.id));
  assert.equal(s.docs(FIXED_FILE.id)[0].id, h.id);
  assert.ok(s.rename(f.id, '수학 정리'));
  const again = createLaptopStore(mem);
  assert.equal(again.file(f.id).name, '수학 정리');
  assert.equal(again.doc(o.id).text, '안녕하세요');
  assert.equal(again.doc(h.id).pages[0][0].p.length, 6);
  assert.equal(again.doc(h.id).file, FIXED_FILE.id);
});

test('파일을 지우면 든 문서는 바탕화면으로 나와요', () => {
  const s = createLaptopStore(memory());
  const f = s.newFile('꾸러미');
  const d = s.newOffice({ file: f.id });
  assert.ok(s.removeFile(f.id));
  assert.equal(s.doc(d.id).file, null);
  assert.equal(s.file(f.id), null);
});

test('책 필기를 문서 쪽으로 옮겨요(빈 쪽은 건너뛰어요)', () => {
  const notes = createNotes(null);
  const a = makeStroke(0);
  pushPoint(a, 0.5, 0.5);
  notes.add('hightop-physics', 12, a);
  notes.add('hightop-physics', 3, makeStroke(2));
  notes.strokes('hightop-physics', 7);
  assert.deepEqual(notes.pagesWithNotes('hightop-physics'), [3, 12]);
  const pages = notesToPages(notes, 'hightop-physics', [3, 7, 12]);
  assert.equal(pages.length, 2);
  pages[1][0].p.push(1, 1, 1);
  assert.equal(a.p.length, 3, '옮긴 획을 고쳐도 책 필기는 그대로예요');
});

test('저장소를 못 쓰면 기억만 하고 깨지지 않아요', () => {
  const s = createLaptopStore(null);
  assert.equal(s.newOffice().title, '오피스 문서 1');
  assert.equal(s.save(), false);
  const broken = memory();
  broken.setItem('room-laptop-v1', '{깨진');
  assert.equal(createLaptopStore(broken).files().length, 1);
});
