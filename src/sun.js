// 해 위치 계산 (NOAA 태양 위치 계산식).
// 방위각은 북쪽에서 시계 방향(동 90°, 남 180°, 서 270°), 고도는 지평선 위가 양수예요.
// 3D 좌표는 +X 동쪽, +Y 위, +Z 남쪽이에요.

const RAD = Math.PI / 180;
const DEG = 180 / Math.PI;

/** 방의 위치: 한남동 한강 가(2026-12-14, 사용자가 맡겨서 고름: 남산을 등지고 한강을 남쪽으로 마주하는 자리). 공개 저장소라 소수 둘째 자리까지만 적어요. */
export const SITE = Object.freeze({ lat: 37.54, lon: 127.01, tzHours: 9 });

/** 처음 인수인계 문서의 해 위치 검산값을 낸 자리(서울대학교 관악캠퍼스) */
export const CHECK_SITE = Object.freeze({ lat: 37.46, lon: 126.95 });

function julianDay(date) {
  return date.getTime() / 86400000 + 2440587.5;
}

/** 대기 굴절 보정(도). 고도가 낮을수록 커져요. */
function refractionDeg(elevDeg) {
  if (elevDeg > 85) return 0;
  const t = Math.tan(elevDeg * RAD);
  let arcsec;
  if (elevDeg > 5) {
    arcsec = 58.1 / t - 0.07 / (t * t * t) + 0.000086 / (t * t * t * t * t);
  } else if (elevDeg > -0.575) {
    arcsec = 1735 + elevDeg * (-518.2 + elevDeg * (103.4 + elevDeg * (-12.79 + elevDeg * 0.711)));
  } else {
    arcsec = -20.772 / t;
  }
  return arcsec / 3600;
}

/**
 * 주어진 순간의 해 위치.
 * @param {Date} date 순간(시간대와 무관한 절대 시각)
 * @param {number} lat 북위(도)
 * @param {number} lon 동경(도)
 * @returns {{azimuth:number, elevation:number, trueElevation:number, declination:number, eqTime:number}}
 *   azimuth·elevation은 도 단위, elevation은 굴절 보정 포함, eqTime은 균시차(분)
 */
export function sunPosition(date, lat = SITE.lat, lon = SITE.lon) {
  const jd = julianDay(date);
  const T = (jd - 2451545) / 36525;

  const L0 = (((280.46646 + T * (36000.76983 + T * 0.0003032)) % 360) + 360) % 360;
  const M = 357.52911 + T * (35999.05029 - 0.0001537 * T);
  const e = 0.016708634 - T * (0.000042037 + 0.0000001267 * T);
  const C =
    Math.sin(M * RAD) * (1.914602 - T * (0.004817 + 0.000014 * T)) +
    Math.sin(2 * M * RAD) * (0.019993 - 0.000101 * T) +
    Math.sin(3 * M * RAD) * 0.000289;
  const trueLong = L0 + C;
  const omega = 125.04 - 1934.136 * T;
  const lambda = trueLong - 0.00569 - 0.00478 * Math.sin(omega * RAD);
  const eps0 = 23 + (26 + (21.448 - T * (46.815 + T * (0.00059 - T * 0.001813))) / 60) / 60;
  const eps = eps0 + 0.00256 * Math.cos(omega * RAD);
  const decl = Math.asin(Math.sin(eps * RAD) * Math.sin(lambda * RAD));

  const y = Math.tan((eps / 2) * RAD) ** 2;
  const eqTime =
    4 *
    DEG *
    (y * Math.sin(2 * L0 * RAD) -
      2 * e * Math.sin(M * RAD) +
      4 * e * y * Math.sin(M * RAD) * Math.cos(2 * L0 * RAD) -
      0.5 * y * y * Math.sin(4 * L0 * RAD) -
      1.25 * e * e * Math.sin(2 * M * RAD));

  const utcMinutes = (((jd + 0.5) % 1) + 1) % 1 * 1440;
  const trueSolarTime = (((utcMinutes + eqTime + 4 * lon) % 1440) + 1440) % 1440;
  const hourAngle = trueSolarTime / 4 < 0 ? trueSolarTime / 4 + 180 : trueSolarTime / 4 - 180;

  const latR = lat * RAD;
  const cosZen =
    Math.sin(latR) * Math.sin(decl) + Math.cos(latR) * Math.cos(decl) * Math.cos(hourAngle * RAD);
  const zenith = Math.acos(Math.min(1, Math.max(-1, cosZen)));
  const trueElevation = 90 - zenith * DEG;

  const denom = Math.cos(latR) * Math.sin(zenith);
  let azimuth;
  if (Math.abs(denom) < 1e-9) {
    azimuth = 180;
  } else {
    const a = Math.acos(
      Math.min(1, Math.max(-1, (Math.sin(latR) * Math.cos(zenith) - Math.sin(decl)) / denom)),
    );
    azimuth = hourAngle > 0 ? (a * DEG + 180) % 360 : (540 - a * DEG) % 360;
  }

  return {
    azimuth,
    elevation: trueElevation + refractionDeg(trueElevation),
    trueElevation,
    declination: decl * DEG,
    eqTime,
  };
}

/**
 * 방위각·고도를 해 쪽을 가리키는 단위 벡터로 바꿔요. (+X 동, +Y 위, +Z 남)
 * @returns {[number, number, number]}
 */
export function sunDirection(azimuthDeg, elevationDeg) {
  const az = azimuthDeg * RAD;
  const el = elevationDeg * RAD;
  return [Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el)];
}

/** 한국 표준시의 연·월·일·시·분으로 Date를 만들어요. month는 1~12. */
export function kstDate(year, month, day, hour = 0, minute = 0, second = 0) {
  return new Date(Date.UTC(year, month - 1, day, hour - SITE.tzHours, minute, second));
}

/** Date를 한국 표준시의 구성 요소로 풀어요. */
export function kstParts(date) {
  const d = new Date(date.getTime() + SITE.tzHours * 3600000);
  return {
    year: d.getUTCFullYear(),
    month: d.getUTCMonth() + 1,
    day: d.getUTCDate(),
    hour: d.getUTCHours(),
    minute: d.getUTCMinutes(),
    second: d.getUTCSeconds(),
  };
}

/**
 * 그날(한국 표준시)의 해 뜸·남중·해 짐 시각.
 * 해 뜸과 해 짐은 해 중심의 실제 고도가 -0.833°가 되는 순간이에요.
 * @returns {{sunrise: Date, noon: Date, sunset: Date, noonElevation: number}}
 */
export function sunTimes(year, month, day, lat = SITE.lat, lon = SITE.lon) {
  const start = kstDate(year, month, day, 0, 0).getTime();
  const elevAt = (ms) => sunPosition(new Date(ms), lat, lon).trueElevation;

  // 남중: 고도가 가장 높은 순간을 삼분 탐색으로 찾아요.
  let lo = start + 9 * 3600000;
  let hi = start + 15 * 3600000;
  for (let i = 0; i < 60; i++) {
    const m1 = lo + (hi - lo) / 3;
    const m2 = hi - (hi - lo) / 3;
    if (elevAt(m1) < elevAt(m2)) lo = m1;
    else hi = m2;
  }
  const noonMs = (lo + hi) / 2;

  const cross = (a, b) => {
    // a와 b 사이에서 고도가 -0.833°를 지나는 순간을 이분 탐색으로 찾아요.
    const target = -0.833;
    const rising = elevAt(a) < elevAt(b);
    for (let i = 0; i < 50; i++) {
      const m = (a + b) / 2;
      if (elevAt(m) < target === rising) a = m;
      else b = m;
    }
    return (a + b) / 2;
  };

  return {
    sunrise: new Date(cross(start, noonMs)),
    noon: new Date(noonMs),
    sunset: new Date(cross(noonMs, start + 24 * 3600000)),
    noonElevation: sunPosition(new Date(noonMs), lat, lon).elevation,
  };
}
