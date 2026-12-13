// 주소 값 읽기 시험. 실행: npm test
import test from 'node:test';
import assert from 'node:assert/strict';
import { hashToSearch, mergeSearch, parseParams } from '../src/app/params.js';
import { kstParts } from '../src/sun.js';

test('# 뒤 값을 ? 뒤 값과 같은 꼴로 바꿔요', () => {
  assert.equal(hashToSearch('#t-1645'), 't=16%3A45');
  assert.equal(hashToSearch('#t-915--cam-desk--lights-on'), 't=9%3A15&cam=desk&lights=on');
  assert.equal(hashToSearch(''), '');
});

test('?와 #에 같은 이름이 있으면 ? 값을 써요', () => {
  const p = parseParams(mergeSearch('?t=08:00', '#t-2100--door-closed'));
  assert.equal(kstParts(p.time).hour, 8);
  assert.equal(p.door, 'closed');
});

test('#t-2100은 한국 표준시 오후 9시예요', () => {
  const p = parseParams(mergeSearch('', '#t-2100'));
  const k = kstParts(p.time);
  assert.equal(k.hour, 21);
  assert.equal(k.minute, 0);
});

test('ao 값으로 구석 그늘을 켜고 꺼요', () => {
  assert.equal(parseParams('?ao=0').ao, false);
  assert.equal(parseParams(mergeSearch('', '#ao-1')).ao, true);
  assert.equal(parseParams('').ao, null);
});

test('blinds 값으로 블라인드 시작 자리를 정해요', () => {
  assert.equal(parseParams('?blinds=closed').blinds, 'closed');
  assert.equal(parseParams(mergeSearch('', '#blinds-open')).blinds, 'open');
  assert.equal(parseParams('?blinds=sideways').blinds, null);
  assert.equal(parseParams('').blinds, null);
});
