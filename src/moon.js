// 달과 별의 자리를 계산해요. 해 위치(src/sun.js)처럼 실제 시각과 방의 자리(북위·동경)를 따라요.
// 달: Paul Schlyter의 「How to compute planetary positions」 방법(궤도 요소 + 주요 섭동 항)으로, 오차는 수 분각이에요.
//     지구 표면에서 본 자리(시차 약 1°)까지 바로잡아요. 위상(차고 이지러짐)은 해와 달의 방향으로 셰이더가 그려요.
// 별: 어느 시각에 하늘이 얼마나 돌았는지(지방 항성시)를 돌려줘요. 별의 자리는 이 값으로 하늘 셰이더가 돌려요.
import { SITE } from './sun.js';

const RAD = Math.PI / 180;
const DEG = 180 / Math.PI;
const rev = (x) => ((x % 360) + 360) % 360;
const sin = (d) => Math.sin(d * RAD);
const cos = (d) => Math.cos(d * RAD);

function julianDay(date) {
  return date.getTime() / 86400000 + 2440587.5;
}

/** 지방 항성시(도): 이 각만큼 하늘(별)이 남쪽 자오선을 지나 서쪽으로 돌아가 있어요. */
export function localSiderealDeg(date, lon = SITE.lon) {
  const d = julianDay(date) - 2451545.0;
  return rev(280.46061837 + 360.98564736629 * d + lon);
}

/** 적경·적위(도)를 방위각(북쪽에서 시계 방향)·고도(도)로 바꿔요. */
export function equatorialToHorizontal(raDeg, decDeg, date, lat = SITE.lat, lon = SITE.lon) {
  const H = rev(localSiderealDeg(date, lon) - raDeg);
  const sinAlt = sin(decDeg) * sin(lat) + cos(decDeg) * cos(lat) * cos(H);
  const alt = Math.asin(Math.max(-1, Math.min(1, sinAlt))) * DEG;
  const y = -cos(decDeg) * sin(H);
  const x = sin(decDeg) * cos(lat) - cos(decDeg) * sin(lat) * cos(H);
  return { azimuth: rev(Math.atan2(y, x) * DEG), elevation: alt };
}

/** 해의 황경(도). 위상 계산에만 써요. */
function sunEcliptic(d) {
  const w = 282.9404 + 4.70935e-5 * d;
  const e = 0.016709 - 1.151e-9 * d;
  const M = rev(356.047 + 0.9856002585 * d);
  const E = M + e * DEG * sin(M) * (1 + e * cos(M));
  const xv = cos(E) - e;
  const yv = Math.sqrt(1 - e * e) * sin(E);
  const v = Math.atan2(yv, xv) * DEG;
  return { lon: rev(v + w), M, w };
}

/**
 * 달의 자리와 위상.
 * @returns {{ra:number, dec:number, azimuth:number, elevation:number, distanceKm:number, illuminated:number, waxing:boolean, eclLon:number, eclLat:number}}
 *   ra·dec·azimuth·elevation·eclLon·eclLat은 도, illuminated는 밝은 부분의 비율(0 그믐~1 보름), waxing은 차오르는 중인지예요.
 */
export function moonPosition(date, lat = SITE.lat, lon = SITE.lon) {
  // Schlyter의 날수: 1999-12-31 0시(세계시)부터
  const d = julianDay(date) - 2451543.5;
  const N = rev(125.1228 - 0.0529538083 * d);
  const i = 5.1454;
  const w = rev(318.0634 + 0.1643573223 * d);
  const a = 60.2666; // 지구 반지름 단위
  const e = 0.0549;
  const M = rev(115.3654 + 13.0649929509 * d);
  // 케플러 방정식
  let E = M + e * DEG * sin(M) * (1 + e * cos(M));
  for (let k = 0; k < 5; k++) E = E - (E - e * DEG * sin(E) - M) / (1 - e * cos(E));
  const xv = a * (cos(E) - e);
  const yv = a * Math.sqrt(1 - e * e) * sin(E);
  const v = Math.atan2(yv, xv) * DEG;
  let r = Math.hypot(xv, yv);
  const xh = r * (cos(N) * cos(v + w) - sin(N) * sin(v + w) * cos(i));
  const yh = r * (sin(N) * cos(v + w) + cos(N) * sin(v + w) * cos(i));
  const zh = r * sin(v + w) * sin(i);
  let eclLon = Math.atan2(yh, xh) * DEG;
  let eclLat = Math.atan2(zh, Math.hypot(xh, yh)) * DEG;

  // 주요 섭동 항(해의 당김)
  const sun = sunEcliptic(d);
  const Ms = sun.M;
  const Ls = rev(Ms + sun.w);
  const Lm = rev(N + w + M);
  const D = rev(Lm - Ls);
  const F = rev(Lm - N);
  eclLon += -1.274 * sin(M - 2 * D) + 0.658 * sin(2 * D) - 0.186 * sin(Ms) - 0.059 * sin(2 * M - 2 * D)
    - 0.057 * sin(M - 2 * D + Ms) + 0.053 * sin(M + 2 * D) + 0.046 * sin(2 * D - Ms) + 0.041 * sin(M - Ms)
    - 0.035 * sin(D) - 0.031 * sin(M + Ms) - 0.015 * sin(2 * F - 2 * D) + 0.011 * sin(M - 4 * D);
  eclLat += -0.173 * sin(F - 2 * D) - 0.055 * sin(M - F - 2 * D) - 0.046 * sin(M + F - 2 * D) + 0.033 * sin(F + 2 * D) + 0.017 * sin(2 * M + F);
  r += -0.58 * cos(M - 2 * D) - 0.46 * cos(2 * D);
  eclLon = rev(eclLon);

  // 황도 → 적도 좌표
  const ecl = 23.4393 - 3.563e-7 * d;
  const xe = cos(eclLon) * cos(eclLat);
  const ye = sin(eclLon) * cos(eclLat) * cos(ecl) - sin(eclLat) * sin(ecl);
  const ze = sin(eclLon) * cos(eclLat) * sin(ecl) + sin(eclLat) * cos(ecl);
  const ra = rev(Math.atan2(ye, xe) * DEG);
  const dec = Math.atan2(ze, Math.hypot(xe, ye)) * DEG;

  // 지구 표면에서 보면 달이 시차만큼 조금 낮아요(약 1°).
  const h = equatorialToHorizontal(ra, dec, date, lat, lon);
  const parallax = Math.asin(1 / r) * DEG;
  const elevation = h.elevation - parallax * cos(h.elevation);

  // 위상: 해와 달 사이 각(이각)으로 밝은 부분의 비율을 어림해요.
  const elong = Math.acos(Math.max(-1, Math.min(1, cos(eclLat) * cos(eclLon - sun.lon)))) * DEG;
  const illuminated = (1 - cos(elong)) / 2;
  const waxing = rev(eclLon - sun.lon) < 180;

  return { ra, dec, azimuth: h.azimuth, elevation, distanceKm: r * 6378.14, illuminated, waxing, eclLon, eclLat };
}

// 맨눈에 잘 보이는 밝은 별(적경°, 적위°, 등급, 빛깔 0 푸름 ~ 1 붉음). 2000년 기준 자리예요.
// 나머지 흐린 별은 하늘 셰이더가 코드로 흩뿌려요(src/outside/shading.js).
export const BRIGHT_STARS = [
  ['시리우스', 101.287, -16.716, -1.46, 0.3], ['아르크투루스', 213.915, 19.182, -0.05, 0.8], ['직녀성(베가)', 279.234, 38.784, 0.03, 0.2],
  ['카펠라', 79.172, 45.998, 0.08, 0.6], ['리겔', 78.634, -8.202, 0.13, 0.1], ['프로키온', 114.825, 5.225, 0.34, 0.45],
  ['베텔게우스', 88.793, 7.407, 0.5, 1.0], ['견우성(알타이르)', 297.696, 8.868, 0.76, 0.35], ['알데바란', 68.98, 16.509, 0.86, 0.9],
  ['스피카', 201.298, -11.161, 0.97, 0.1], ['안타레스', 247.352, -26.432, 1.0, 1.0], ['폴룩스', 116.329, 28.026, 1.14, 0.75],
  ['포말하우트', 344.413, -29.622, 1.16, 0.35], ['데네브', 310.358, 45.28, 1.25, 0.3], ['레굴루스', 152.093, 11.967, 1.35, 0.2],
  ['카스토르', 113.65, 31.888, 1.58, 0.3], ['벨라트릭스', 81.283, 6.35, 1.64, 0.15], ['알닐람', 84.053, -1.202, 1.69, 0.1],
  ['알니타크', 85.19, -1.943, 1.74, 0.1], ['민타카', 83.002, -0.299, 2.23, 0.1], ['사이프', 86.939, -9.67, 2.06, 0.1],
  ['북극성', 37.955, 89.264, 1.98, 0.55], ['두베', 165.932, 61.751, 1.79, 0.7], ['메라크', 165.46, 56.382, 2.37, 0.3],
  ['페크다', 178.458, 53.695, 2.44, 0.3], ['메그레즈', 183.857, 57.033, 3.31, 0.3], ['알리오스', 193.507, 55.96, 1.77, 0.3],
  ['미자르', 200.981, 54.925, 2.27, 0.3], ['알카이드', 206.885, 49.313, 1.86, 0.2], ['셰다르', 10.127, 56.537, 2.24, 0.7],
  ['카프', 2.295, 59.15, 2.28, 0.4], ['감마 카시오페이아', 14.177, 60.717, 2.15, 0.2], ['루크바', 21.454, 60.235, 2.68, 0.35],
  ['세긴', 28.599, 63.67, 3.37, 0.25],
];
