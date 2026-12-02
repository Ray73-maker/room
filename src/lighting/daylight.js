// 맑은 날 햇빛과 하늘빛의 밝기·색을 해 고도에서 구해요. three나 화면에 기대지 않는 순수한 계산이에요.
//
// 단위(빌드 계약): 장면 단위 1 = 1000 lux = 1000 cd/m².
// 색은 선형 sRGB이고, 따로 적지 않으면 휘도(0.2126R + 0.7152G + 0.0722B)가 1이 되게 맞춰 둬요.
// 그래야 "밝기 × 색"에서 밝기가 그대로 조도(휘도) 값이 돼요.

const RAD = Math.PI / 180;

export const LUMA = [0.2126, 0.7152, 0.0722];

export const luminance = (c) => c[0] * LUMA[0] + c[1] * LUMA[1] + c[2] * LUMA[2];

/** 휘도가 1이 되게 색을 맞춰요. */
export function normalizeLuma(c) {
  const l = luminance(c);
  return l > 1e-9 ? [c[0] / l, c[1] / l, c[2] / l] : [1, 1, 1];
}

const lerp = (a, b, t) => a + (b - a) * t;
const clamp01 = (x) => Math.min(1, Math.max(0, x));
export const smoothstep = (e0, e1, x) => {
  const t = clamp01((x - e0) / (e1 - e0));
  return t * t * (3 - 2 * t);
};

/** 표(오름차순 [x, 값…] 줄들)에서 x에 해당하는 값을 선형 보간으로 구해요. */
function sampleTable(table, x) {
  if (x <= table[0][0]) return table[0];
  const last = table[table.length - 1];
  if (x >= last[0]) return last;
  let i = 1;
  while (table[i][0] < x) i++;
  const a = table[i - 1];
  const b = table[i];
  const t = (x - a[0]) / (b[0] - a[0]);
  return a.map((v, k) => (typeof v === 'number' ? lerp(v, b[k], t) : v.map((c, j) => lerp(c, b[k][j], t))));
}

/** 대기 밖 햇빛의 조도 (장면 단위 = 킬로럭스) */
export const SOLAR_CONSTANT_KLX = 133.8;

/**
 * 빛의 삼원색별 대기 광학 두께(천정 방향). 레일리 산란 + 맑은 겨울 도시의 옅은 먼지.
 * 파랑이 가장 많이 걸러져서 해가 낮을수록 붉어져요.
 */
const OPTICAL_DEPTH = [0.174, 0.274, 0.482];

/** 상대 대기 질량 (Kasten–Young 1989). 해가 낮을수록 빛이 공기를 길게 지나요. */
export function airMass(elevationDeg) {
  const el = Math.max(elevationDeg, -0.9);
  return 1 / (Math.sin(el * RAD) + 0.50572 * Math.pow(el + 6.07995, -1.6364));
}

/**
 * 직사광(햇빛)의 세기와 색.
 * @param {number} elevationDeg 해 고도(굴절 보정 포함, 도)
 * @returns {{illuminance:number, color:number[], visible:number}}
 *   illuminance: 해를 정면으로 받는 면의 조도(장면 단위). 해가 지평선 아래면 0.
 *   color: 휘도 1로 맞춘 선형 sRGB. visible: 해 원반이 지평선 위로 나온 정도(0~1).
 */
export function sunLight(elevationDeg) {
  // 해 원반(반지름 약 0.27°)이 지평선에 걸치는 동안 부드럽게 꺼져요.
  const visible = smoothstep(-0.75, 0.3, elevationDeg);
  const m = airMass(elevationDeg);
  const t = OPTICAL_DEPTH.map((tau) => Math.exp(-tau * m));
  const lum = luminance(t);
  return {
    illuminance: SOLAR_CONSTANT_KLX * lum * visible,
    color: normalizeLuma(t),
    visible,
  };
}

/** 맑은 하늘이 수평면에 주는 조도(럭스). [해 고도, log10(럭스)] */
const SKY_LUX_TABLE = [
  [-18, 0.08],
  [-12, 0.09],
  [-9, 0.3],
  [-6, 3.4],
  [-4, 25],
  [-2, 150],
  [-0.8, 450],
  [0, 730],
  [2, 1900],
  [5, 3600],
  [10, 5500],
  [20, 9000],
  [30, 12000],
  [45, 14500],
  [60, 16000],
  [90, 18000],
].map(([el, lux]) => [el, Math.log10(lux)]);

/**
 * 하늘빛(해를 뺀 하늘 전체)이 수평면에 주는 조도. 장면 단위(킬로럭스).
 * 밤에는 도시 불빛에 물든 하늘(약 0.08 lux)이 바닥값이에요.
 */
export function skyIlluminance(elevationDeg) {
  return Math.pow(10, sampleTable(SKY_LUX_TABLE, elevationDeg)[1]) / 1000;
}

/**
 * 하늘색 표. [해 고도, 천정 색, 지평선 색, 지평선/천정 밝기 비, 해 쪽 노을 색, 노을 세기]
 * 색은 비율만 뜻해요(휘도는 뒤에서 맞춰요).
 */
const SKY_COLOR_TABLE = [
  [-18, [0.12, 0.14, 0.22], [0.55, 0.42, 0.33], 3.0, [1.0, 0.45, 0.3], 0.0],
  [-12, [0.1, 0.14, 0.32], [0.5, 0.4, 0.38], 3.0, [1.0, 0.42, 0.3], 0.3],
  [-6, [0.1, 0.18, 0.6], [0.55, 0.42, 0.6], 5.0, [1.0, 0.4, 0.3], 2.0],
  [-3, [0.14, 0.24, 0.75], [0.95, 0.55, 0.42], 6.0, [1.0, 0.45, 0.25], 2.5],
  [0, [0.2, 0.32, 0.85], [1.0, 0.66, 0.45], 5.0, [1.0, 0.5, 0.22], 1.8],
  [3, [0.22, 0.38, 0.95], [0.95, 0.78, 0.62], 4.0, [1.0, 0.6, 0.3], 1.0],
  [8, [0.2, 0.4, 1.0], [0.75, 0.8, 0.95], 3.5, [1.0, 0.75, 0.5], 0.4],
  [20, [0.2, 0.42, 1.0], [0.62, 0.78, 1.0], 3.0, [1.0, 0.9, 0.8], 0.0],
  [90, [0.2, 0.42, 1.0], [0.62, 0.78, 1.0], 3.0, [1.0, 0.9, 0.8], 0.0],
];

/** 지평선 쪽으로 밝아지는 정도를 정하는 지수: L(θ) = Lz · (1 + (h − 1)(1 − cosθ)^p) */
export const SKY_HORIZON_POWER = 3;

/**
 * 하늘 돔을 그릴 때 쓰는 값들.
 * @returns {{zenith:number[], horizon:number[], glow:number[], illuminance:number, mean:number[]}}
 *   zenith·horizon: 천정과 지평선의 복사휘도(장면 단위, 선형 sRGB).
 *   glow: 해 쪽 지평선에 더하는 노을빛. illuminance: 하늘이 수평면에 주는 조도.
 *   mean: 하늘 전체의 평균 색(휘도 1). 방 안으로 들어오는 하늘빛의 색으로 써요.
 */
export function skyState(elevationDeg) {
  const [, zc, hc, ratio, gc, glowAmount] = sampleTable(SKY_COLOR_TABLE, elevationDeg);
  const E = skyIlluminance(elevationDeg);
  // 수평면 조도 E = π·Lz·(1 + (h − 1)·k), k = 2 / ((p + 1)(p + 2))
  const k = 2 / ((SKY_HORIZON_POWER + 1) * (SKY_HORIZON_POWER + 2));
  const Lz = E / (Math.PI * (1 + (ratio - 1) * k));
  const Lh = Lz * ratio;
  const zn = normalizeLuma(zc);
  const hn = normalizeLuma(hc);
  const gn = normalizeLuma(gc);
  const zenith = zn.map((c) => c * Lz);
  const horizon = hn.map((c) => c * Lh);
  const glow = gn.map((c) => c * Lh * glowAmount);
  // 평균 색: 천정 몫(1 − k)과 지평선 몫(h·k)으로 섞어요. 창은 낮은 하늘을 더 많이 보니까 지평선 몫을 두 배로 쳐요.
  const mean = normalizeLuma(zn.map((c, i) => c * (1 - k) + hn[i] * ratio * k * 2));
  return { zenith, horizon, glow, illuminance: E, mean };
}

/** 창밖 먼 땅의 반사율과 색(흐릿한 도시 풍경을 뭉뚱그린 값) */
export const GROUND_ALBEDO = 0.18;
export const GROUND_TINT = normalizeLuma([0.52, 0.5, 0.46]);

/**
 * 색온도(켈빈)를 선형 sRGB 색(휘도 1)으로 바꿔요. 전등 색에 써요.
 * Krystek(1985)의 흑체 궤적 근사 → xy → XYZ → 선형 sRGB.
 */
export function kelvinToLinear(kelvin) {
  const T = Math.min(15000, Math.max(1667, kelvin));
  const u = (0.860117757 + 1.54118254e-4 * T + 1.28641212e-7 * T * T) /
    (1 + 8.42420235e-4 * T + 7.08145163e-7 * T * T);
  const v = (0.317398726 + 4.22806245e-5 * T + 4.20481691e-8 * T * T) /
    (1 - 2.89741816e-5 * T + 1.61456053e-7 * T * T);
  const x = (3 * u) / (2 * u - 8 * v + 4);
  const y = (2 * v) / (2 * u - 8 * v + 4);
  const X = x / y;
  const Z = (1 - x - y) / y;
  const r = 3.2404542 * X - 1.5371385 - 0.4985314 * Z;
  const g = -0.969266 * X + 1.8760108 + 0.041556 * Z;
  const b = 0.0556434 * X - 0.2040259 + 1.0572252 * Z;
  return normalizeLuma([Math.max(0, r), Math.max(0, g), Math.max(0, b)]);
}
