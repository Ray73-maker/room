// 창밖의 계절 색이에요. 방의 날짜(한 해의 몇째 날)를 따라 바뀌어요.
// 색은 sRGB로 적고, 쓸 때 three의 선형 색으로 바꿔요.
import { Color } from 'three';

// [한 해의 날, { 풀밭, 갈대·모래톱, 활엽수 숲, 소나무, 모래, 바위, 물 }]
const KEYS = [
  [15, { grass: '#9d916c', reed: '#b9ab84', decid: '#6f6457', pine: '#37452f', sand: '#c4b797', rock: '#a29e95', water: '#4c5a60' }],
  [75, { grass: '#9a8f66', reed: '#b5a57c', decid: '#6d6152', pine: '#3a4a31', sand: '#c4b797', rock: '#a29e95', water: '#4f5e62' }],
  [105, { grass: '#8fa45c', reed: '#a7a87a', decid: '#93a466', pine: '#3e5233', sand: '#c4b797', rock: '#a29e95', water: '#4d6063' }],
  [135, { grass: '#6f9a45', reed: '#86a05c', decid: '#5f8a3e', pine: '#3a5230', sand: '#c2b593', rock: '#9f9b92', water: '#4a5e60' }],
  [200, { grass: '#5f8a3a', reed: '#6f9248', decid: '#3f6a2f', pine: '#344a2c', sand: '#c2b593', rock: '#9f9b92', water: '#4b5f5c' }],
  [260, { grass: '#79904a', reed: '#93995c', decid: '#4f7134', pine: '#354b2d', sand: '#c2b593', rock: '#9f9b92', water: '#4b5d5e' }],
  [292, { grass: '#ad9a5c', reed: '#c2ad78', decid: '#a5713a', pine: '#3a4c2f', sand: '#c4b797', rock: '#a29e95', water: '#4b5a5f' }],
  [318, { grass: '#a49470', reed: '#bcaa82', decid: '#87674a', pine: '#384a2f', sand: '#c4b797', rock: '#a29e95', water: '#4c5a60' }],
  [345, { grass: '#9e926d', reed: '#baac85', decid: '#716558', pine: '#37452f', sand: '#c4b797', rock: '#a29e95', water: '#4c5a60' }],
];
const NAMES = Object.keys(KEYS[0][1]);
const LINEAR = KEYS.map(([day, set]) => [day, Object.fromEntries(NAMES.map((k) => [k, new Color(set[k])]))]);

/** 한 해의 몇째 날(1~366)인지 */
export function dayOfYear(year, month, day) {
  return Math.round((Date.UTC(year, month - 1, day) - Date.UTC(year, 0, 1)) / 86400000) + 1;
}

/** 그날의 색 모음 { grass, reed, decid, pine, sand, rock, water } (선형 Color) */
export function seasonPalette(doy) {
  const n = LINEAR.length;
  let i = n - 1;
  for (let k = 0; k < n; k++) if (LINEAR[k][0] <= doy) i = k;
  const [d0, a] = LINEAR[i];
  const [d1raw, b] = LINEAR[(i + 1) % n];
  const d1 = d1raw <= d0 ? d1raw + 365 : d1raw;
  const d = doy < d0 ? doy + 365 : doy;
  const t = Math.min(1, Math.max(0, (d - d0) / (d1 - d0)));
  const out = {};
  for (const k of NAMES) out[k] = a[k].clone().lerp(b[k], t);
  return out;
}

/** 활엽수에 잎이 달린 정도(0~1): 4월 중순에 돋고 5월에 가득, 10월 말부터 떨어져 11월 말에 다 져요. */
export function leafAmount(doy) {
  const k = (a, b, x) => Math.min(1, Math.max(0, (x - a) / (b - a)));
  if (doy < 200) return k(100, 128, doy);
  return 1 - k(295, 330, doy);
}

/** 버들가지 색: 겨울엔 노르스름한 가지, 이른 봄 연두, 여름 초록, 가을 노랑 */
const WILLOW = [[15, '#8c8660'], [70, '#9c975e'], [100, '#a7bf5a'], [140, '#7fa046'], [260, '#7d9a44'], [300, '#b3a54a'], [335, '#8c8660']];
export function willowColor(doy) {
  let i = WILLOW.length - 1;
  for (let k = 0; k < WILLOW.length; k++) if (WILLOW[k][0] <= doy) i = k;
  const [d0, a] = WILLOW[i], [d1raw, b] = WILLOW[(i + 1) % WILLOW.length];
  const d1 = d1raw <= d0 ? d1raw + 365 : d1raw, d = doy < d0 ? doy + 365 : doy;
  return new Color(a).lerp(new Color(b), Math.min(1, Math.max(0, (d - d0) / (d1 - d0))));
}
