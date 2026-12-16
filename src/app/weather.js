// 실제 날씨(사용자 결정 19번): Open-Meteo에서 방 자리의 시간별 구름 양과 바람을 받아 와요.
// 바깥으로 보내는 요청은 이것 하나뿐이고, 보내는 값은 방의 위치 좌표(소수 둘째 자리)예요.
// 받아 오지 못하면(Claude 페이지 링크, 연결 끊김) 옅은 구름이 조금 낀 하늘로 그대로 보여요.
// 주소 값 clouds=0~100으로 구름 양을 정해 볼 수 있어요(화면 확인용, 이때는 받아 오지 않아요).
// 비와 눈, 안개는 4단계(하늘과 날씨)에서 이 값(code)을 써서 만들어요.

/** 받아 오지 못했을 때의 하늘: 옅은 구름 조금 */
export const DEFAULT_WEATHER = Object.freeze({ cover: 0.25, low: 0.15, mid: 0.1, high: 0.15, code: 1, windSpeed: 3, windDir: 290 });
const REFRESH_MS = 30 * 60 * 1000; // 30분마다 새로 받아요
const RETRY_MS = 5 * 60 * 1000; // 못 받으면 5분 뒤에 다시 해 봐요
const PICK_MS = 60 * 1000; // 1분마다 방의 시각에 맞는 시간을 다시 골라요

export function weatherUrl(site) {
  return `https://api.open-meteo.com/v1/forecast?latitude=${site.lat.toFixed(2)}&longitude=${site.lon.toFixed(2)}`
    + '&hourly=cloud_cover,cloud_cover_low,cloud_cover_mid,cloud_cover_high,weather_code,wind_speed_10m,wind_direction_10m,temperature_2m'
    + '&past_days=2&forecast_days=3&wind_speed_unit=ms&timezone=Asia%2FSeoul';
}

/** 받은 시간별 자료에서 t(밀리초)에 가장 가까운 시각의 값을 골라요. 90분 넘게 떨어져 있으면 null */
export function pickHour(data, t) {
  const h = data && data.hourly;
  if (!h || !Array.isArray(h.time)) return null;
  let best = -1, bestD = Infinity;
  for (let i = 0; i < h.time.length; i++) {
    const d = Math.abs(Date.parse(`${h.time[i]}:00+09:00`) - t);
    if (d < bestD) { bestD = d; best = i; }
  }
  if (best < 0 || !(bestD <= 90 * 60 * 1000)) return null;
  const pct = (key) => {
    const v = h[key]?.[best];
    return Number.isFinite(v) ? Math.max(0, Math.min(1, v / 100)) : null;
  };
  const num = (key, fallback) => (Number.isFinite(h[key]?.[best]) ? h[key][best] : fallback);
  const cover = pct('cloud_cover');
  if (cover == null) return null;
  return {
    cover,
    low: pct('cloud_cover_low') ?? cover,
    mid: pct('cloud_cover_mid') ?? 0,
    high: pct('cloud_cover_high') ?? 0,
    code: num('weather_code', 0),
    windSpeed: num('wind_speed_10m', 3),
    windDir: num('wind_direction_10m', 270),
    temp: num('temperature_2m', null), // 바깥 기온(°C). 없으면 null
  };
}

/** 주소 값 clouds(0~100)로 정한 하늘 */
export function weatherFromCover(percent) {
  const c = Math.max(0, Math.min(1, percent / 100));
  return { ...DEFAULT_WEATHER, cover: c, low: c, mid: c * 0.6, high: c * 0.4, code: c > 0.85 ? 3 : c > 0.4 ? 2 : c > 0.1 ? 1 : 0 };
}

/**
 * ctx.weather를 만들어요. 값: cover·low·mid·high(0~1, 구름 덮인 비율), code(WMO 날씨 부호),
 * windSpeed(초속 m), windDir(바람이 불어오는 쪽, 북쪽에서 시계 방향 도), source('default'|'live'|'param').
 * update(dt)를 매 프레임 불러요. 값이 바뀌면 몇십 초에 걸쳐 천천히 옮겨 가요.
 */
export function createWeather({ params, time, site, fetchFn = globalThis.fetch }) {
  const w = { ...DEFAULT_WEATHER, source: 'default', update };
  let target = { ...DEFAULT_WEATHER };
  let data = null, nextFetch = 0, nextPick = 0, first = true;

  const online = params.clouds == null && !params.capture && typeof fetchFn === 'function';
  if (params.clouds != null) {
    target = weatherFromCover(params.clouds);
    Object.assign(w, target, { source: 'param' });
  }

  async function load() {
    nextFetch = Date.now() + RETRY_MS;
    try {
      const res = await fetchFn(weatherUrl(site), { cache: 'no-store' });
      if (!res.ok) return;
      const json = await res.json();
      if (!pickHour(json, time.now().getTime())) return;
      data = json;
      nextFetch = Date.now() + REFRESH_MS;
      nextPick = 0;
    } catch {
      // 받아 오지 못해도 방은 그대로예요.
    }
  }

  function update(dt) {
    if (online && Date.now() >= nextFetch) load();
    if (data && Date.now() >= nextPick) {
      nextPick = Date.now() + PICK_MS;
      const picked = pickHour(data, time.now().getTime());
      if (picked) {
        target = picked;
        w.source = 'live';
        w.code = picked.code;
        w.temp = picked.temp; // 방 온도 계산(src/life/roomTemp.js)이 써요
        if (first) { Object.assign(w, picked); first = false; }
      }
    }
    // 구름 양과 바람은 천천히 바뀌어요(약 20초).
    const k = 1 - Math.exp(-Math.max(0, dt) / 20);
    for (const key of ['cover', 'low', 'mid', 'high', 'windSpeed']) w[key] += (target[key] - w[key]) * k;
    let dd = ((target.windDir - w.windDir + 540) % 360) - 180;
    w.windDir = (w.windDir + dd * k + 360) % 360;
  }
  return w;
}
