// 실제 날씨 받아 오기(src/app/weather.js): 보내는 값과 받은 값 고르기를 확인해요.
import test from 'node:test';
import assert from 'node:assert/strict';
import { weatherUrl, pickHour, weatherFromCover, createWeather, DEFAULT_WEATHER } from '../src/app/weather.js';
import { SITE } from '../src/sun.js';

test('보내는 값은 방 자리 좌표(소수 둘째 자리)뿐이에요', () => {
  const url = new URL(weatherUrl({ lat: 37.53123, lon: 126.91987 }));
  assert.equal(url.host, 'api.open-meteo.com');
  assert.equal(url.searchParams.get('latitude'), '37.53');
  assert.equal(url.searchParams.get('longitude'), '126.92');
  assert.equal(weatherUrl(SITE), weatherUrl({ lat: 37.54, lon: 127.01 }));
});

const DATA = {
  hourly: {
    time: ['2026-12-14T14:00', '2026-12-14T15:00', '2026-12-14T16:00'],
    cloud_cover: [10, 80, 100],
    cloud_cover_low: [0, 70, 100],
    cloud_cover_mid: [5, 20, 60],
    cloud_cover_high: [10, 0, 0],
    weather_code: [1, 3, 61],
    wind_speed_10m: [2, 4, 6],
    wind_direction_10m: [270, 300, 320],
  },
};

test('방의 시각에 가장 가까운 시간의 값을 골라요(한국 시각)', () => {
  const at = (iso) => Date.parse(iso);
  const p = pickHour(DATA, at('2026-12-14T15:20:00+09:00'));
  assert.deepEqual({ cover: p.cover, low: p.low, code: p.code, windDir: p.windDir }, { cover: 0.8, low: 0.7, code: 3, windDir: 300 });
  assert.equal(pickHour(DATA, at('2026-12-14T16:40:00+09:00')).code, 61);
  assert.equal(pickHour(DATA, at('2026-12-15T09:00:00+09:00')), null, '자료 범위 밖');
  assert.equal(pickHour({}, 0), null);
});

test('주소 값 clouds와 받아 오지 못했을 때', () => {
  assert.equal(weatherFromCover(100).low, 1);
  assert.equal(weatherFromCover(0).cover, 0);
  const time = { now: () => new Date('2026-12-14T15:00:00+09:00') };
  const fixed = createWeather({ params: { clouds: 70 }, time, site: SITE, fetchFn: () => { throw new Error('보내면 안 돼요'); } });
  fixed.update(0.1);
  assert.equal(fixed.source, 'param');
  assert.equal(fixed.cover, 0.7);
  const offline = createWeather({ params: { capture: true }, time, site: SITE, fetchFn: () => { throw new Error('찍을 때는 보내지 않아요'); } });
  offline.update(0.1);
  assert.equal(offline.source, 'default');
  assert.equal(offline.cover, DEFAULT_WEATHER.cover);
});

test('받아 오면 그 값으로 바뀌어요', async () => {
  const time = { now: () => new Date('2026-12-14T15:00:00+09:00') };
  let calls = 0;
  const w = createWeather({ params: {}, time, site: SITE, fetchFn: async () => { calls++; return { ok: true, json: async () => DATA }; } });
  w.update(0.016);
  await new Promise((r) => setTimeout(r, 10));
  w.update(0.016);
  assert.equal(calls, 1);
  assert.equal(w.source, 'live');
  assert.equal(w.cover, 0.8);
});
