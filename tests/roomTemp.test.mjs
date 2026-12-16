// 방 온도(src/life/roomTemp.js): 보일러·에어컨·창이 방 온도를 바꾸는 계산을 확인해요.
import test from 'node:test';
import assert from 'node:assert/strict';
import { CLIMATE } from '../src/layout.js';
import { feelOf, seasonalOutside, shownTemp, stepRoomTemp } from '../src/life/roomTemp.js';

const R = { ...CLIMATE.room, boilerSet: CLIMATE.boiler.setC };
const H = 3600;

test('가만두면 바깥보다 조금 높은 온도로 천천히 가까워져요', () => {
  const t1 = stepRoomTemp(20, R, 1 * H, { out: 0 });
  assert.ok(t1 < 20 && t1 > 17, `한 시간 뒤 ${t1}`);
  const tLong = stepRoomTemp(20, R, 72 * H, { out: 0 });
  assert.ok(Math.abs(tLong - R.gain) < 0.2, `오래 두면 ${tLong}`);
});

test('겨울에 보일러를 켜면 맞춤 온도까지 오르고 거기서 멈춰요', () => {
  const cold = stepRoomTemp(R.start, R, 48 * H, { out: -5 });
  const warm = stepRoomTemp(cold, R, 6 * H, { out: -5, boiler: true });
  assert.ok(Math.abs(warm - R.boilerSet) < 0.3, `여섯 시간 난방 뒤 ${warm}`);
  assert.ok(stepRoomTemp(cold, R, 1 * H, { out: -5, boiler: true }) > cold + 2);
});

test('여름에 에어컨을 켜면 맞춤 온도까지 내려가요', () => {
  const hot = stepRoomTemp(R.start, R, 48 * H, { out: 30 });
  assert.ok(hot > 33);
  const cool = stepRoomTemp(hot, R, 3 * H, { out: 30, ac: true });
  assert.ok(Math.abs(cool - R.acSet) < 0.3, `세 시간 냉방 뒤 ${cool}`);
});

test('창을 열면 훨씬 빨리 바깥에 가까워져요', () => {
  const closed = stepRoomTemp(22, R, 0.5 * H, { out: 0 });
  const open = stepRoomTemp(22, R, 0.5 * H, { out: 0, open: 1 });
  assert.ok(open < closed - 5, `닫음 ${closed}, 열음 ${open}`);
});

test('자리를 오래 비워도 셈은 정해 둔 시간까지만 해요', () => {
  const a = stepRoomTemp(22, R, R.awayMaxHours * H, { out: 10 });
  const b = stepRoomTemp(22, R, 10000 * H, { out: 10 });
  assert.equal(a, b);
});

test('바깥 기온 어림과 말, 적는 값', () => {
  assert.ok(seasonalOutside(1, 3) < seasonalOutside(1, 15));
  assert.ok(seasonalOutside(8, 15) > 27 && seasonalOutside(12, 3) < -2);
  assert.equal(feelOf(10, R), '추움');
  assert.equal(feelOf(22, R), '알맞음');
  assert.equal(feelOf(31, R), '더움');
  assert.equal(shownTemp(18.26), '18.5');
});
