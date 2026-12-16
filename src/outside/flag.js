// 남산 꼭대기의 초거대 태극기(2026-12-15, 사용자 요청 「서울 어디에서든 볼 수 있는 위치에 초 거대 태극기 설치」, 자리는 사용자가 고른 남산 꼭대기).
// 처음에는 깃대 250 m·깃면 150×100 m였다가, 너무 크다고 해서 깃대 100 m·깃면 30×20 m로 줄였어요(같은 날, 사용자가 고름. OUTSIDE.flag). 깃면은 내려받지 않고 국기법 시행령의 깃면 비율대로 코드로 그려요.
//  - 가로:세로 = 3:2, 태극의 지름 = 세로의 1/2, 태극은 건·곤을 잇는 대각선을 따라 위 빨강·아래 파랑으로 나눠요.
//  - 4괘는 대각선 위: 건(☰) 왼쪽 위, 곤(☷) 오른쪽 아래, 감(☵) 오른쪽 위, 리(☲) 왼쪽 아래.
//  - 괘 길이 = 세로의 1/4, 효 너비 = 세로의 1/24, 효 사이와 끊어진 효의 틈 = 세로의 1/48, 괘는 태극 원에서 세로의 1/8 떨어져요.
// 기는 늘 동쪽으로 날려요. 서울은 대부분 남산의 북쪽과 남쪽에 있어서, 깃면이 남북을 바라봐야 어디서든 넓게 보여요.
// 펄럭이는 빠르기와 크기는 실제 날씨의 바람 세기를 따라요. 밤에는 아래에서 조명을 비춰 어두워도 보여요.
// 계양대는 두바이 시티타워(여섯 동이 감아 오르며 하나로 모이고 꼭대기에 뾰족탑이 선 2.4 km 구상 건물)에서 착안했어요
// (2026-12-15, 사용자 요청): 여섯 기둥이 육각 받침에서 비틀려 감아 오르며 가늘어져 한 점으로 모이고, 높이마다 육각 고리가
// 기둥들을 묶어요. 모인 곳 위로 뾰족탑이 서서 깃대가 돼요. 밤에는 고리 둘레의 띠등이 켜져요(OUTSIDE.flag.tower).
// 가장 얇은 곳도 엘리베이터 한 대가 들어갈 굵기예요(사용자 요청): 승강로 안쪽 2 m에 벽 0.3 m씩, 지름 2.6 m 이상(tower.minThick).
import { CanvasTexture, CylinderGeometry, DoubleSide, Group, Matrix4, Mesh, PlaneGeometry, Quaternion, SRGBColorSpace, ShaderMaterial, SphereGeometry, Vector2, Vector3 } from 'three';
import { SITE } from '../sun.js';
import { toLocal } from './terrain.js';
import { createBlocks, look, MAT } from './blocks.js';
import { meshReader } from './pier.js';
import { COMMON } from './shading.js';

export const TAEGUK = { red: '#cd2e3a', blue: '#0047a0', black: '#000000', white: '#ffffff' };

/**
 * 태극기 깃면의 도형을 계산해요(세로 H, 가로 1.5H, 가운데가 원점, y는 아래로). 그림과 시험이 함께 써요.
 * @returns {{ R: number, axis: number[], small: number[][], trigrams: { name: string, dir: number[], bars: { r0: number, r1: number, solid: boolean }[] }[], bar: { length: number, width: number, gap: number } }}
 */
export function taegukLayout(H) {
  const W = 1.5 * H, d = Math.hypot(W, H);
  const axis = [W / d, H / d]; // 왼쪽 위(건)에서 오른쪽 아래(곤)로 가는 대각선
  const R = H / 4;
  const width = H / 24, gap = H / 48, length = H / 4;
  const start = R + H / 8;
  const corner = (sx, sy) => [(sx * W) / d, (sy * H) / d];
  const T = [
    ['건', corner(-1, -1), [true, true, true]],
    ['곤', corner(1, 1), [false, false, false]],
    ['감', corner(1, -1), [false, true, false]],
    ['리', corner(-1, 1), [true, false, true]],
  ];
  return {
    R,
    axis,
    // 작은 원 두 개: 건 쪽은 빨강, 곤 쪽은 파랑(빨강의 머리가 왼쪽, 파랑의 머리가 오른쪽에 와요)
    small: [[-axis[0] * R / 2, -axis[1] * R / 2], [axis[0] * R / 2, axis[1] * R / 2]],
    bar: { length, width, gap },
    trigrams: T.map(([name, dir, bars]) => ({
      name,
      dir,
      bars: bars.map((solid, k) => ({ r0: start + k * (width + gap), r1: start + k * (width + gap) + width, solid })),
    })),
  };
}

/**
 * 계양대 기둥 여섯 개가 지나는 점들(높이 0~1의 t마다). 받침에서 넓게 벌어져 있다가 비틀려 감아 오르며 모여요.
 * @returns {number[][][]} 기둥마다 [x, y, z] 점 목록(깃대 밑이 원점)
 */
export function towerLegs(T, steps = 24) {
  const legs = [];
  for (let k = 0; k < T.legs; k++) {
    const pts = [];
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const r = T.baseRadius * (1 - t) ** 1.7 + T.topRadius * t;
      const a = (k / T.legs) * Math.PI * 2 + ((T.twist * Math.PI) / 180) * t;
      pts.push([Math.cos(a) * r, t * T.meet, Math.sin(a) * r]);
    }
    legs.push(pts);
  }
  return legs;
}

/** 깃면을 캔버스에 그려요. */
function drawTaegukgi(c) {
  const W = c.width, H = c.height;
  const g = c.getContext('2d');
  const L = taegukLayout(H);
  g.fillStyle = TAEGUK.white;
  g.fillRect(0, 0, W, H);
  g.save();
  g.translate(W / 2, H / 2);
  g.rotate(Math.atan2(L.axis[1], L.axis[0]));
  // 돌린 좌표에서 +x가 곤 쪽, −y가 대각선의 위쪽(빨강)이에요.
  g.fillStyle = TAEGUK.red;
  g.beginPath();
  g.arc(0, 0, L.R, Math.PI, 2 * Math.PI);
  g.fill();
  g.fillStyle = TAEGUK.blue;
  g.beginPath();
  g.arc(0, 0, L.R, 0, Math.PI);
  g.fill();
  g.fillStyle = TAEGUK.red;
  g.beginPath();
  g.arc(-L.R / 2, 0, L.R / 2, 0, 2 * Math.PI);
  g.fill();
  g.fillStyle = TAEGUK.blue;
  g.beginPath();
  g.arc(L.R / 2, 0, L.R / 2, 0, 2 * Math.PI);
  g.fill();
  g.restore();
  g.fillStyle = TAEGUK.black;
  const { length, width, gap } = L.bar;
  const seg = (length - gap) / 2;
  for (const t of L.trigrams) {
    g.save();
    g.translate(W / 2, H / 2);
    g.rotate(Math.atan2(t.dir[1], t.dir[0]));
    for (const b of t.bars) {
      if (b.solid) g.fillRect(b.r0, -length / 2, width, length);
      else {
        g.fillRect(b.r0, -length / 2, width, seg);
        g.fillRect(b.r0, gap / 2, width, seg);
      }
    }
    g.restore();
  }
}

const FLAG_VERT = /* glsl */ `
#include <common>
uniform float uTime;
uniform float uWave; // 바람 세기(0~1)
uniform vec2 uSize; // 깃면 가로·세로(m)
varying vec2 vUv;
varying vec3 vN;
varying vec3 vWorld;
// 깃대 쪽(x = 0)은 붙어 있고, 끝으로 갈수록 크게 물결쳐요. 물결은 깃대에서 끝 쪽으로 흘러가요.
// 물결 크기와 길이는 깃면 크기에 비례해요(깃면 가로에 물결이 두세 번 접혀요).
float wave(vec2 p, float t) {
  float s = clamp(p.x / uSize.x, 0.0, 1.0);
  float v = p.y / uSize.y;
  float a = uSize.y * (0.05 + 0.12 * uWave) * pow(s, 1.15);
  return a * (0.7 * sin(s * 10.0 - t * 1.9 + v * 0.9) + 0.3 * sin(s * 19.0 - t * 3.1 - v * 1.5));
}
void main() {
  float t = uTime * (1.1 + 1.6 * uWave);
  vec3 p = position;
  float e = uSize.x * 0.005;
  float dzdx = (wave(p.xy + vec2(e, 0.0), t) - wave(p.xy - vec2(e, 0.0), t)) / (2.0 * e);
  float dzdy = (wave(p.xy + vec2(0.0, e), t) - wave(p.xy - vec2(0.0, e), t)) / (2.0 * e);
  float s = clamp(p.x / uSize.x, 0.0, 1.0);
  p.z += wave(position.xy, t);
  // 바람이 약하면 끝이 조금 처지고 깃대 쪽으로 당겨져요.
  p.y -= (1.0 - uWave) * 0.09 * uSize.y * s * s;
  p.x -= (1.0 - uWave) * 0.03 * uSize.x * s * s;
  vN = normalize(mat3(modelMatrix) * normalize(vec3(-dzdx, -dzdy, 1.0)));
  vUv = uv;
  vec4 wp = modelMatrix * vec4(p, 1.0);
  vWorld = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`;

const FLAG_FRAG = /* glsl */ `
#include <common>
${COMMON}
uniform sampler2D uMap;
uniform float uFlood; // 밤 조명(0~1)
uniform vec3 uFloodAt; // 조명이 놓인 자리(깃대 밑)
varying vec2 vUv;
varying vec3 vN;
varying vec3 vWorld;
void main() {
  vec3 base = texture2D(uMap, vUv).rgb * 0.74; // 천의 반사율(흰 천도 빛을 다 되돌리지는 않아요)
  vec3 n = normalize(vN);
  if (!gl_FrontFacing) n = -n;
  vec3 light = lightAt(n);
  // 천은 얇아서 해를 등진 면에도 빛이 조금 비쳐요.
  light += uSun * max(dot(-n, uSunDir), 0.0) * 0.18 * RECIPROCAL_PI;
  // 밤에는 깃대 밑 조명이 올려 비춰요(아래쪽이 조금 더 밝아요).
  vec3 toLamp = normalize(uFloodAt - vWorld);
  float facing = 0.35 + 0.65 * abs(dot(n, toLamp));
  light += vec3(1.0, 0.93, 0.82) * uFlood * 0.32 * facing * (0.7 + 0.3 * (1.0 - vUv.y));
  gl_FragColor = vec4(aerial(base * light, length(vWorld - cameraPosition)), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

// 깃면 그림은 한 번만 그려서 남산과 등대의 태극기가 같이 써요(아이패드의 그림 기억 자리를 아껴요).
let sharedMap = null;
function taegukMap() {
  if (!sharedMap) {
    const canvas = document.createElement('canvas');
    canvas.width = 1536;
    canvas.height = 1024;
    drawTaegukgi(canvas);
    sharedMap = new CanvasTexture(canvas);
    sharedMap.colorSpace = SRGBColorSpace;
    sharedMap.anisotropy = 8;
  }
  return sharedMap;
}

/**
 * 펄럭이는 태극기 깃면 한 장이에요. 깃대 쪽 위 모서리가 원점이고 +X 쪽으로 날려요.
 * @param {object} shading
 * @param {{ width: number, height: number, floodAt: Vector3, gain?: number, segments?: [number, number] }} opts
 *   floodAt: 밤 조명이 놓인 자리(장면 좌표). gain: 땅 위 10 m 바람을 깃발 높이의 바람으로 키우는 배수.
 */
export function createFlagCloth(shading, { width, height, floodAt, gain = 2, segments = [72, 40] }) {
  const material = new ShaderMaterial({
    uniforms: {
      ...shading.uniforms,
      uMap: { value: taegukMap() },
      uWave: { value: 0.5 },
      uSize: { value: new Vector2(width, height) },
      uFlood: { value: 0 },
      uFloodAt: { value: floodAt },
    },
    vertexShader: FLAG_VERT,
    fragmentShader: FLAG_FRAG,
    side: DoubleSide,
  });
  const geo = new PlaneGeometry(width, height, segments[0], segments[1]);
  geo.translate(width / 2, -height / 2, 0); // 깃대 쪽 위 모서리가 원점
  const mesh = new Mesh(geo, material);
  mesh.frustumCulled = false; // 물결로 모양이 바뀌어서 상자 검사로 빼지 않아요
  // 높은 곳은 바람이 세서 늘 조금은 펄럭여요.
  const wind = (v) => Math.max(0.25, Math.min(1, 0.15 + (v * gain) / 14));
  return {
    mesh,
    material,
    /** @param {number} windSpeed 땅 위 10 m 바람(m/s) */
    update(windSpeed) {
      material.uniforms.uWave.value += (wind(windSpeed ?? 4) - material.uniforms.uWave.value) * 0.02;
      material.uniforms.uFlood.value = shading.facade.uniforms.uLampOn.value;
    },
  };
}

/**
 * @param {object} ctx
 * @param {{ model: object, groundY: number, siteH: number, shading: object, mesh?: object }} opts
 */
export function createFlag(ctx, { model, groundY, siteH, shading, mesh = null }) {
  const F = ctx.layout.OUTSIDE.flag;
  if (!F) return null;
  const shift = model.shift || { x: 0, z: 0 };
  const at = toLocal(SITE, F.at[0], F.at[1]);
  const x = at.x - shift.x, z = at.z - shift.z;
  // 화면에 그려진 먼 땅(성긴 그물눈)과 지형 모형 높이 가운데 낮은 쪽에 깃대를 박고, 받침돌은 높은 쪽까지 올려요.
  const read = mesh ? meshReader(mesh, x, z, 400) : null;
  const modelY = groundY + (model.sample(x, z).surface - siteH);
  const meshY = read?.(x, z)?.y ?? modelY;
  // 받침이 비탈에 떠 보이지 않게, 받침 둘레에서 가장 낮은 땅까지 내려요.
  const T0 = F.tower;
  const padR = T0 ? T0.baseRadius + T0.legBase + 3 : 3;
  let foot = Math.min(modelY, meshY);
  for (let k = 0; k < 12; k++) {
    const px = x + Math.cos((k / 12) * Math.PI * 2) * padR, pz = z + Math.sin((k / 12) * Math.PI * 2) * padR;
    foot = Math.min(foot, groundY + (model.sample(px, pz).surface - siteH), read?.(px, pz)?.y ?? Infinity);
  }
  const lo = foot - 2, hi = Math.max(modelY, meshY) + 3;
  const top = hi + F.poleHeight;

  const group = new Group();
  group.name = 'outside-flag';

  // ── 계양대: 두바이 시티타워에서 착안한 여섯 기둥 탑과 뾰족탑 깃대, 꼭대기에 금빛 봉오리, 밑에 육각 받침
  const k = createBlocks();
  const T = F.tower;
  const metal = look(MAT.metal, 0xc9ccd0), leg = look(MAT.metal, 0xd9dce0), deck = look(MAT.concrete, 0xe6e4df);
  const glow = look(MAT.lamp, 0xfff1d6), gold = look(MAT.metal, 0xd8b45a), stone = look(MAT.concrete, 0xb9b4aa);
  const up = new Vector3(0, 1, 0), dir = new Vector3(), q = new Quaternion();
  /** a에서 b까지 굵기가 ra → rb로 줄어드는 둥근 막대 */
  const tube = (a, b, ra, rb, lk, seg = 8) => {
    dir.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
    const len = dir.length();
    q.setFromUnitVectors(up, dir.normalize());
    const m = new Matrix4().compose(new Vector3((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2), q, new Vector3(1, 1, 1));
    k.geo(new CylinderGeometry(rb, ra, len, seg, 1), m, lk);
  };
  const base = hi; // 기둥이 서는 높이(받침 윗면)
  // 육각 받침: 기둥 밑동을 다 덮게 넓게
  const plinth = new CylinderGeometry(T.baseRadius + T.legBase + 2, T.baseRadius + T.legBase + 3, hi - lo, 6, 1);
  k.geo(plinth, new Matrix4().makeTranslation(x, (lo + hi) / 2, z), stone);
  const legs = towerLegs(T);
  const steps = legs[0].length - 1;
  for (const pts of legs) {
    for (let i = 0; i < steps; i++) {
      const a = pts[i], b = pts[i + 1];
      const ra = T.legBase + (T.legTop - T.legBase) * (i / steps), rb = T.legBase + (T.legTop - T.legBase) * ((i + 1) / steps);
      tube([x + a[0], base + a[1], z + a[2]], [x + b[0], base + b[1], z + b[2]], ra, rb, leg);
    }
  }
  // 높이마다 기둥들을 묶는 육각 고리(전망대처럼 넓적한 판, 둘레에 밤에 켜지는 띠등)
  for (const t of T.rings) {
    const r = T.baseRadius * (1 - t) ** 1.7 + T.topRadius * t;
    const y = base + t * T.meet;
    const rot = new Matrix4().makeRotationY(Math.PI / 6 - ((T.twist * Math.PI) / 180) * t); // 육각 꼭짓점이 기둥에 오게
    const at = new Matrix4().makeTranslation(x, y, z).multiply(rot);
    const legR = T.legBase + (T.legTop - T.legBase) * t;
    const R = (r + legR + 1.2) / Math.cos(Math.PI / 6); // 육각의 변까지 기둥 바깥보다 1.2 m 더 나오게
    k.geo(new CylinderGeometry(R, R - 0.4, 1.2, 6, 1), at, deck);
    k.geo(new CylinderGeometry(R + 0.04, R + 0.04, 0.3, 6, 1), new Matrix4().makeTranslation(x, y + 0.2, z).multiply(rot), glow);
  }
  // 가운데 깃대: 땅에서 꼭대기까지(아래는 기둥들 사이에 숨고, 모인 곳 위로는 뾰족탑이 돼요)
  const poleH = top - base;
  k.geo(new CylinderGeometry(F.poleTop, F.poleBase, poleH, 16, 1), new Matrix4().makeTranslation(x, base + poleH / 2, z), metal);
  // 기둥이 모이는 곳의 마디(여섯 기둥 끝을 다 감싸는 육각 덩어리)
  const node = T.topRadius + T.legTop + 0.8;
  k.geo(new CylinderGeometry(node * 0.8, node, 5, 6, 1), new Matrix4().makeTranslation(x, base + T.meet + 0.5, z).multiply(new Matrix4().makeRotationY(Math.PI / 6 - (T.twist * Math.PI) / 180)), leg);
  // 꼭대기: 금빛 테와 봉오리
  k.geo(new CylinderGeometry(F.poleTop + 0.25, F.poleTop + 0.25, 1.0, 20, 1), new Matrix4().makeTranslation(x, top + 0.5, z), gold);
  k.geo(new SphereGeometry(F.poleTop * 1.15, 18, 12), new Matrix4().makeTranslation(x, top + 1.0 + F.poleTop * 1.05, z), gold);
  const pole = new Mesh(k.build(), shading.facade);
  pole.name = 'outside-flag-pole';
  group.add(pole);

  // ── 깃면
  // 날씨의 바람은 땅 위 10 m 값이에요. 깃발 높이(해발 350 m쯤)는 두 배쯤 세요.
  const flag = createFlagCloth(shading, {
    width: F.width, height: F.height, gain: 2,
    floodAt: new Vector3(x, hi + 1, z + Math.max(6, F.width * 0.3)),
  });
  const cloth = flag.mesh;
  cloth.name = 'outside-flag-cloth';
  cloth.position.set(x + F.poleTop + 0.15, top - Math.max(0.6, F.poleHeight * 0.015), z);
  group.add(cloth);

  return {
    object3d: group,
    at: [x, z],
    top,
    update() {
      flag.update(ctx.weather?.windSpeed);
    },
  };
}
