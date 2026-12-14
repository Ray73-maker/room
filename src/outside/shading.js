// 창밖의 재질(땅·물·나무·하늘)이 함께 쓰는 빛 계산이에요. 방 안 빛 계산(반사광, 그림자)과 따로 가볍게 해요.
// - 햇빛과 하늘빛은 src/lighting/basic.js가 매 프레임 채우는 ctx.sun과 하늘색(ctx.scene.background)을 따라요.
// - 먼 곳은 하늘의 지평선 색으로 푸르스름하게 흐려져요(공기 원근).
// - 질감은 그림 파일 없이 셰이더 안의 잡음으로 만들어요(풀결, 숲의 우듬지, 물결).
import { Color, DataTexture, DoubleSide, RedFormat, ShaderMaterial, Vector2, Vector3, Vector4 } from 'three';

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

const COMMON = /* glsl */ `
uniform vec3 uSunDir;
uniform vec3 uSun;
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

// 잎·잔가지·솔잎·버들가지 판: 그림 묶음(코드로 그림)에서 모양을 오려 내고, 철에 따라 색과 잎의 양이 바뀌어요.
const CARD_VERT = /* glsl */ `
#include <common>
uniform float uTime;
attribute vec3 aCard; // x: 종류(0 잔가지, 1 잎, 2 솔잎, 3 버들가지), y: 판마다 정한 0~1 값, z: 흔들림 정도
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
uniform float uLeaf;
uniform vec3 uLeafColor;
uniform vec3 uTwigColor;
uniform vec3 uPineColor;
uniform vec3 uWillowColor;
varying vec2 vUv;
varying vec3 vN;
varying vec3 vWorld;
varying vec3 vTint;
varying float vKind;
varying float vSeed;
void main() {
  // 잎은 철에 따라 판째로 돋거나 떨어져요.
  if (vKind > 0.5 && vKind < 1.5 && vSeed > uLeaf) discard;
  vec4 t = texture2D(uAtlas, vUv);
  // 멀어지면 가는 가지가 흐릿하게 뭉개져요. 그때는 화면 점마다 기준을 흩뜨려서, 덮인 만큼만 성글게 보이게 해요
  // (한 덩어리로 꽉 차거나 통째로 사라지지 않아요).
  float dist = length(vWorld - cameraPosition);
  float thr = mix(0.45, 0.12 + 0.76 * hash12(gl_FragCoord.xy), smoothstep(15.0, 160.0, dist));
  if (t.a < thr) discard;
  // 그림의 빈 곳(검은색)이 섞여 어두워진 색을 되살려요.
  t.rgb = min(t.rgb / max(t.a, 0.05), vec3(1.0));
  vec3 base = vKind < 0.5 ? uTwigColor : vKind < 1.5 ? uLeafColor : vKind < 2.5 ? uPineColor : uWillowColor;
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
varying vec3 vDir;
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
  const card = make(CARD_VERT, CARD_FRAG, {
    uAtlas: { value: null },
    uLeaf: { value: 0 },
    uLeafColor: { value: new Color() },
    uTwigColor: { value: new Color() },
    uPineColor: { value: new Color() },
    uWillowColor: { value: new Color() },
  }, { side: DoubleSide });
  const sky = make(SKY_VERT, SKY_FRAG, {
    uCloud: { value: new Vector4() },
    uWind: { value: new Vector2() },
  }, { depthWrite: false, side: 1 /* BackSide */ });

  const ZENITH = new Color(0.55, 0.68, 0.95);
  function update(ctx, dt) {
    const s = ctx.sun;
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
  return { terrain, bark, card, sky, uniforms: u, update };
}
