// 방마다 "빛이 얼마나 들어와 있는지"를 어림해요. 순수한 계산이라 Node에서 바로 시험할 수 있어요.
//
// 쓰는 곳: ambient.js(간접광 임시 대역)와 exposure.js(자동 노출).
// 방법: 창으로 들어오는 햇빛·하늘빛과 켜진 전등의 광속(Φ)을 더하고,
//       방을 하나의 적분구처럼 보아 평균 조도를 구해요:  E간접 = ρ·Φ / (A·(1 − ρ))
// 단위: 조도 = 장면 단위(킬로럭스), 광속 = 킬로루멘, 넓이 = m².

import { GROUND_ALBEDO, kelvinToLinear, luminance, normalizeLuma } from './daylight.js';

/** 방 안 표면의 평균 반사율 (흰 벽·천장, 밝은 나무 바닥, 흰 가구) */
export const MEAN_REFLECTANCE = 0.62;
/** 전등 기구가 낸 빛 중 방으로 나오는 비율 */
export const FIXTURE_EFFICIENCY = 0.85;
/** 창유리(복층)의 투과율 */
export const GLASS_TRANSMITTANCE = 0.8;
/** 블라인드 날개의 폭/간격 비 */
const SLAT_RATIO = 1.15;
/** 바닥(밝은 나무)에서 튀어 오른 빛에 묻는 색 */
const FLOOR_TINT = normalizeLuma([1.0, 0.82, 0.6]);
/** 흰 벽에서 튄 빛에 묻는 색(거의 무색) */
const WALL_TINT = normalizeLuma([1.0, 0.985, 0.955]);

const clamp01 = (x) => Math.min(1, Math.max(0, x));

/** 방 안쪽 겉넓이(바닥 + 천장 + 벽) */
export function roomSurfaceArea(room, ceilingH) {
  const w = room.x1 - room.x0;
  const d = room.z1 - room.z0;
  return 2 * w * d + 2 * (w + d) * ceilingH;
}

/**
 * 가로 블라인드가 빛을 통과시키는 비율.
 * @param {number} raised 올린 정도(0 = 다 내림, 1 = 다 올림)
 * @param {number} tiltDeg 날개 기울기(0 = 수평)
 * @param {number} profileTan 창에 수직인 면에서 본 해 고도의 탄젠트(직사광일 때만)
 * @returns {{direct:number, scattered:number, sky:number}}
 *   direct: 직사광이 그대로 지나가는 비율, scattered: 날개에 맞고 퍼져 들어오는 비율, sky: 하늘빛 비율
 */
export function blindFactors(raised = 1, tiltDeg = 0, profileTan = 0) {
  const r = clamp01(raised);
  const covered = 1 - r;
  const cosT = Math.cos((tiltDeg * Math.PI) / 180);
  const pass = clamp01(1 - SLAT_RATIO * Math.abs(profileTan)) * cosT * cosT;
  return {
    direct: r + covered * pass,
    scattered: covered * (1 - pass) * 0.35 * Math.abs(cosT),
    sky: r + covered * (0.6 * Math.abs(cosT) + 0.05),
  };
}

/** 전등 하나의 가장 밝은 방향 광도(장면 단위 = 킬로칸델라)와 빛이 퍼지는 꼴 */
export function lampPhotometry(light) {
  const flux = (light.lumens / 1000) * FIXTURE_EFFICIENCY;
  if (light.kind === 'ceiling') {
    // 아래를 보는 확산판: 광도는 cosθ를 따르고, 정면 광도 = Φ / π
    return { flux, peak: flux / Math.PI, halfAngleDeg: 90 };
  }
  // 책상 스탠드: 갓 안에서 아래로 원뿔 꼴로 퍼져요(가장자리로 갈수록 부드럽게 줄어요).
  // three의 SpotLight(penumbra p)로 적분하면 Φ = I·2π·[(1 − cosα') + 가장자리 몫]이라서 lamps.js와 같은 식을 써요.
  const halfAngleDeg = light.halfAngleDeg ?? 62;
  const penumbra = light.penumbra ?? 0.55;
  const solid = spotSolidAngle(halfAngleDeg, penumbra);
  return { flux, peak: flux / solid, halfAngleDeg, penumbra };
}

/** three SpotLight의 감쇠 smoothstep(cos α, cos(α(1 − p)), cosθ)를 반구에 적분한 등가 입체각 */
export function spotSolidAngle(halfAngleDeg, penumbra) {
  const a = (halfAngleDeg * Math.PI) / 180;
  const c0 = Math.cos(a);
  const c1 = Math.cos(a * (1 - penumbra));
  const n = 64;
  let sum = 0;
  for (let i = 0; i < n; i++) {
    const c = c0 + ((i + 0.5) / n) * (1 - c0);
    const t = c1 > c0 ? clamp01((c - c0) / (c1 - c0)) : 1;
    sum += t * t * (3 - 2 * t);
  }
  return 2 * Math.PI * (sum / n) * (1 - c0);
}

/**
 * 방마다 들어와 있는 빛을 어림해요.
 * @param {object} layout src/layout.js
 * @param {{dir:number[], illuminance:number, color:number[], elevation:number}} sun 해 (dir은 해를 가리키는 단위 벡터)
 * @param {{illuminance:number, mean:number[]}} sky daylight.skyState()의 결과
 * @param {(key:string) => any} get 상태 읽기(state.get)
 * @returns {Object<string, {ambient:number, color:number[], upColor:number[], highlight:number,
 *   sunFlux:number, skyFlux:number, lampFlux:number}>}
 *   ambient: 방 표면에 고르게 깔리는 조도(간접광 + 창에서 직접 오는 하늘빛), color: 그 빛의 색(휘도 1),
 *   upColor: 바닥에서 튀어 천장으로 가는 빛의 색, highlight: 방에서 가장 밝게 빛나는 곳의 휘도(노출 참고용)
 */
export function estimateRooms(layout, sun, sky, get) {
  const H = layout.CEILING_H;
  const rho = MEAN_REFLECTANCE;
  const out = {};

  for (const room of Object.values(layout.ROOMS)) {
    const area = roomSurfaceArea(room, H);
    let sunFlux = 0; // 직사광(바닥·벽에 햇빛 자국으로 떨어지는 몫)
    let scatterFlux = 0; // 블라인드에 맞고 퍼진 햇빛
    let skyFlux = 0;
    let lampFlux = 0;
    let highlight = 0;
    const tint = [0, 0, 0];
    const add = (flux, c) => {
      tint[0] += flux * c[0];
      tint[1] += flux * c[1];
      tint[2] += flux * c[2];
    };

    for (const win of layout.WINDOWS) {
      if (win.room !== room.id) continue;
      const a = (win.a1 - win.a0) * (win.head - win.sill);
      const f = win.facing;
      const cosInc = Math.max(0, sun.dir[0] * f[0] + sun.dir[1] * f[1] + sun.dir[2] * f[2]);
      const raised = get(`blind.${win.id}.raised`) ?? 1;
      const tilt = get(`blind.${win.id}.tiltDeg`) ?? 0;
      const horiz = sun.dir[0] * f[0] + sun.dir[2] * f[2];
      const profileTan = horiz > 1e-4 ? Math.max(0, sun.dir[1]) / horiz : 1e3;
      const blind = blindFactors(raised, tilt, profileTan);

      if (sun.illuminance > 0 && cosInc > 0) {
        const through = sun.illuminance * cosInc * a * GLASS_TRANSMITTANCE;
        sunFlux += through * blind.direct;
        scatterFlux += through * blind.scattered;
        // 바닥에 떨어진 햇빛 자국의 휘도(바닥 반사율 0.4쯤). 자국이 작으면 덜 쳐줘요.
        const patch = (0.4 * sun.illuminance * Math.max(0.15, sun.dir[1])) / Math.PI;
        highlight += patch * clamp01(cosInc * a * blind.direct);
      }

      // 창이 받는 하늘빛: 하늘 절반 + 해 쪽이면 조금 더 + 땅에서 튄 빛
      const sunSide = clamp01(horiz) * clamp01(sun.elevation / 8);
      const ground = 0.5 * GROUND_ALBEDO * (sky.illuminance + sun.illuminance * Math.max(0, sun.dir[1]));
      const vertical = 0.5 * sky.illuminance * (1 + 0.5 * sunSide) + ground;
      skyFlux += vertical * a * GLASS_TRANSMITTANCE * blind.sky;
    }

    add(sunFlux + scatterFlux, [sun.color[0] * WALL_TINT[0], sun.color[1] * WALL_TINT[1], sun.color[2] * WALL_TINT[2]]);
    add(skyFlux, sky.mean);

    for (const light of layout.LIGHTS) {
      if (light.room !== room.id || !get(`light.${light.id}.on`)) continue;
      const p = lampPhotometry(light);
      lampFlux += p.flux;
      add(p.flux, kelvinToLinear(light.colorTempK));
      // 전등 바로 아래 밝은 곳의 휘도: 천장 등은 책상 높이쯤, 스탠드는 0.4 m 아래 책상 면
      const dist = light.kind === 'ceiling' ? H - 0.75 : 0.4;
      highlight += (0.6 * p.peak) / (dist * dist) / Math.PI;
    }

    const total = sunFlux + scatterFlux + skyFlux + lampFlux;
    const ambient = (rho * total) / (area * (1 - rho)) + (skyFlux + scatterFlux) / area;
    const color = luminance(tint) > 1e-12 ? normalizeLuma(tint) : [1, 1, 1];
    out[room.id] = { ambient, color, area, highlight, sunFlux, skyFlux, lampFlux, scatterFlux };
  }

  // 열린 문으로 옆방의 빛이 조금 넘어와요.
  const base = Object.fromEntries(Object.entries(out).map(([id, r]) => [id, { ambient: r.ambient, color: r.color }]));
  for (const door of layout.DOORS) {
    const wall = layout.WALLS.find((w) => w.id === door.wall);
    if (!wall || wall.exterior) continue;
    const rooms = [...new Set(wall.faces.map((f) => f.room))];
    if (rooms.length !== 2) continue;
    const t = clamp01(get(`door.${door.id}.t`) ?? (door.open ? 1 : 0));
    if (t <= 0) continue;
    const opening = (door.a1 - door.a0) * door.head * Math.sin((t * Math.PI) / 2);
    for (const [from, to] of [rooms, [rooms[1], rooms[0]]]) {
      const src = base[from];
      const dst = out[to];
      const gain = (src.ambient * opening) / (dst.area * (1 - rho));
      const mixed = [0, 1, 2].map((i) => dst.color[i] * dst.ambient + src.color[i] * gain);
      dst.ambient += gain;
      dst.color = luminance(mixed) > 1e-12 ? normalizeLuma(mixed) : dst.color;
    }
  }

  for (const r of Object.values(out)) {
    // 천장으로 올라가는 빛은 절반쯤 바닥에서 튄 빛이라 나무색이 묻어요.
    r.upColor = normalizeLuma(r.color.map((c, i) => c * (0.5 + 0.5 * FLOOR_TINT[i])));
  }
  return out;
}

/**
 * 한 점이 각 방에 얼마나 속하는지(0~1, 합은 1). 문턱을 지날 때 값이 부드럽게 넘어가요.
 * @returns {Object<string, number>}
 */
export function roomWeights(layout, x, z, blend = 0.6) {
  const weights = {};
  let sum = 0;
  let nearest = null;
  let nearestD = Infinity;
  for (const room of Object.values(layout.ROOMS)) {
    const dx = Math.max(room.x0 - x, 0, x - room.x1);
    const dz = Math.max(room.z0 - z, 0, z - room.z1);
    const d = Math.hypot(dx, dz);
    if (d < nearestD) {
      nearestD = d;
      nearest = room.id;
    }
    const w = Math.max(0, 1 - d / blend);
    weights[room.id] = w;
    sum += w;
  }
  if (sum <= 0) {
    weights[nearest] = 1;
    sum = 1;
  }
  for (const id of Object.keys(weights)) weights[id] /= sum;
  return weights;
}
