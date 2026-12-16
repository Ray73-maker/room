// 창밖의 계절 색이에요. 방의 날짜(한 해의 몇째 날)를 따라 바뀌어요.
// 색은 sRGB로 적고, 쓸 때 three의 선형 색으로 바꿔요.
import { Color } from 'three';

// [한 해의 날, { 풀밭, 갈대·모래톱, 활엽수 숲, 소나무, 모래, 바위, 물 }]
const KEYS = [
  [15, { grass: '#847d55', reed: '#967f55', decid: '#6f6457', pine: '#37452f', sand: '#c4b797', rock: '#a29e95', water: '#4c5a60' }],
  [75, { grass: '#858058', reed: '#957f58', decid: '#6d6152', pine: '#3a4a31', sand: '#c4b797', rock: '#a29e95', water: '#4f5e62' }],
  [105, { grass: '#8fa45c', reed: '#a7a87a', decid: '#93a466', pine: '#3e5233', sand: '#c4b797', rock: '#a29e95', water: '#4d6063' }],
  [135, { grass: '#6f9a45', reed: '#86a05c', decid: '#5f8a3e', pine: '#3a5230', sand: '#c2b593', rock: '#9f9b92', water: '#4a5e60' }],
  [200, { grass: '#5f8a3a', reed: '#6f9248', decid: '#3f6a2f', pine: '#344a2c', sand: '#c2b593', rock: '#9f9b92', water: '#4b5f5c' }],
  [260, { grass: '#79904a', reed: '#93995c', decid: '#4f7134', pine: '#354b2d', sand: '#c2b593', rock: '#9f9b92', water: '#4b5d5e' }],
  [292, { grass: '#ad9a5c', reed: '#c2ad78', decid: '#a5713a', pine: '#3a4c2f', sand: '#c4b797', rock: '#a29e95', water: '#4b5a5f' }],
  [318, { grass: '#93865a', reed: '#9c8558', decid: '#87674a', pine: '#384a2f', sand: '#c4b797', rock: '#a29e95', water: '#4c5a60' }],
  [345, { grass: '#857e56', reed: '#977f56', decid: '#716558', pine: '#37452f', sand: '#c4b797', rock: '#a29e95', water: '#4c5a60' }],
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

// 나무 갈래별 잎 색과 잎이 달린 정도: [한 해의 날, 색, 잎(0~1)]. 서울 둘레 자연림에 실제로 자라는 나무예요.
// (동백·대나무 같은 남부 나무와 아까시·은행나무처럼 사람이 들여온 나무는 넣지 않았어요.)
// 4월 1일이 91째 날, 5월 1일이 121째, 10월 1일이 274째, 11월 1일이 305째 날이에요.
const SPECIES = {
  // 참나무(신갈·상수리): 4월 말에 잎이 나고, 가을엔 누렇다가 갈색이 돼요. 마른 잎이 겨우내 조금 달려 있어요.
  oak: [[20, '#8a6c4e', 0.22], [104, '#8a6c4e', 0.16], [114, '#a9b868', 0.45], [132, '#6e9846', 0.95], [170, '#46702f', 1], [262, '#4f6d31', 1], [292, '#93803c', 1], [306, '#9d6c3a', 0.85], [322, '#8a6646', 0.45], [340, '#8a6c4e', 0.25]],
  // 느티나무: 4월 중순 연두, 10월 말 주황빛 갈색으로 물들어요.
  zelkova: [[20, '#7a6a55', 0], [102, '#7a6a55', 0], [110, '#b3c66a', 0.5], [126, '#7aa24a', 1], [200, '#4a7533', 1], [272, '#617a3a', 1], [292, '#c48a3c', 1], [304, '#b86d36', 0.75], [316, '#9c6c45', 0.25], [326, '#7a6a55', 0]],
  // 오리나무: 물가와 낮은 습지. 늦게까지 푸르다가 갈색으로 져요.
  alder: [[20, '#6f6050', 0], [104, '#6f6050', 0], [114, '#93b05a', 0.6], [128, '#5d893e', 1], [200, '#3d6531', 1], [300, '#56693b', 1], [314, '#6f6c45', 0.55], [328, '#6f6050', 0]],
  // 단풍나무: 10월 말~11월 초에 붉게 물들어요.
  maple: [[20, '#76604f', 0], [100, '#76604f', 0], [108, '#b49a5a', 0.4], [122, '#86a64c', 1], [200, '#4d7a35', 1], [280, '#6b7a36', 1], [294, '#c4582f', 1], [306, '#b8352a', 1], [316, '#9a3a2c', 0.55], [326, '#76604f', 0]],
  // 산벚나무: 4월 중순 잎과 함께 연분홍 꽃, 가을엔 일찍 주황빛으로 물들어요.
  cherry: [[20, '#6e5a4c', 0], [97, '#6e5a4c', 0], [101, '#f1dde0', 0.7], [109, '#efd9d6', 0.75], [116, '#90874e', 0.8], [132, '#5c8540', 1], [250, '#56703a', 1], [274, '#bb6431', 1], [288, '#a34c31', 0.6], [300, '#6e5a4c', 0]],
  // 진달래(숲 가장자리 떨기나무): 4월 초 잎보다 먼저 진분홍 꽃
  azalea: [[20, '#6c5a4c', 0], [91, '#6c5a4c', 0], [96, '#d66aa2', 0.85], [110, '#cf6aa0', 0.85], [122, '#7f9e4e', 1], [200, '#4f7a37', 1], [284, '#9a5b34', 1], [300, '#8c4b33', 0.5], [312, '#6c5a4c', 0]],
  // 싸리(들판의 떨기나무): 8월 말~9월에 자주색 꽃, 가을엔 노랗게
  lespedeza: [[20, '#7d6c57', 0], [110, '#7d6c57', 0], [126, '#82a453', 1], [222, '#557f3a', 1], [236, '#8f6a9e', 1], [258, '#6f8243', 1], [290, '#b39a4a', 1], [308, '#8c7752', 0.4], [320, '#7d6c57', 0]],
};
const SPECIES_LINEAR = Object.fromEntries(Object.entries(SPECIES).map(([k, keys]) => [k, keys.map(([d, c, a]) => [d, new Color(c), a])]));

/** 그 나무 갈래의 그날 잎 색(선형 Color)과 잎이 달린 정도(0~1). 소나무는 늘 푸르고, 버드나무는 늘어진 가지 색이에요. */
export function speciesLeaf(species, doy, pal) {
  if (species === 'pine') return { color: pal.pine.clone(), amount: 1 };
  if (species === 'willow') return { color: willowColor(doy), amount: 1 };
  const keys = SPECIES_LINEAR[species] || SPECIES_LINEAR.oak;
  const n = keys.length;
  let i = n - 1;
  for (let k = 0; k < n; k++) if (keys[k][0] <= doy) i = k;
  const [d0, a, aa] = keys[i];
  const [d1raw, b, ba] = keys[(i + 1) % n];
  const d1 = d1raw <= d0 ? d1raw + 365 : d1raw;
  const d = doy < d0 ? doy + 365 : doy;
  const t = Math.min(1, Math.max(0, (d - d0) / (d1 - d0)));
  return { color: a.clone().lerp(b, t), amount: aa + (ba - aa) * t };
}

export const SPECIES_NAMES = ['pine', 'willow', ...Object.keys(SPECIES)];
