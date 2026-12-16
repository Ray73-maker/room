// 창밖의 재질(땅·물·나무·하늘)이 함께 쓰는 빛 계산이에요. 방 안 빛 계산(반사광, 그림자)과 따로 가볍게 해요.
// - 햇빛과 하늘빛은 src/lighting/basic.js가 매 프레임 채우는 ctx.sun과 하늘색(ctx.scene.background)을 따라요.
// - 먼 곳은 하늘의 지평선 색으로 푸르스름하게 흐려져요(공기 원근).
// - 질감은 그림 파일 없이 셰이더 안의 잡음으로 만들어요(풀결, 숲의 우듬지, 물결).
import { AdditiveBlending, Color, DataTexture, DoubleSide, RedFormat, ShaderMaterial, Vector2, Vector3, Vector4 } from 'three';
import { BRIGHT_STARS, moonPosition, localSiderealDeg } from '../moon.js';
import { SITE, sunDirection } from '../sun.js';

const NOISE = /* glsl */ `
float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash12(i), b = hash12(i + vec2(1.0, 0.0)), c = hash12(i + vec2(0.0, 1.0)), d = hash12(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}`;

/** 바깥 재질이 함께 쓰는 빛·대기 계산(태극기처럼 따로 만드는 재질도 가져다 써요) */
export const COMMON = /* glsl */ `
uniform vec3 uSunDir;
uniform vec3 uSun;
uniform vec3 uMoonDir;
uniform vec3 uMoonLight; // 달빛(밝은 부분의 비율과 하늘 어둡기를 곱한 값, 달이 지면 0)
uniform vec3 uAmb;
uniform vec3 uHorizon;
uniform vec3 uZenith;
uniform float uHazeDist;
uniform float uTime;
${NOISE}
vec3 lightAt(vec3 n) {
  float ndl = max(dot(n, uSunDir), 0.0);
  return (uAmb * (0.62 + 0.38 * n.y) + uSun * ndl) * RECIPROCAL_PI;
}
// 먼 곳일수록 지평선 하늘색으로 흐려져요.
vec3 aerial(vec3 c, float d) {
  float h = 1.0 - exp(-d / uHazeDist);
  return mix(c, uHorizon * vec3(0.95, 0.98, 1.03), h * 0.96);
}`;

const TERRAIN_VERT = /* glsl */ `
#include <common>
attribute vec3 aInfo; // x: 물낯에서 잰 높이(물 밑이면 음수), y: 숲, z: 풀밭
attribute vec2 aFlow; // 물살(초속 m, 동쪽·남쪽)
varying vec3 vColor;
varying vec3 vN;
varying vec3 vWorld;
varying vec3 vInfo;
varying vec2 vFlow;
void main() {
  vColor = color;
  vN = normal;
  vInfo = aInfo;
  vFlow = aFlow;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorld = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`;

const TERRAIN_FRAG = /* glsl */ `
#include <common>
${COMMON}
uniform vec3 uWater;
// 흙길: 길 가운데에서 잰 거리 무늬(src/outside/roads.js)
uniform sampler2D uRoadMap;
uniform vec2 uRoadMin, uRoadSize;
uniform float uRoadOn, uRoadReach, uRoadHalf;
uniform vec3 uRoadColor;
varying vec3 vColor;
varying vec3 vN;
varying vec3 vWorld;
varying vec3 vInfo;
varying vec2 vFlow;
// 물결 높이: 큰 물결과 잔물결 두 겹
float ripple(vec2 q) { return vnoise(q * 0.3) + vnoise(q * 1.2 + 9.1) * 0.5; }
// 물살에 실려 가는 물결. 한 벌만 계속 밀면 물살이 다른 곳끼리 무늬가 찢어지므로,
// 반 주기 어긋난 두 벌을 번갈아 섞어요(한 벌이 멀리 밀려나기 전에 다른 벌로 넘어가요).
float flowing(vec2 p, vec2 flow, float b0, float ph0, float ph1, float T) {
  return ripple(p - flow * (ph0 * T)) * b0 + ripple(p - flow * (ph1 * T) + vec2(17.3, 5.1)) * (1.0 - b0);
}
void main() {
  vec3 n = normalize(vN);
  float d = length(vWorld - cameraPosition);
  vec2 p = vWorld.xz;
  vec3 albedo = vColor;
  // 풀밭: 가까이서는 풀결, 조금 멀리서는 얼룩덜룩한 잔디밭
  float near = 1.0 - smoothstep(20.0, 140.0, d);
  float mid = 1.0 - smoothstep(120.0, 2500.0, d);
  float grass = vnoise(p * 3.1) * 0.55 + vnoise(p * 0.8 + 7.0) * 0.45;
  albedo *= mix(1.0, 0.74 + 0.52 * grass, near * vInfo.z);
  albedo *= mix(1.0, 0.84 + 0.32 * vnoise(p * 0.07 + 3.1), mid * vInfo.z);
  // 숲: 나무 우듬지가 모인 울퉁불퉁한 결. 멀수록 굵은 무늬를 써서 먼 산도 빼곡한 숲으로 보여요.
  float canopyNear = vnoise(p / 7.0) * 0.55 + vnoise(p / 23.0) * 0.45;
  float canopyFar = vnoise(p / 45.0) * 0.5 + vnoise(p / 130.0) * 0.5;
  float canopy = mix(canopyNear, canopyFar, smoothstep(800.0, 4000.0, d));
  float forestK = vInfo.y * (1.0 - smoothstep(6000.0, 16000.0, d));
  albedo *= mix(1.0, 0.5 + 0.85 * canopy, forestK);
  // 숲 바닥은 우듬지 그늘이라 조금 어두워요.
  albedo *= 1.0 - 0.18 * vInfo.y;
  // 물가: 물낯에서 잰 높이(vInfo.x)에 잔무늬를 더해 물가 선을 들쭉날쭉하게 하고,
  // 물결이 천천히 밀려왔다 빠지게 해요. 가까운 곳만 그래요(멀리서는 어차피 안 보여요).
  float nearK = 1.0 - smoothstep(200.0, 1500.0, d);
  float shoreN = vInfo.x + nearK * ((vnoise(p / 9.0) - 0.5) * 0.34 + (vnoise(p / 2.6 + 4.2) - 0.5) * 0.12
      + (vnoise(p * 1.4 + 1.7) - 0.5) * 0.035 + 0.022 * sin(uTime * 0.8 + vnoise(p / 7.0) * 6.28));
  // 모래톱: 바람에 생긴 결과 얼룩, 가까이서는 잔 알갱이 얼룩
  float sandK = (1.0 - vInfo.y) * (1.0 - vInfo.z) * (1.0 - smoothstep(300.0, 3000.0, d));
  albedo *= mix(1.0, 0.86 + 0.22 * vnoise(p * vec2(0.9, 0.35)) + 0.08 * vnoise(p * 0.05), sandK);
  float nearSand = sandK * (1.0 - smoothstep(10.0, 90.0, d));
  albedo *= mix(1.0, 0.88 + 0.2 * vnoise(p * 4.0 + 2.0) + 0.08 * vnoise(p * 0.45), nearSand);
  // 물에서 조금 떨어진 모래에는 마른 풀포기와 물이 남긴 검은 줄(물때)이 있어요.
  float tuft = smoothstep(0.6, 0.74, vnoise(p / 3.2) * 0.7 + vnoise(p * 1.1) * 0.3) * smoothstep(0.32, 0.6, shoreN) * sandK;
  albedo = mix(albedo, albedo * vec3(0.74, 0.76, 0.56), tuft * 0.85);
  float drift = (1.0 - smoothstep(0.0, 0.035, abs(shoreN - 0.2))) * smoothstep(0.45, 0.7, vnoise(p * 0.7 + 8.0)) * sandK;
  albedo *= 1.0 - 0.22 * drift;
  // 흙길: 다져진 흙에 가까이서는 바퀴 자국 두 줄, 가운데와 길섶에 풀이 나 있어요. 물에는 칠하지 않아요.
  vec2 ruv = (p - uRoadMin) / uRoadSize;
  if (uRoadOn > 0.5 && ruv.x > 0.0 && ruv.y > 0.0 && ruv.x < 1.0 && ruv.y < 1.0) {
    float rd = (1.0 - texture2D(uRoadMap, ruv).r) * uRoadReach;
    float raa = max(fwidth(rd), 0.05);
    float roadK = (1.0 - smoothstep(uRoadHalf - raa - 0.15, uRoadHalf + raa + 0.15, rd)) * smoothstep(0.05, 0.3, shoreN);
    float rNear = 1.0 - smoothstep(15.0, 90.0, d);
    vec3 dirt = uRoadColor * (0.88 + 0.24 * vnoise(p * 0.9)) * (0.92 + 0.16 * vnoise(p * 0.05));
    float rut = (1.0 - smoothstep(0.12, 0.32, abs(rd - 0.75))) * rNear;
    dirt *= 1.0 - 0.22 * rut;
    float rMid = (1.0 - smoothstep(0.16, 0.4, rd)) * rNear;
    float rRim = smoothstep(uRoadHalf - 0.55, uRoadHalf - 0.1, rd) * rNear * smoothstep(0.35, 0.65, vnoise(p * 1.7));
    dirt = mix(dirt, albedo * 0.95, max(rMid * 0.7, rRim * 0.6));
    albedo = mix(albedo, dirt, roadK);
  }
  vec3 c = albedo * lightAt(n);
  // 물가 선은 화면 점마다 따져서 또렷해요. 물가 바로 위 모래는 젖어서 어두워요.
  float edge = max(fwidth(shoreN), 1e-4);
  float wet = 1.0 - smoothstep(-edge, edge, shoreN);
  float damp = 1.0 - smoothstep(0.0, 0.13, shoreN);
  c *= 1.0 - 0.36 * damp * (1.0 - wet);
  if (wet > 0.0) {
    // 물결이 물살을 따라 하구 쪽으로 흘러가요. 멀수록 잔잔해 보여요.
    float fade = 1.0 - smoothstep(150.0, 2500.0, d);
    const float T = 5.0;
    float ph0 = fract(uTime / T), ph1 = fract(uTime / T + 0.5);
    float b0 = 1.0 - abs(2.0 * ph0 - 1.0);
    // 바람결: 물살과 상관없이 천천히 일렁이는 잔물결(흐름이 느린 물가도 살아 보여요)
    vec2 wind = uTime * vec2(0.03, -0.05);
    float e = 1.2;
    float h0 = flowing(p, vFlow, b0, ph0, ph1, T) + vnoise((p + wind) * 2.2) * 0.25;
    float hx = flowing(p + vec2(e, 0.0), vFlow, b0, ph0, ph1, T) + vnoise((p + vec2(e, 0.0) + wind) * 2.2) * 0.25;
    float hz = flowing(p + vec2(0.0, e), vFlow, b0, ph0, ph1, T) + vnoise((p + vec2(0.0, e) + wind) * 2.2) * 0.25;
    vec3 wn = normalize(vec3(-(hx - h0) * 1.15 * fade, 1.0, -(hz - h0) * 1.15 * fade));
    // 물살 결: 흐르는 쪽으로 길게 늘어난 엷은 줄무늬가 물살 빠르기로 떠내려가요.
    float speed = length(vFlow);
    vec2 fd = speed > 1e-3 ? vFlow / speed : vec2(1.0, 0.0);
    vec2 fs = vec2(-fd.y, fd.x);
    float along = dot(p, fd) - speed * uTime, across = dot(p, fs);
    float streak = vnoise(vec2(along / 7.0, across / 0.8)) * 0.6 + vnoise(vec2(along / 2.5, across / 0.35) + 3.7) * 0.4;
    float foam = smoothstep(0.66, 0.92, streak) * smoothstep(0.05, 0.4, speed) * (1.0 - smoothstep(60.0, 600.0, d));
    vec3 V = normalize(cameraPosition - vWorld);
    vec3 R = reflect(-V, wn);
    R.y = abs(R.y);
    float fres = 0.02 + 0.98 * pow(1.0 - max(dot(V, wn), 0.0), 5.0);
    vec3 sky = mix(uHorizon, uZenith, clamp(R.y * 1.7, 0.0, 1.0));
    vec3 deep = uWater * lightAt(vec3(0.0, 1.0, 0.0));
    vec3 glint = uSun * pow(max(dot(R, uSunDir), 0.0), 350.0) * 0.5;
    // 밤에는 달이 물에 비쳐 길게 반짝여요.
    glint += uMoonLight * pow(max(dot(R, uMoonDir), 0.0), 300.0) * 0.6;
    vec3 surfaceC = mix(deep, sky, fres) + glint;
    surfaceC = mix(surfaceC, uAmb * RECIPROCAL_PI * 0.55 + uSun * RECIPROCAL_PI * 0.08, foam * 0.45);
    // 얕은 물가는 물이 맑아서 젖은 모래 바닥이 비쳐요. 비스듬히 보면 물낯이 하늘을 비춰 바닥이 덜 보여요.
    float shallow = smoothstep(0.0, 0.5, -shoreN);
    vec3 under = c * vec3(0.5, 0.56, 0.55);
    vec3 waterC = mix(under, surfaceC, max(mix(0.2, 1.0, shallow), fres));
    // 물가 선을 따라 물결이 남기는 엷은 거품 줄
    float lace = (1.0 - smoothstep(0.0, 0.05, -shoreN)) * smoothstep(0.35, 0.75, vnoise(p * 1.8 + vec2(uTime * 0.25, 0.0))) * nearK;
    waterC = mix(waterC, uAmb * RECIPROCAL_PI * 0.75 + uSun * RECIPROCAL_PI * 0.1, lace * 0.55);
    c = mix(c, waterC, wet);
  }
  gl_FragColor = vec4(aerial(c, d), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

// 나무 줄기·가지(그리고 먼 나무 덩어리): 꼭짓점 색 × 그루마다 색
const BARK_VERT = /* glsl */ `
#include <common>
varying vec3 vColor;
varying vec3 vN;
varying vec3 vWorld;
void main() {
  vColor = color;
  vec4 lp = vec4(position, 1.0);
  vec3 n = normal;
#ifdef USE_INSTANCING
  lp = instanceMatrix * lp;
  n = mat3(instanceMatrix) * n;
#endif
#ifdef USE_INSTANCING_COLOR
  vColor *= instanceColor;
#endif
  vN = n;
  vec4 wp = modelMatrix * lp;
  vWorld = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`;

const BARK_FRAG = /* glsl */ `
#include <common>
${COMMON}
varying vec3 vColor;
varying vec3 vN;
varying vec3 vWorld;
void main() {
  float d = length(vWorld - cameraPosition);
  vec3 c = vColor * lightAt(normalize(vN));
  gl_FragColor = vec4(aerial(c, d), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

// 건물 겉과 계단실(2026-12-14): 노출 콘크리트, 나무 살·처마 밑면, 짙은 쇠, 유리, 등, 계단실 벽·바닥.
// 방 안 반사광 격자는 방 밖에 닿지 않아서, 바깥 물체처럼 해와 하늘빛에 등빛을 더해 그려요.
// aMat.x: 재질(0 콘크리트, 1 나무, 2 짙은 쇠, 3 유리, 4 등, 5 계단실 벽, 6 계단실 바닥), aMat.y: 1이면 계단실 안
export const FACADE_LAMPS = 16; // 앞의 넷은 가까운 잔교 끝 등과 뱃머리 횃불(매 장면 골라요), 나머지는 계단실과 처마 등
export const FACADE_WINDOWS = 6; // 계단실 창(하늘빛이 드는 곳)
const FACADE_VERT = /* glsl */ `
#include <common>
attribute vec2 aMat;
varying vec3 vColor;
varying vec3 vN;
varying vec3 vWorld;
varying vec2 vMat;
void main() {
  vColor = color;
  vMat = aMat;
  mat4 mm = modelMatrix;
  #ifdef USE_INSTANCING
    mm = modelMatrix * instanceMatrix; // 가로등처럼 같은 모양을 여러 개 그릴 때
  #endif
  vN = normalize(mat3(mm) * normal);
  vec4 wp = mm * vec4(position, 1.0);
  vWorld = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`;

const FACADE_FRAG = /* glsl */ `
#include <common>
${COMMON}
#define LAMPS ${FACADE_LAMPS}
uniform vec4 uLampPos[LAMPS]; // 자리와 닿는 거리(w가 0이면 없는 등)
uniform vec4 uLampCol[LAMPS]; // 빛깔·세기, w가 1이면 계단실 안 등
uniform float uLampOn; // 등이 켜진 정도(해가 지면 1)
uniform float uGlow; // 아래층 창에 불이 켜진 정도
uniform vec4 uTower; // 등대: 밑동의 자리(xyz)와 높이(w, 0이면 없음). 밤에 돌 탑을 올려 비추는 조명에 써요
#define WINS ${FACADE_WINDOWS}
uniform vec4 uWinPos[WINS]; // 계단실 창(안쪽 면 가운데)과 넓이(w가 0이면 없는 창)
uniform vec4 uWinNrm[WINS]; // 창이 안쪽으로 향하는 쪽(xyz)과 빛이 들어오는 정도(w: 나무 살에 가리면 줄어요)
varying vec3 vColor;
varying vec3 vN;
varying vec3 vWorld;
varying vec2 vMat;

vec3 lamps(vec3 n, bool inside) {
  vec3 sum = vec3(0.0);
  for (int i = 0; i < LAMPS; i++) {
    vec4 p = uLampPos[i];
    vec4 c = uLampCol[i];
    if (p.w <= 0.0 || (c.w > 0.5) != inside) continue;
    float on = inside ? 1.0 : uLampOn; // 계단실 등은 센서등처럼 낮에도 켜져 있어요(사람이 늘 지나가서요)
    vec3 d = p.xyz - vWorld;
    float r = length(d);
    float fall = clamp(1.0 - r / p.w, 0.0, 1.0);
    sum += on * c.rgb * fall * fall * (0.2 + 0.8 * max(dot(n, d / max(r, 1e-3)), 0.0)) / (1.0 + r * r); // 등 바로 옆이 하얗게 넘치지 않게 부드럽게 줄어요
  }
  return sum;
}

// 계단실 창으로 드는 하늘빛: 창을 하늘빛 판으로 보고, 창에 가깝고 창을 마주 보는 면일수록 밝아요.
vec3 windows(vec3 n) {
  float e = 0.0;
  for (int i = 0; i < WINS; i++) {
    vec4 p = uWinPos[i];
    if (p.w <= 0.0) continue;
    vec3 d = p.xyz - vWorld;
    float r2 = dot(d, d);
    vec3 l = d * inversesqrt(max(r2, 1e-4));
    float cosE = max(dot(-l, uWinNrm[i].xyz), 0.0); // 창 앞쪽에 있는 정도
    float cosR = max(dot(n, l), 0.0); // 면이 창을 바라보는 정도
    e += uWinNrm[i].w * p.w * cosE * cosR / (r2 + 0.5 * p.w);
  }
  return uAmb * RECIPROCAL_PI * RECIPROCAL_PI * e;
}

void main() {
  vec3 n = normalize(vN);
  float m = floor(vMat.x + 0.5);
  bool inside = vMat.y > 0.5;
  // 면 위 좌표: 벽은 (가로, 높이), 바닥·천장은 (x, z)
  bool horiz = abs(n.y) > 0.6;
  vec2 uv = horiz ? vWorld.xz : vec2(abs(n.x) > 0.6 ? vWorld.z : vWorld.x, vWorld.y);
  vec3 base = vColor;
  vec3 V = normalize(vWorld - cameraPosition);
  float dist = length(vWorld - cameraPosition);
  // 계단실 안은 창으로 드는 하늘빛과 계단 등만 받아요(해는 바로 들지 않아요). 고르게 도는 빛은 조금뿐이라
  // 창 둘레와 등 밑은 밝고 구석과 천장은 어두워요(고르게 밝으면 노출이 끌어올려 하얗게 떠 보여요).
  vec3 light = inside ? uAmb * (0.03 + 0.012 * n.y) * RECIPROCAL_PI + windows(n) : lightAt(n);
  light += lamps(n, inside);
  vec3 col;
  if (m == 0.0) {
    // 노출 콘크리트: 거푸집 판 이음매(1.8 × 0.9 m), 폼타이 구멍, 얼룩
    vec2 f = fract(uv / vec2(1.8, 0.9));
    float e = min(min(f.x, 1.0 - f.x) * 1.8, min(f.y, 1.0 - f.y) * 0.9);
    float seam = 1.0 - 0.2 * (1.0 - smoothstep(0.004, 0.012, e));
    vec2 t = fract(uv / 0.45) * 0.45 - 0.225;
    float hole = horiz ? 1.0 : 1.0 - 0.45 * (1.0 - smoothstep(0.011, 0.017, length(t)));
    float mottle = 0.9 + 0.12 * vnoise(uv * 1.3) + 0.06 * vnoise(uv * 7.0) - 0.07 * vnoise(vec2(uv.x * 3.0, uv.y * 0.25));
    col = base * seam * hole * mottle * light;
  } else if (m == 1.0) {
    // 나무: 판마다 색이 조금씩 다르고, 길이 방향으로 결이 나 있어요.
    float a = horiz ? vWorld.x : uv.x;
    float along = horiz ? vWorld.z : uv.y;
    float board = hash12(vec2(floor(a / 0.12), floor(along / 2.4)));
    float grain = vnoise(vec2(a * 60.0, along * 1.4));
    col = base * (0.8 + 0.25 * board + 0.18 * (grain - 0.5)) * light;
  } else if (m == 3.0) {
    // 유리: 하늘이 비치고, 안쪽에 불이 켜지면 따뜻하게 보여요.
    vec3 R = reflect(V, n);
    vec3 sky = R.y > 0.0 ? mix(uHorizon, uZenith, clamp(R.y * 1.6, 0.0, 1.0)) : mix(uHorizon * 0.55, uAmb * 0.1, clamp(-R.y * 3.0, 0.0, 1.0)); // 아래로는 땅빛
    float fr = 0.06 + 0.94 * pow(1.0 - max(dot(-V, n), 0.0), 5.0);
    float lit = inside ? uLampOn : uGlow * step(0.4, hash12(floor(vec2(uv.x / 1.3, vWorld.y / 2.6)) + n.xz * 7.0));
    vec3 inner = base * uAmb * 0.12 + vec3(1.0, 0.66, 0.36) * 0.3 * lit * (0.6 + 0.4 * vnoise(uv * 1.3)); // 낮에는 어스름한 안쪽, 밤에는 불 켜진 방(고르지 않게)
    col = mix(inner, sky, clamp(0.18 + 0.82 * fr, 0.0, 1.0) * (1.0 - 0.6 * lit));
  } else if (m == 4.0) {
    col = base * (0.2 * light + vec3(2.6, 2.0, 1.3) * (inside ? 1.0 : uLampOn)); // 계단실 등은 낮에도 켜져 있어요
  } else if (m == 6.0) {
    col = base * (0.93 + 0.07 * vnoise(uv * 23.0) + 0.05 * (hash12(floor(uv * 90.0)) - 0.5)) * light;
  } else if (m == 5.0) {
    col = base * (0.97 + 0.03 * vnoise(uv * 3.0)) * light;
  } else if (m == 8.0 || m == 9.0) {
    // 다듬은 돌(등대): 켜마다 엇갈려 쌓은 돌. 둥근 면(9)은 가로 켜만 그려요. 멀어지면 이음매가 흐려져요(자글거리지 않게).
    float jf = 1.0 - smoothstep(60.0, 300.0, dist);
    float seam = 1.0;
    float tone = 1.0;
    float streak = 1.0;
    if (horiz) {
      vec2 g = uv / 1.4;
      g.x += 0.5 * mod(floor(g.y), 2.0);
      vec2 f = fract(g);
      float e = min(min(f.x, 1.0 - f.x), min(f.y, 1.0 - f.y)) * 1.4;
      seam = 1.0 - 0.2 * jf * (1.0 - smoothstep(0.008, 0.03, e));
      tone = 1.0 + 0.1 * jf * (hash12(floor(g)) - 0.5);
    } else {
      vec2 t = normalize(vec2(-n.z, n.x) + vec2(1e-5, 0.0));
      float along = dot(vWorld.xz, t);
      float row = floor(vWorld.y / 0.75);
      float fy = fract(vWorld.y / 0.75);
      float e = min(fy, 1.0 - fy) * 0.75;
      float id = row * 7.0;
      if (m == 8.0) {
        float gx = along / 1.6 + 0.5 * mod(row, 2.0);
        float fx = fract(gx);
        e = min(e, min(fx, 1.0 - fx) * 1.6);
        id += floor(gx) * 13.0;
      }
      seam = 1.0 - 0.24 * jf * (1.0 - smoothstep(0.008, 0.035, e));
      tone = 1.0 + 0.12 * jf * (hash12(vec2(id, row)) - 0.5);
      streak = 1.0 - 0.1 * vnoise(vec2(along * 1.3, vWorld.y * 0.07)); // 비에 씻긴 세로 얼룩
    }
    float mottle = 0.92 + 0.1 * vnoise(uv * 0.3) + 0.06 * vnoise(uv * 2.1);
    col = base * seam * tone * streak * mottle * light;
    if (uTower.w > 0.0 && !inside) {
      // 밤: 밑동에서 올려 비추는 따뜻한 조명과 꼭대기 불빛이 돌에 번져요(탑 안은 횃불만 받아요).
      float h = clamp((vWorld.y - uTower.y) / uTower.w, 0.0, 1.0);
      float flood = uLampOn * (0.5 * exp(-h * 2.4) + 0.2 + 0.9 * smoothstep(0.8, 0.95, h));
      col += base * seam * mottle * vec3(1.0, 0.72, 0.44) * flood * (horiz ? 0.035 : 0.07);
    }
  } else {
    col = base * light;
  }
  gl_FragColor = vec4(aerial(col, dist), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

// 물결 거품(배 자국, 이물 물결, 노가 만든 동그라미): 코드로 그린 무늬를 물낯 위에 반투명하게 얹어요.
const FOAM_VERT = /* glsl */ `
#include <common>
attribute vec4 aFoam; // 무늬 좌표 x, y, 세기, 종류
varying vec3 vWorld;
varying vec2 vUv;
varying float vA;
varying float vKind;
void main() {
  vUv = aFoam.xy;
  vA = aFoam.z;
  vKind = aFoam.w;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorld = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`;
const FOAM_FRAG = /* glsl */ `
#include <common>
${COMMON}
varying vec3 vWorld;
varying vec2 vUv;
varying float vA;
varying float vKind;
void main() {
  if (vA < 0.003) discard;
  // 거품은 잘게 부서진 무늬예요: 큰 얼룩(뭉침)과 잔 얼룩(거품 알갱이)을 겹쳐요.
  float n = vnoise(vWorld.xz * 3.0 + vec2(0.0, uTime * 0.15)) * 0.55 + vnoise(vWorld.xz * 11.0 - uTime * 0.12) * 0.45;
  float fine = vnoise(vWorld.xz * 26.0 + uTime * 0.2);
  float lace = smoothstep(0.38, 0.62, n * 0.7 + fine * 0.3);
  float a;
  if (vKind < 0.5) {
    // 자국: 가로(-1~1) 가장자리 두 줄은 갈라지는 물결, 가운데는 흐트러진 거품
    float x = abs(vUv.x);
    float arms = smoothstep(0.6, 0.86, x) * (1.0 - smoothstep(0.88, 1.0, x));
    float mid = 1.0 - smoothstep(0.0, 0.32, x);
    a = arms * (0.35 + 0.65 * lace) * 0.95 + mid * 0.7 * lace;
  } else if (vKind < 1.5) {
    // 이물 물결: 몸통 곁(0)은 부서지는 물, 바깥(1)은 물마루
    float x = vUv.x;
    a = ((1.0 - smoothstep(0.0, 0.3, x)) * 0.8 + smoothstep(0.55, 0.85, x) * (1.0 - smoothstep(0.85, 1.0, x)) * 0.9)
      * (1.0 - 0.45 * vUv.y) * (0.3 + 0.7 * lace);
  } else {
    // 동그라미: 바깥 테두리
    float r = length(vUv);
    a = smoothstep(0.7, 0.88, r) * (1.0 - smoothstep(0.88, 1.0, r)) * (0.45 + 0.55 * lace);
  }
  a *= vA;
  if (a < 0.003) discard;
  vec3 col = lightAt(vec3(0.0, 1.0, 0.0)) * 0.8;
  gl_FragColor = vec4(aerial(col, length(vWorld - cameraPosition)), clamp(a, 0.0, 1.0));
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

// 잎·잔가지·솔잎·버들가지 판: 그림 묶음(코드로 그림)에서 모양을 오려 내고, 철에 따라 색과 잎의 양이 바뀌어요.
const CARD_VERT = /* glsl */ `
#include <common>
uniform float uTime;
attribute vec3 aCard; // x: 종류(0 잔가지, 1 잎, 2 솔잎, 3 버들가지), y: 판마다 정한 0~1 값, z: 흔들림 정도
attribute vec4 aLeaf; // 그루마다: 잎 색(rgb), 잎이 달린 정도(a). 나무 갈래와 철에 따라 칠해요.
varying vec4 vLeaf;
varying vec2 vUv;
varying vec3 vN;
varying vec3 vWorld;
varying vec3 vTint;
varying float vKind;
varying float vSeed;
void main() {
  vUv = uv;
  vKind = aCard.x;
  vSeed = aCard.y;
  vLeaf = aLeaf;
  vTint = vec3(1.0);
#ifdef USE_INSTANCING_COLOR
  vTint = instanceColor;
#endif
  vec4 lp = vec4(position, 1.0);
  vec3 n = normal;
#ifdef USE_INSTANCING
  lp = instanceMatrix * lp;
  n = mat3(instanceMatrix) * n;
#endif
  vec4 wp = modelMatrix * lp;
  // 바람에 살랑여요.
  float ph = wp.x * 0.21 + wp.z * 0.17;
  wp.xz += vec2(sin(uTime * 1.3 + ph), cos(uTime * 1.1 + ph * 1.3)) * 0.05 * aCard.z;
  vN = n;
  vWorld = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`;

const CARD_FRAG = /* glsl */ `
#include <common>
${COMMON}
uniform sampler2D uAtlas;
uniform vec3 uTwigColor;
varying vec4 vLeaf;
varying vec2 vUv;
varying vec3 vN;
varying vec3 vWorld;
varying vec3 vTint;
varying float vKind;
varying float vSeed;
void main() {
  // 잎은 철에 따라 판째로 돋거나 떨어져요.
  if (vKind > 0.5 && vKind < 1.5 && vSeed > vLeaf.a) discard;
  vec4 t = texture2D(uAtlas, vUv);
  // 멀어지면 가는 가지가 흐릿하게 뭉개져요. 그때는 화면 점마다 기준을 흩뜨려서, 덮인 만큼만 성글게 보이게 해요
  // (한 덩어리로 꽉 차거나 통째로 사라지지 않아요).
  float dist = length(vWorld - cameraPosition);
  float thr = mix(0.45, 0.12 + 0.76 * hash12(gl_FragCoord.xy), smoothstep(15.0, 160.0, dist));
  if (t.a < thr) discard;
  // 그림의 빈 곳(검은색)이 섞여 어두워진 색을 되살려요.
  t.rgb = min(t.rgb / max(t.a, 0.05), vec3(1.0));
  vec3 base = vKind < 0.5 ? uTwigColor : vLeaf.rgb;
  vec3 n = normalize(vN);
  float d = dist;
  // 해를 등진 잎은 빛이 비쳐 조금 밝아요.
  vec3 V = normalize(cameraPosition - vWorld);
  float through = pow(max(dot(-V, uSunDir), 0.0), 4.0) * 0.35;
  // 잎과 잔가지는 덩어리라서 해를 비스듬히 받는 쪽도 빛이 스며요(감싸는 빛).
  float wrap = max(dot(n, uSunDir) * 0.6 + 0.4, 0.0);
  vec3 L = (uAmb * 0.85 + uSun * (wrap * 0.8 + through)) * RECIPROCAL_PI;
  vec3 c = base * t.rgb * vTint * L;
  gl_FragColor = vec4(aerial(c, d), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

const SKY_VERT = /* glsl */ `
varying vec3 vDir;
void main() {
  vDir = position;
  vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_Position = p.xyww; // 가장 먼 곳에 그려요
}`;

const SKY_FRAG = /* glsl */ `
#include <common>
${NOISE}
uniform vec3 uHorizon;
uniform vec3 uZenith;
uniform vec3 uSunDir;
uniform vec3 uSun;
uniform vec4 uCloud; // 구름 덮인 비율: x 낮은 구름, y 중간 구름, z 높은 구름(새털구름), w 전체
uniform vec2 uWind;  // 바람에 밀려간 거리(m)
uniform vec3 uSunTrue;   // 해 방향(지평선 아래도 그대로)
uniform vec3 uSunDisc;   // 해 원반의 밝기와 빛깔(해가 지면 0)
uniform vec3 uMoonDir;
uniform vec3 uMoonLight; // 달 원반의 밝기
uniform float uStars;    // 별이 보이는 정도(0 낮 ~ 1 캄캄한 밤)
uniform float uLst;      // 지방 항성시(라디안): 별이 도는 각
uniform float uLat;      // 방의 북위(라디안)
uniform float uTime;
#define BRIGHT_N 34
uniform vec4 uBright[BRIGHT_N];    // 밝은 별: 천구 위 방향(xyz), 밝기(w)
uniform vec3 uBrightCol[BRIGHT_N]; // 밝은 별의 빛깔
varying vec3 vDir;
vec3 hash33(vec3 p) {
  p = fract(p * vec3(0.1031, 0.1030, 0.0973));
  p += dot(p, p.yxz + 33.33);
  return fract((p.xxy + p.yxx) * p.zyx);
}
// 하늘의 방향을 천구(별이 붙어 있는 구) 좌표로 바꿔요. 천구 북극은 북쪽 하늘 고도 = 북위 자리에 있어요.
vec3 toCelestial(vec3 d) {
  float sl = sin(uLat), cl = cos(uLat);
  float x = dot(d, vec3(0.0, cl, sl));   // 남쪽 자오선 쪽 적도
  float y = -d.x;                        // 서쪽(시간각이 느는 쪽)
  float z = dot(d, vec3(0.0, sl, -cl));  // 천구 북극 쪽
  // 적경 = 항성시 - 시간각
  float cs = cos(uLst), sn = sin(uLst);
  return vec3(cs * x + sn * y, sn * x - cs * y, z);
}
// 별: 천구를 칸으로 나눠 칸마다 별 하나를 둘지 정해요(맨눈에 보이는 별 수천 개쯤). 화면 점 하나 반 크기로 그려요.
vec3 starField(vec3 c, float px) {
  const float K = 80.0;
  vec3 cell = floor(c * K);
  vec3 h = hash33(cell);
  vec3 h2 = hash33(cell + 17.31);
  vec3 col = vec3(0.0);
  // 별 자리가 이 칸이 덮는 하늘 조각 안에 있을 때만 그려요(조각 밖이면 별이 잘려 금처럼 보여요).
  vec3 sp = normalize((cell + 0.3 + 0.4 * h) / K);
  if (h2.x < 0.06 && all(equal(floor(sp * K), cell))) {
    float ang = length(c - sp);
    float mag = pow(h2.y, 6.0);                    // 조금 밝은 별은 드물어요(가장 밝은 별들은 실제 자리에 따로 그려요)
    float b = 0.025 + 0.32 * mag;
    b *= 0.8 + 0.2 * sin(uTime * (2.0 + 6.0 * h2.z) + h.x * 40.0); // 반짝임
    float size = px * (0.55 + 0.6 * mag);
    vec3 tint = mix(vec3(0.75, 0.85, 1.0), vec3(1.0, 0.85, 0.65), h2.z); // 푸른 별 ~ 주황 별
    col = tint * b * smoothstep(size * 1.5, size * 0.1, ang);
  }
  // 실제 자리의 밝은 별(오리온자리, 북두칠성, 카시오페이아, 시리우스, 직녀·견우 등)
  for (int i = 0; i < BRIGHT_N; i++) {
    float a = length(c - uBright[i].xyz);
    float bb = uBright[i].w;
    float sz = px * (0.7 + 0.35 * min(bb, 3.0));
    col += uBrightCol[i] * bb * (0.85 + 0.15 * sin(uTime * (3.0 + float(i) * 0.37) + float(i))) * smoothstep(sz * 1.6, sz * 0.2, a);
  }
  return col;
}
// 은하수: 은하 적도를 따라 흐릿한 띠, 궁수자리 쪽(은하 중심)이 더 밝아요.
float milkyWay(vec3 c) {
  const vec3 GNP = vec3(-0.8677, -0.1981, 0.4560); // 은하 북극(적경 192.9°, 적위 27.1°)
  const vec3 GC = vec3(-0.0550, -0.8734, -0.4839); // 은하 중심(적경 266.4°, 적위 -28.9°)
  float g = dot(c, GNP);
  float band = exp(-g * g / 0.03);
  float n = vnoise(c.xy * 9.0 + 3.0) * 0.5 + vnoise(c.yz * 17.0 - 5.0) * 0.3 + vnoise(c.zx * 31.0) * 0.2;
  float rift = 1.0 - 0.6 * exp(-(g - 0.03) * (g - 0.03) / 0.0012) * smoothstep(0.2, 0.8, dot(c, GC) + 0.3);
  return band * (0.35 + 0.65 * n) * rift * (0.5 + 0.7 * max(dot(c, GC), 0.0));
}
float fbm5(vec2 p) {
  float a = 0.5, s = 0.0;
  for (int i = 0; i < 5; i++) { s += a * vnoise(p); p = p * 2.03 + vec2(13.7, 7.1); a *= 0.5; }
  return s / 0.96875;
}
// 높이 h(m)의 구름 판 하나. 돌려주는 값: x 그늘(0 밝음~1 어두움), y 짙기(0~1), z 떨어진 거리(m)
vec3 cloudLayer(vec3 d, float h, float cover, float scale, vec2 stretch, float seed) {
  if (cover < 0.005 || d.y < 0.012) return vec3(0.0);
  float dist = h / d.y;
  vec2 p = (d.xz * dist + uWind * (h / 1500.0)) / scale * stretch + seed;
  float n = fbm5(p);
  // 덮인 비율이 cover쯤 되게 문턱을 정해요(잡음 값은 0.5 둘레에 몰려 있어요).
  float th = mix(0.7, 0.3, cover);
  float dens = smoothstep(th, th + 0.1 + 0.12 * cover, n);
  // 해 쪽으로 조금 옮긴 곳이 짙으면 해를 등진 그늘진 쪽이에요.
  float n2 = fbm5(p + normalize(uSunDir.xz + 1e-4) * 0.3);
  float shade = smoothstep(th - 0.05, th + 0.3, n2);
  return vec3(shade, dens, dist);
}
void main() {
  vec3 d = normalize(vDir);
  float up = clamp(d.y, 0.0, 1.0);
  vec3 c = mix(uHorizon, uZenith, pow(up, 0.5));
  // 해 둘레가 조금 밝아요.
  float toward = max(dot(d, uSunDir), 0.0);
  c += uSun * 0.012 * pow(toward, 6.0);
  // 별과 은하수(밤). 달 원반 뒤의 별은 가려요.
  float moonCos = dot(d, uMoonDir);
  if (uStars > 0.01 && d.y > -0.02) {
    vec3 cel = toCelestial(d);
    float px = max(length(fwidth(d)), 1e-5);
    float hide = smoothstep(0.99988, 0.99992, moonCos); // 달 원반 안
    c += (starField(cel, px) + vec3(0.55, 0.6, 0.75) * 0.025 * milkyWay(cel)) * uStars * (1.0 - hide) * smoothstep(-0.02, 0.08, d.y);
  }
  // 해 원반. 실제 시지름(0.53°)으로는 화면에서 점처럼 작아서, 해와 달은 2배쯤 크게 그려요. 해가 지평선 아래면 그리지 않아요.
  float sunCos = dot(d, uSunTrue);
  c += uSunDisc * smoothstep(0.999955, 0.999968, sunCos);
  // 달 원반(실제 시지름 0.52°의 약 2.2배로 그려요): 해가 비추는 쪽만 밝아서 날짜에 맞게 차고 이지러져요.
  // 어두운 쪽은 지구에서 되비친 빛으로 아주 희미해요.
  const float MOON_R = 0.0105;
  if (moonCos > 0.9999 && dot(uMoonLight, vec3(1.0)) > 0.0) {
    vec3 t = d - uMoonDir * moonCos;
    float rr = length(t) / MOON_R;
    if (rr < 1.0) {
      vec3 n = t / MOON_R - uMoonDir * sqrt(1.0 - rr * rr);
      float lit = smoothstep(-0.04, 0.08, dot(n, uSunTrue));
      vec3 ax = normalize(cross(uMoonDir, vec3(0.0, 1.0, 0.0)));
      vec3 ay = cross(ax, uMoonDir);
      vec2 q = vec2(dot(n, ax), dot(n, ay));
      float maria = vnoise(q * 2.6 + 5.0) * 0.65 + vnoise(q * 6.0 + 1.3) * 0.35;
      vec3 face = vec3(0.96, 0.93, 0.86) * (1.0 - 0.32 * smoothstep(0.45, 0.68, maria)) * (0.82 + 0.18 * sqrt(1.0 - rr * rr));
      float edge = smoothstep(1.0, 0.9, rr);
      c += face * uMoonLight * (lit + 0.015) * edge;
    }
  }
  // 달무리처럼 달 둘레가 조금 밝아요.
  c += uMoonLight * 0.006 * pow(max(moonCos, 0.0), 2500.0);
  // 구름: 높은 새털구름 → 중간 구름 → 낮은 뭉게구름 차례로 덮어요. 실제 날씨의 구름 양을 따라요.
  if (uCloud.w > 0.005 && d.y > 0.0) {
    float lum = dot(uHorizon, vec3(0.3, 0.59, 0.11));
    vec3 lit = vec3(lum) * 1.3 + uSun * 0.04; // 해를 받은 쪽: 하늘보다 밝은 흰색(해 질 녘에는 해 빛깔)
    vec3 dark = vec3(lum) * mix(0.92, 0.5, uCloud.w); // 그늘진 아랫면: 많이 덮일수록 어두운 잿빛
    vec3 silver = uSun * 0.03 * pow(toward, 10.0); // 해 가까이 구름 가장자리가 밝게 빛나요
    vec3 hi = cloudLayer(d, 9000.0, uCloud.z, 7000.0, vec2(0.3, 2.6), 71.0);
    vec3 mi = cloudLayer(d, 4200.0, uCloud.y, 3200.0, vec2(1.0, 1.4), 31.0);
    vec3 lo = cloudLayer(d, 1600.0, uCloud.x, 2200.0, vec2(1.0), 0.0);
    // 멀리 있는 구름은 지평선 쪽으로 흐려져요.
    float fh = exp(-hi.z / 60000.0), fm = exp(-mi.z / 45000.0), fl = exp(-lo.z / 30000.0);
    c = mix(c, mix(lit, uHorizon, 1.0 - fh) * 1.02, hi.y * 0.55 * fh);
    c = mix(c, mix(mix(lit, dark, mi.x * 0.7) + silver * (1.0 - mi.y), uHorizon, 1.0 - fm), mi.y * 0.9 * fm);
    c = mix(c, mix(mix(lit, dark, lo.x * 0.85) + silver * (1.0 - lo.y), uHorizon, 1.0 - fl), lo.y * fl);
  }
  gl_FragColor = vec4(c, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

// 흙길 띠(src/outside/lanes.js): 그려진 땅 위에 얹는 반투명 띠예요. 다져진 흙에 가까이서는 바퀴 자국 두 줄이 보이고,
// 가운데와 길섶은 풀이 남아 있어 아래 땅이 비쳐요. 물가에서는 흐려져요.
const LANE_VERT = /* glsl */ `
#include <common>
attribute vec4 aLane; // x: 길 가운데에서 잰 거리(m, 부호 있음), y: 길 반폭, z: 물낯에서 잰 높이, w: 길 끝에서 흐려지는 정도
varying vec4 vLane;
varying vec3 vN;
varying vec3 vWorld;
void main() {
  vLane = aLane;
  vN = normal;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorld = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`;
const LANE_FRAG = /* glsl */ `
#include <common>
${COMMON}
uniform vec3 uRoadColor;
varying vec4 vLane;
varying vec3 vN;
varying vec3 vWorld;
void main() {
  vec3 n = normalize(vN);
  n = n.y < 0.0 ? -n : n;
  float d = length(vWorld - cameraPosition);
  vec2 p = vWorld.xz;
  float rd = abs(vLane.x), halfW = vLane.y;
  float wide = smoothstep(1.2, 1.7, halfW); // 수레가 다니는 넓은 길에만 바퀴 자국이 있어요
  float raa = max(fwidth(rd), 0.02);
  // 길섶은 반듯하지 않고 들쭉날쭉해요.
  float ragged = (vnoise(p * 0.8) - 0.5) * 0.55 + (vnoise(p * 2.9 + 4.0) - 0.5) * 0.2;
  float edge = halfW + ragged * min(1.0, halfW * 0.6);
  float roadK = 1.0 - smoothstep(edge - raa - 0.2, edge + raa + 0.2, rd);
  roadK *= smoothstep(0.05, 0.3, vLane.z) * vLane.w;
  float rNear = 1.0 - smoothstep(15.0, 90.0, d);
  vec3 dirt = uRoadColor * (0.88 + 0.24 * vnoise(p * 0.9)) * (0.92 + 0.16 * vnoise(p * 0.05));
  dirt *= 1.0 + (vnoise(p * 7.0) - 0.5) * 0.16 * rNear; // 가까이서 보이는 잔 흙 알갱이
  float rut = (1.0 - smoothstep(0.12, 0.32, abs(rd - 0.75))) * rNear * wide;
  dirt *= 1.0 - 0.22 * rut;
  // 발밑 가까이에서는 흙에 박힌 잔돌이 보여요(칸마다 하나씩, 다섯 칸에 한 칸꼴).
  float rClose = 1.0 - smoothstep(3.0, 12.0, d);
  if (rClose > 0.0) {
    vec2 g = p * 24.0, ci = floor(g), cf = fract(g);
    vec2 o = vec2(hash12(ci + 1.3), hash12(ci + 7.9)) * 0.5 + 0.25;
    float pr = 0.1 + 0.22 * hash12(ci + 4.1);
    float peb = (1.0 - smoothstep(pr * 0.5, pr, length(cf - o))) * step(0.86, hash12(ci)) * rClose;
    dirt *= 1.0 + peb * (hash12(ci + 3.7) - 0.5) * 0.5; // 밝은 돌과 어두운 돌이 섞여요
  }
  float rMid = (1.0 - smoothstep(0.16, 0.4, rd)) * rNear * wide;
  float rRim = smoothstep(edge - 0.6, edge - 0.1, rd) * smoothstep(0.35, 0.65, vnoise(p * 1.7));
  float a = roadK * (1.0 - max(rMid * 0.7, rRim * 0.6));
  if (a < 0.004) discard;
  vec3 c = dirt * lightAt(n);
  gl_FragColor = vec4(aerial(c, d), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

// 가로등이 길바닥에 비춘 빛(src/outside/lamps.js): 땅에 붙인 둥근 그물을 더하기 섞기로 그려요. 해가 지면 켜져요.
const POOL_VERT = /* glsl */ `
#include <common>
attribute vec3 aPool; // xy: 등 밑에서 잰 자리(반지름 1), z: 물낯에서 잰 높이
varying vec3 vP;
varying vec3 vWorld;
void main() {
  vP = aPool;
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorld = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`;
const POOL_FRAG = /* glsl */ `
#include <common>
${COMMON}
uniform float uLampOn;
uniform vec3 uPoolColor;
varying vec3 vP;
varying vec3 vWorld;
void main() {
  if (uLampOn <= 0.001) discard;
  float r = length(vP.xy);
  float f = max(1.0 - r, 0.0);
  f = f * f * (0.3 + 0.7 * f); // 등 밑이 가장 밝고 가장자리로 부드럽게 사그라져요
  f *= smoothstep(-0.05, 0.3, vP.z); // 물 위에는 비치지 않아요
  float d = length(vWorld - cameraPosition);
  float grain = 0.82 + 0.36 * vnoise(vWorld.xz * 2.1); // 흙과 풀의 얼룩
  vec3 c = uPoolColor * f * grain * uLampOn * exp(-d / uHazeDist);
  gl_FragColor = vec4(c, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

// 가로등 밑동의 그늘: 기둥이 땅에 닿은 자리를 조금 어둡게 해서 땅에 선 것처럼 보이게 해요(같은 둥근 그물을 써요).
/** 빈 집(1·2층) 재질이 한 층에서 다루는 등과 창의 수 */
export const ROOM_LAMPS = 2;
export const ROOM_WINDOWS = 8;

// 빈 집(1·2층)의 방 안: 창으로 드는 하늘빛과 햇빛 자국, 그 방의 천장 등만 받아요(src/outside/units.js).
// 한 층에 방이 둘일 수 있어서(uRoomBox), 빛은 같은 방에만 바로 닿고 옆방에는 사이 문틀로 조금만 새요.
const ROOM_FRAG = /* glsl */ `
#include <common>
${COMMON}
#define LAMPS ${ROOM_LAMPS}
#define WINS ${ROOM_WINDOWS}
uniform vec4 uLampPos[LAMPS]; // 자리와 닿는 거리(w가 0이면 없는 등)
uniform vec4 uLampCol[LAMPS]; // 빛깔·세기, w는 켜진 정도(0~1)
uniform float uLampRoom[LAMPS]; // 등이 있는 방(0 또는 1)
uniform vec4 uWinPos[WINS]; // 창의 방 안쪽 면 가운데와 넓이(w가 0이면 없는 창)
uniform vec4 uWinNrm[WINS]; // 창이 방 안쪽을 보는 방향(xyz)과 하늘이 보이는 정도(w)
uniform vec4 uWinExt[WINS]; // 반 너비, 반 높이, 방 번호, 벽 두께(해가 비스듬하면 창턱·처마에 가려요)
uniform vec4 uRoomBox[2]; // 방의 자리(x0, x1, z0, z1). x0 > x1이면 없는 방
uniform vec4 uDoorway; // 두 방 사이 문틀 가운데(w가 0이면 없음)
uniform float uFill[2]; // 창으로 든 햇빛이 한 번 되비쳐 방을 채우는 양(방마다)
varying vec3 vColor;
varying vec3 vN;
varying vec3 vWorld;
varying vec2 vMat;

// 이 점이 어느 방에 있는지(0 또는 1). 둘째 방 상자 안이면 1이에요.
float roomOf(vec3 q) {
  vec4 b = uRoomBox[1];
  return (b.x <= b.y && q.x >= b.x && q.x <= b.y && q.z >= b.z && q.z <= b.w) ? 1.0 : 0.0;
}
// 옆방의 빛이 사이 문틀로 새어 드는 정도: 문틀을 작은 빛 판으로 봐요.
float spill(vec3 n, vec3 from) {
  if (uDoorway.w <= 0.0) return 0.0;
  vec3 a = uDoorway.xyz - from;
  vec3 d = uDoorway.xyz - vWorld;
  float r2 = dot(d, d);
  return 0.6 * (0.25 + 0.75 * max(dot(n, d * inversesqrt(max(r2, 1e-4))), 0.0)) / ((1.0 + dot(a, a) * 0.5) * (1.0 + r2));
}

void main() {
  vec3 n = normalize(vN);
  float m = floor(vMat.x + 0.5);
  bool horiz = abs(n.y) > 0.6;
  vec2 uv = horiz ? vWorld.xz : vec2(abs(n.x) > 0.6 ? vWorld.z : vWorld.x, vWorld.y);
  vec3 base = vColor;
  float dist = length(vWorld - cameraPosition);
  float my = roomOf(vWorld + n * 0.04);

  // 고르게 도는 빛은 조금뿐이에요(창 둘레와 등 밑이 밝고 구석은 어두워요).
  vec3 light = uAmb * (0.03 + 0.012 * n.y) * RECIPROCAL_PI;
  float sky = 0.0, sun = 0.0;
  float ndl = max(dot(n, uSunDir), 0.0);
  for (int i = 0; i < WINS; i++) {
    vec4 p = uWinPos[i];
    if (p.w <= 0.0) continue;
    vec3 N = uWinNrm[i].xyz;
    vec4 ext = uWinExt[i];
    bool same = abs(ext.z - my) < 0.5;
    // 하늘빛: 창을 하늘빛 판으로 봐요. 창에 가깝고 창을 마주 보는 면일수록 밝아요.
    vec3 d = p.xyz - vWorld;
    float r2 = dot(d, d);
    vec3 l = d * inversesqrt(max(r2, 1e-4));
    float e = uWinNrm[i].w * p.w * max(dot(-l, N), 0.0) * max(dot(n, l), 0.0) / (r2 + 0.5 * p.w);
    sky += same ? e : uWinNrm[i].w * p.w * 0.12 * spill(n, p.xyz);
    // 햇빛 자국: 이 점에서 해 쪽으로 그은 선이 창 구멍(안쪽 면과 바깥 면 둘 다)을 지나면 햇빛이 닿아요.
    float dn = dot(uSunDir, N);
    if (same && ndl > 0.0 && dn < -0.02) {
      float t = dot(p.xyz - vWorld, N) / dn;
      if (t > 0.0) {
        vec3 T = vec3(N.z, 0.0, -N.x);
        vec3 h = vWorld + uSunDir * t - p.xyz;
        vec3 h2 = h + uSunDir * (ext.w / -dn);
        float soft = 0.006 + 0.012 * t; // 멀수록 가장자리가 흐려져요
        float in1 = min(ext.x - abs(dot(h, T)), ext.y - abs(h.y));
        float in2 = min(ext.x + 0.6 * ext.w - abs(dot(h2, T)), ext.y - abs(h2.y));
        sun = max(sun, smoothstep(0.0, soft, in1) * smoothstep(0.0, soft, in2));
      }
    }
  }
  light += uAmb * RECIPROCAL_PI * RECIPROCAL_PI * sky;
  light += uSun * RECIPROCAL_PI * (ndl * sun + (my > 0.5 ? uFill[1] : uFill[0]) * (0.75 + 0.25 * n.y));
  // 천장 등
  float glow = 0.0, nearest = 1e9;
  for (int i = 0; i < LAMPS; i++) {
    vec4 p = uLampPos[i];
    vec4 c = uLampCol[i];
    if (p.w <= 0.0) continue;
    vec3 d = p.xyz - vWorld;
    float r = length(d);
    if (r < nearest) { nearest = r; glow = c.w; }
    float fall = clamp(1.0 - r / p.w, 0.0, 1.0);
    bool same = abs(uLampRoom[i] - my) < 0.5;
    float direct = fall * fall * (0.2 + 0.8 * max(dot(n, d / max(r, 1e-3)), 0.0)) / (1.0 + r * r);
    // 등빛이 벽과 바닥에 되비쳐 방을 고르게 채우는 양을 조금 더해요.
    light += c.rgb * c.w * (same ? direct + 0.035 : 0.5 * spill(n, p.xyz));
  }
  vec3 col;
  if (m == 1.0) {
    // 나무 바닥: 판마다 색이 조금씩 다르고 길이 방향으로 결이 나 있어요.
    float a = horiz ? vWorld.x : uv.x;
    float along = horiz ? vWorld.z : uv.y;
    float row = floor(a / 0.12);
    float board = hash12(vec2(row, floor((along + row * 0.77) / 1.2)));
    float grain = vnoise(vec2(a * 60.0, along * 1.4));
    vec2 f = vec2(fract(a / 0.12), fract((along + row * 0.77) / 1.2));
    float seam = 1.0 - 0.22 * (1.0 - smoothstep(0.0, 0.02, min(f.x, 1.0 - f.x))) - 0.18 * (1.0 - smoothstep(0.0, 0.003, min(f.y, 1.0 - f.y)));
    col = base * (0.84 + 0.2 * board + 0.14 * (grain - 0.5)) * seam * light;
    // 바닥에 비친 창빛(니스 칠한 나무)
    vec3 V = normalize(vWorld - cameraPosition);
    float fr = 0.03 + 0.5 * pow(1.0 - max(dot(-V, n), 0.0), 5.0);
    col += fr * uAmb * RECIPROCAL_PI * RECIPROCAL_PI * sky * 0.6;
  } else if (m == 4.0) {
    // 등 판: 가장 가까운 등이 켜진 만큼 빛나요.
    col = base * (0.6 * light + vec3(2.3, 2.15, 1.9) * glow);
  } else if (m == 6.0) {
    col = base * (0.93 + 0.07 * vnoise(uv * 23.0) + 0.05 * (hash12(floor(uv * 90.0)) - 0.5)) * light;
  } else if (m == 5.0) {
    col = base * (0.97 + 0.03 * vnoise(uv * 3.0)) * light;
  } else if (m == 7.0) {
    // 타일(화장실): 벽은 가로 60·세로 30 cm, 바닥은 30 cm 네모. 줄눈이 조금 어둡고 판마다 색이 살짝 달라요. 윤이 나요.
    vec2 cell = horiz ? vec2(0.3, 0.3) : vec2(0.6, 0.3);
    vec2 q = uv / cell;
    vec2 f = fract(q);
    float g = min(min(f.x, 1.0 - f.x) * cell.x, min(f.y, 1.0 - f.y) * cell.y);
    float grout = 1.0 - smoothstep(0.0012, 0.0028 + dist * 0.0006, g);
    float tile = 0.97 + 0.05 * hash12(floor(q) + 0.37);
    col = mix(base * tile, base * (horiz ? 0.62 : 0.8), grout) * light;
    vec3 V = normalize(vWorld - cameraPosition);
    float fr = 0.04 + 0.5 * pow(1.0 - max(dot(-V, n), 0.0), 5.0);
    col += fr * (uAmb * RECIPROCAL_PI * RECIPROCAL_PI * sky * 0.5 + 0.08 * light);
  } else {
    col = base * light;
  }
  gl_FragColor = vec4(aerial(col, dist), 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

// 창 유리(빈 집, 1층 유리벽): 비스듬히 보면 하늘이 비치고 똑바로 보면 안이 들여다보여요.
const GLASS_VERT = /* glsl */ `
#include <common>
varying vec3 vN;
varying vec3 vWorld;
void main() {
  vN = normalize(mat3(modelMatrix) * normal);
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWorld = wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`;
const GLASS_FRAG = /* glsl */ `
#include <common>
${COMMON}
varying vec3 vN;
varying vec3 vWorld;
void main() {
  vec3 n = normalize(vN); // 바깥을 보는 쪽
  vec3 V = normalize(vWorld - cameraPosition);
  bool fromInside = dot(n, V) > 0.0;
  if (fromInside) n = -n;
  vec3 R = reflect(V, n);
  vec3 sky = R.y > 0.0 ? mix(uHorizon, uZenith, clamp(R.y * 1.6, 0.0, 1.0)) : mix(uHorizon * 0.55, uAmb * 0.1, clamp(-R.y * 3.0, 0.0, 1.0));
  float fr = 0.05 + 0.95 * pow(1.0 - max(dot(-V, n), 0.0), 5.0);
  // 안에서 보면 유리에 비치는 것은 어두운 방이라 거의 안 보여요.
  vec3 col = fromInside ? uAmb * 0.03 : sky;
  float a = fromInside ? 0.04 + 0.3 * fr : 0.1 + 0.8 * fr;
  gl_FragColor = vec4(aerial(col, length(vWorld - cameraPosition)), a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

const SHADE_FRAG = /* glsl */ `
varying vec3 vP;
varying vec3 vWorld;
void main() {
  float f = max(1.0 - length(vP.xy), 0.0);
  gl_FragColor = vec4(vec3(0.0), f * f * 0.5 * smoothstep(-0.05, 0.3, vP.z));
}`;

/** 창밖 재질 모음. update(ctx, dt)로 해와 하늘을 맞춰요. */
export function createOutsideShading(hazeDist) {
  const u = {
    uSunDir: { value: new Vector3(0, 1, 0) },
    uSun: { value: new Color() },
    uAmb: { value: new Color() },
    uHorizon: { value: new Color() },
    uZenith: { value: new Color() },
    uHazeDist: { value: hazeDist },
    uTime: { value: 0 },
    uMoonDir: { value: new Vector3(0, -1, 0) },
    uMoonLight: { value: new Color(0, 0, 0) },
  };
  const make = (vertexShader, fragmentShader, extra = {}, o = {}) =>
    new ShaderMaterial({ uniforms: { ...u, ...extra }, vertexShader, fragmentShader, ...o });

  const noRoad = new DataTexture(new Uint8Array([0]), 1, 1, RedFormat);
  noRoad.needsUpdate = true;
  const terrain = make(TERRAIN_VERT, TERRAIN_FRAG, {
    uWater: { value: new Color(0x4c5a60) },
    uRoadMap: { value: noRoad },
    uRoadMin: { value: new Vector2() },
    uRoadSize: { value: new Vector2(1, 1) },
    uRoadOn: { value: 0 },
    uRoadReach: { value: 3 },
    uRoadHalf: { value: 2 },
    uRoadColor: { value: new Color('#8d7859') }, // 마른 흙
  }, { vertexColors: true });
  const bark = make(BARK_VERT, BARK_FRAG, {}, { vertexColors: true });
  const facade = make(FACADE_VERT, FACADE_FRAG, {
    uLampPos: { value: Array.from({ length: FACADE_LAMPS }, () => new Vector4()) },
    uLampCol: { value: Array.from({ length: FACADE_LAMPS }, () => new Vector4()) },
    uLampOn: { value: 0 },
    uGlow: { value: 0 },
    uTower: { value: new Vector4() },
    uWinPos: { value: Array.from({ length: FACADE_WINDOWS }, () => new Vector4()) },
    uWinNrm: { value: Array.from({ length: FACADE_WINDOWS }, () => new Vector4()) },
  }, { vertexColors: true });
  // 흙길 띠: 땅과 같은 흙빛(uRoadColor)을 써요. 땅과 거의 같은 높이라 깊이는 쓰지 않고, 땅보다 조금 앞에 그려요.
  const lane = make(LANE_VERT, LANE_FRAG, { uRoadColor: terrain.uniforms.uRoadColor }, {
    transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4,
    side: DoubleSide, forceSinglePass: true, // 띠는 위만 보니까 두 번 나눠 그리지 않아요
  });
  // 가로등이 길바닥에 비춘 빛. 세기와 빛깔은 src/outside/index.js에서 OUTSIDE.lanes.lamps 값으로 정해요.
  const pool = make(POOL_VERT, POOL_FRAG, { uLampOn: facade.uniforms.uLampOn, uPoolColor: { value: new Color(0.3, 0.21, 0.12) } }, {
    transparent: true, depthWrite: false, blending: AdditiveBlending, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -6,
  });
  const shade = make(POOL_VERT, SHADE_FRAG, {}, {
    transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -6,
  });
  const foam = make(FOAM_VERT, FOAM_FRAG, {}, {
    transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4,
    side: DoubleSide, // 물결 판은 감는 방향이 섞여 있어서 양면으로 그려요(위에서만 보여요).
  });
  const card = make(CARD_VERT, CARD_FRAG, {
    uAtlas: { value: null },
    uTwigColor: { value: new Color() },
  }, { side: DoubleSide });
  const sky = make(SKY_VERT, SKY_FRAG, {
    uCloud: { value: new Vector4() },
    uWind: { value: new Vector2() },
    uSunTrue: { value: new Vector3(0, 1, 0) },
    uSunDisc: { value: new Color(0, 0, 0) },
    uStars: { value: 0 },
    uLst: { value: 0 },
    uLat: { value: (SITE.lat * Math.PI) / 180 },
    // 밝은 별: 천구 위 방향과 밝기(등급 하나에 약 1.8배), 빛깔(푸른 별 ~ 붉은 별)
    uBright: { value: BRIGHT_STARS.map(([, ra, dec, mag]) => {
      const r = (ra * Math.PI) / 180, d = (dec * Math.PI) / 180;
      return new Vector4(Math.cos(d) * Math.cos(r), Math.cos(d) * Math.sin(r), Math.sin(d), 0.05 * 1.8 ** (5.5 - mag));
    }) },
    uBrightCol: { value: BRIGHT_STARS.map(([, , , , t]) => new Color().setRGB(0.75, 0.85, 1.0).lerp(new Color().setRGB(1.0, 0.72, 0.5), t)) },
  }, { depthWrite: false, side: 1 /* BackSide */ });

  const ZENITH = new Color(0.55, 0.68, 0.95);
  // 달 자리는 몇 초에 한 번만 다시 계산해요(1초에 약 0.004°밖에 안 움직여요).
  let moonAt = -1e9, moon = null;
  const moonDir = new Vector3();
  function update(ctx, dt) {
    const s = ctx.sun;
    const now = ctx.time?.now ? ctx.time.now() : new Date();
    const su = sky.uniforms;
    su.uSunTrue.value.copy(s.dir).normalize();
    const el = (Math.asin(Math.max(-1, Math.min(1, su.uSunTrue.value.y))) * 180) / Math.PI;
    // 해 원반: 지평선 언저리에서는 붉게, 지면 사라져요.
    const sunUp = Math.min(1, Math.max(0, (el + 0.6) / 1.2));
    su.uSunDisc.value.copy(s.color).multiplyScalar(40 * sunUp);
    // 별: 해가 지평선 아래 4°부터 보이기 시작해 14°에서 가장 많이 보여요. 밝은 달이 떠 있으면 흐린 별이 덜 보여요.
    const night = Math.min(1, Math.max(0, (-4 - el) / 10));
    // 건물 등: 해가 3° 아래로 내려가면 켜지기 시작해 지평선 아래 2°에서 다 켜져요. 아래층 창은 조금 늦게 하나둘 켜져요.
    facade.uniforms.uLampOn.value = Math.min(1, Math.max(0, (3 - el) / 5));
    facade.uniforms.uGlow.value = Math.min(1, Math.max(0, (1 - el) / 6));
    const t = now.getTime();
    if (Math.abs(t - moonAt) > 5000) {
      moonAt = t;
      moon = moonPosition(now);
      moonDir.set(...sunDirection(moon.azimuth, moon.elevation));
    }
    const moonUp = Math.min(1, Math.max(0, (moon.elevation + 0.5) / 1.5));
    su.uStars.value = night * night * (1 - 0.45 * moon.illuminated * moonUp);
    su.uLst.value = (localSiderealDeg(now) * Math.PI) / 180;
    u.uMoonDir.value.copy(moonDir);
    // 달 원반 밝기: 밤에는 희게 빛나고, 낮에는 파란 하늘에 희미하게 떠 있어요.
    const bgc = ctx.scene.background;
    const skyLum = bgc && bgc.isColor ? 0.2126 * bgc.r + 0.7152 * bgc.g + 0.0722 * bgc.b : 0.5;
    // 밤에는 화면 밝기(노출)가 높아서, 그대로 두면 달 원반이 하얗게 날아가 번진 빛 덩어리로만 보여요(2026-12-16, 사용자가 망원경으로 봄).
    // 달의 바다 무늬와 차고 이지러진 모양이 보이게, 화면에 나오는 밝기가 0.8쯤 되도록 노출에 맞춰요.
    const expo = Math.max(0.05, ctx.renderer?.toneMappingExposure ?? 1);
    const nightGain = Math.min(1.1, 0.8 / expo);
    const gain = moonUp * (night > 0 ? nightGain * night + skyLum * 0.6 * (1 - night) : skyLum * 0.6);
    u.uMoonLight.value.setRGB(1, 0.97, 0.9).multiplyScalar(gain);
    u.uSunDir.value.copy(s.dir);
    if (u.uSunDir.value.y < 0.02) u.uSunDir.value.y = 0.02;
    u.uSunDir.value.normalize();
    u.uSun.value.copy(s.color).multiplyScalar(s.illuminance);
    const bg = ctx.scene.background;
    if (bg && bg.isColor) {
      u.uHorizon.value.copy(bg);
      u.uZenith.value.copy(bg).multiply(ZENITH);
      u.uAmb.value.copy(bg).multiplyScalar(3.0); // 하늘 전체에서 오는 빛(하늘 밝기 × π 어림)
    }
    u.uTime.value = (u.uTime.value + dt) % 3600;
    // 구름: 실제 날씨의 구름 양, 바람에 밀려 흘러가요(높은 곳은 땅바닥 바람보다 2.5배쯤 빨라요).
    const w = ctx.weather;
    if (w) {
      sky.uniforms.uCloud.value.set(w.low, w.mid, w.high, w.cover);
      const toward = ((w.windDir + 180) * Math.PI) / 180, v = Math.min(25, Math.max(2, w.windSpeed * 2.5));
      const wind = sky.uniforms.uWind.value;
      wind.x = (wind.x - Math.sin(toward) * v * dt) % 200000;
      wind.y = (wind.y + Math.cos(toward) * v * dt) % 200000;
    }
  }
  // 빈 집 한 층의 방 안 재질(층마다 등과 창이 달라서 따로 만들어요). 해와 하늘 값은 함께 써요.
  const room = () => make(FACADE_VERT, ROOM_FRAG, {
    uLampPos: { value: Array.from({ length: ROOM_LAMPS }, () => new Vector4()) },
    uLampCol: { value: Array.from({ length: ROOM_LAMPS }, () => new Vector4()) },
    uLampRoom: { value: new Array(ROOM_LAMPS).fill(0) },
    uWinPos: { value: Array.from({ length: ROOM_WINDOWS }, () => new Vector4()) },
    uWinNrm: { value: Array.from({ length: ROOM_WINDOWS }, () => new Vector4()) },
    uWinExt: { value: Array.from({ length: ROOM_WINDOWS }, () => new Vector4()) },
    uRoomBox: { value: [new Vector4(1, -1, 1, -1), new Vector4(1, -1, 1, -1)] },
    uDoorway: { value: new Vector4() },
    uFill: { value: [0, 0] },
  }, { vertexColors: true });
  const glass = make(GLASS_VERT, GLASS_FRAG, {}, { transparent: true, depthWrite: false, side: DoubleSide, forceSinglePass: true });
  return { terrain, bark, card, sky, facade, foam, lane, pool, shade, room, glass, uniforms: u, update };
}
