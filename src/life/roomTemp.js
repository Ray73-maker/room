// 방 온도(2026-12-16, 점검 문제 6): 보일러와 에어컨이 방 온도를 실제로 바꿔요.
// 가만두면 바깥 기온보다 조금 높은 온도(이웃집과 살림에서 오는 열)에 천천히 가까워지고, 창을 열면 빨리 식거나 데워져요.
// 값은 src/layout.js의 CLIMATE.room이고, three 없이 시험할 수 있어요.

/** 서울의 달별 평균 기온(°C, 1월~12월). 실제 날씨의 기온을 못 받았을 때 써요. */
const MONTH_MEAN = [-2.4, 0.4, 5.7, 12.5, 17.8, 22.2, 24.9, 25.7, 21.2, 14.8, 7.2, 0.4];

/** 달(1~12)과 시각(0~24)으로 어림한 바깥 기온. 오후 3시에 가장 따뜻하고 새벽 3시에 가장 추워요. */
export function seasonalOutside(month, hour) {
  const mean = MONTH_MEAN[(((Math.round(month) - 1) % 12) + 12) % 12];
  return mean + 4 * Math.cos(((hour - 15) / 24) * 2 * Math.PI);
}

/**
 * seconds 동안 흐른 뒤의 방 온도.
 * @param {number} temp 지금 방 온도(°C)
 * @param {object} R CLIMATE.room에 boilerSet(난방 맞춤 온도)을 더한 것
 * @param {number} seconds
 * @param {{ out: number, boiler?: boolean, ac?: boolean, open?: number }} env 바깥 기온, 난방·냉방 켬, 열린 창 수
 */
export function stepRoomTemp(temp, R, seconds, env) {
  let t = temp;
  let left = Math.max(0, Math.min(seconds, R.awayMaxHours * 3600));
  const rest = env.out + R.gain; // 가만두면 가까워지는 온도
  const k = 1 / (R.leakHours * 3600) + (env.open || 0) / (R.openMinutes * 60);
  while (left > 0) {
    const dt = Math.min(left, R.stepSec);
    left -= dt;
    t = rest + (t - rest) * Math.exp(-k * dt);
    if (env.boiler && t < R.boilerSet) t = Math.min(R.boilerSet, t + (R.heatPerHour * dt) / 3600);
    if (env.ac && t > R.acSet) t = Math.max(R.acSet, t - (R.coolPerHour * dt) / 3600);
  }
  return t;
}

/** 방 온도를 말로: 추움·쌀쌀함·알맞음·따뜻함·더움 */
export function feelOf(temp, R) {
  if (temp < R.cold) return '추움';
  if (temp < R.cool) return '쌀쌀함';
  if (temp <= R.warm) return '알맞음';
  if (temp <= R.hot) return '따뜻함';
  return '더움';
}

/** 화면에 적는 온도: 0.5°C 단위 */
export const shownTemp = (temp) => (Math.round(temp * 2) / 2).toFixed(1);
