// 해 위치 계산을 인수인계 문서의 검산값(astral로 구한 값)과 대조해요.
// 실행: npm test
import test from 'node:test';
import assert from 'node:assert/strict';
import { sunPosition, sunTimes, sunDirection, kstDate, kstParts, CHECK_SITE } from '../src/sun.js';

const near = (actual, expected, tol, label) =>
  assert.ok(
    Math.abs(actual - expected) <= tol,
    `${label}: 계산값 ${actual.toFixed(2)}, 검산값 ${expected} (허용 오차 ${tol})`,
  );

const minutesOfDay = (date) => {
  const p = kstParts(date);
  return p.hour * 60 + p.minute + p.second / 60;
};

test('2026-12-02 시각별 방위각과 고도', () => {
  const rows = [
    [8, 122.2, 4.8],
    [9, 132.6, 14.1],
    [12, 174.2, 30.4],
    [15, 219.0, 19.9],
    [17, 240.4, 2.0],
    [18, 249.2, -9.1],
  ];
  for (const [hour, az, el] of rows) {
    const p = sunPosition(kstDate(2026, 12, 2, hour, 0), CHECK_SITE.lat, CHECK_SITE.lon);
    near(p.azimuth, az, 0.15, `${hour}시 방위각`);
    near(p.elevation, el, 0.15, `${hour}시 고도`);
  }
});

test('해 뜸, 남중, 해 짐, 남중 고도', () => {
  const rows = [
    [2026, 12, 2, 7 * 60 + 28, 12 * 60 + 21, 17 * 60 + 14, 30.6],
    [2026, 12, 22, 7 * 60 + 43, 12 * 60 + 30, 17 * 60 + 17, 29.1],
    [2027, 3, 21, 6 * 60 + 35, 12 * 60 + 39, 18 * 60 + 44, 52.7],
    [2027, 6, 21, 5 * 60 + 11, 12 * 60 + 33, 19 * 60 + 56, 76.0],
  ];
  for (const [y, m, d, rise, noon, set, noonEl] of rows) {
    const t = sunTimes(y, m, d, CHECK_SITE.lat, CHECK_SITE.lon);
    const label = `${y}-${m}-${d}`;
    near(minutesOfDay(t.sunrise), rise, 1.5, `${label} 해 뜸(분)`);
    near(minutesOfDay(t.noon), noon, 1.5, `${label} 남중(분)`);
    near(minutesOfDay(t.sunset), set, 1.5, `${label} 해 짐(분)`);
    near(t.noonElevation, noonEl, 0.15, `${label} 남중 고도`);
  }
});

test('방위각·고도를 3D 방향으로 바꾸기 (+X 동, +Y 위, +Z 남)', () => {
  const close = (v, e) => v.forEach((x, i) => near(x, e[i], 1e-9, `성분 ${i}`));
  close(sunDirection(90, 0), [1, 0, 0]); // 동쪽
  close(sunDirection(180, 0), [0, 0, 1]); // 남쪽
  close(sunDirection(270, 0), [-1, 0, 0]); // 서쪽
  close(sunDirection(0, 90), [0, 1, 0]); // 머리 위
});

test('정남향 창으로 드는 한낮 햇빛의 깊이', () => {
  // 햇빛이 방 안으로 들어오는 거리 = 창 윗변 높이 / tan(고도) × cos(남쪽에서 벗어난 각)
  const depth = (date) => {
    const p = sunPosition(date);
    return (Math.cos(((p.azimuth - 180) * Math.PI) / 180) / Math.tan((p.elevation * Math.PI) / 180));
  };
  near(depth(sunTimes(2026, 12, 2).noon), 1.7, 0.05, '12월 한낮, 창 윗변 높이의 배수');
  near(depth(sunTimes(2027, 6, 21).noon), 0.25, 0.02, '6월 한낮, 창 윗변 높이의 배수');
});
