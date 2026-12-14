// 창밖 구역: 도시가 되기 전의 서울 땅(산, 강, 모래섬, 들판, 숲)과 방이 든 건물의 아래층이에요.
// 방 안의 빛 계산(반사광, 누르기 광선)에는 끼지 않아요. 햇빛과 하늘빛은 직접 계산하는 가벼운 재질로 그려요.
import {
  BoxGeometry, BufferAttribute, BufferGeometry, Color, FogExp2, Group, Mesh, ShaderMaterial, UniformsLib, UniformsUtils, Vector3,
} from 'three';
import { SITE, kstParts } from '../sun.js';
import { createTerrainModel, polarGrid, curvatureDrop, fbm } from './terrain.js';
import { dayOfYear, seasonPalette } from './season.js';
import { createTrees } from './trees.js';

const VERT = /* glsl */ `
#include <common>
#include <fog_pars_vertex>
#ifdef USE_INSTANCING
#define aWater 0.0
#else
attribute float aWater;
#endif
varying vec3 vColor;
varying vec3 vN;
varying float vWater;
void main() {
  vColor = color;
  vec4 mvPosition = vec4(position, 1.0);
  vec3 n = normal;
#ifdef USE_INSTANCING
  mvPosition = instanceMatrix * mvPosition;
  n = mat3(instanceMatrix) * n;
#endif
#ifdef USE_INSTANCING_COLOR
  vColor *= instanceColor;
#endif
  vN = n;
  vWater = aWater;
  mvPosition = modelViewMatrix * mvPosition;
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`;

const FRAG = /* glsl */ `
#include <common>
#include <fog_pars_fragment>
uniform vec3 uSunDir;
uniform vec3 uSun;
uniform vec3 uSky;
varying vec3 vColor;
varying vec3 vN;
varying float vWater;
void main() {
  vec3 n = normalize(vN);
  float ndl = max(dot(n, uSunDir), 0.0);
  vec3 light = (uSky * (0.62 + 0.38 * n.y) + uSun * ndl) * RECIPROCAL_PI;
  vec3 c = vColor * light;
  // 물에는 하늘이 비쳐요.
  c = mix(c, uSky * 0.42 * RECIPROCAL_PI * 2.2 + vColor * light * 0.3, vWater * 0.75);
  gl_FragColor = vec4(c, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
}`;

/** 창밖 재질(땅과 나무가 함께 써요). 매 프레임 sync(ctx)로 해와 하늘을 맞춰요. */
export function createOutsideMaterial() {
  const uniforms = UniformsUtils.merge([
    UniformsLib.fog,
    { uSunDir: { value: new Vector3(0, 1, 0) }, uSun: { value: new Color() }, uSky: { value: new Color() } },
  ]);
  const material = new ShaderMaterial({ uniforms, vertexShader: VERT, fragmentShader: FRAG, vertexColors: true, fog: true });
  return material;
}

export function create(ctx) {
  const O = ctx.layout.OUTSIDE;
  const group = new Group();
  group.name = 'outside';
  group.userData.skipGI = true; // 방 안 반사광 계산에서는 빼요(전처럼 하늘색만 봐요)
  group.userData.noRaycast = true; // 누르기 광선이 큰 땅을 뒤지지 않게 해요

  const model = createTerrainModel(O, SITE);
  const groundY = -O.floorAboveGround; // 방 바로 아래 땅의 높이(장면 좌표)
  const siteH = model.sample(0, 0).h;

  // ── 땅
  const grid = polarGrid(O.rings, O.segments, 6, O.radius);
  const count = grid.xs.length;
  const pos = new Float32Array(count * 3);
  const info = new Float32Array(count * 5); // 물, 모래, 바위, 숲 무늬, 소나무 비율
  for (let i = 0; i < count; i++) {
    const x = grid.xs[i], z = grid.zs[i];
    const s = model.sample(x, z);
    const d = Math.hypot(x, z);
    pos[i * 3] = x;
    pos[i * 3 + 1] = groundY + (s.h - siteH) - curvatureDrop(d);
    pos[i * 3 + 2] = z;
    info[i * 5] = s.water;
    info[i * 5 + 1] = s.sand;
    info[i * 5 + 2] = s.rock;
    info[i * 5 + 3] = fbm(x / 160, z / 160, 3);
    info[i * 5 + 4] = fbm(x / 700 + 31, z / 700, 3);
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new BufferAttribute(pos, 3));
  geometry.setIndex(grid.index);
  geometry.computeVertexNormals();
  const colors = new Float32Array(count * 3);
  const waterAttr = new Float32Array(count);
  for (let i = 0; i < count; i++) waterAttr[i] = info[i * 5];
  geometry.setAttribute('color', new BufferAttribute(colors, 3));
  geometry.setAttribute('aWater', new BufferAttribute(waterAttr, 1));

  const material = createOutsideMaterial();
  const ground = new Mesh(geometry, material);
  ground.name = 'outside-ground';
  ground.frustumCulled = false;
  group.add(ground);

  // ── 계절 색 칠하기: 물, 모래톱, 풀밭, 숲(활엽수와 소나무), 바위
  const normals = geometry.getAttribute('normal').array;
  const c = new Color(), t = new Color();
  function paint(pal) {
    for (let i = 0; i < count; i++) {
      const water = info[i * 5], sand = info[i * 5 + 1], rock = info[i * 5 + 2], mottle = info[i * 5 + 3], pineK = info[i * 5 + 4];
      const y = pos[i * 3 + 1] - groundY + siteH; // 해발 어림(지구 둥근 것 빼기 전)
      const slope = 1 - normals[i * 3 + 1];
      if (water > 0.5) {
        c.copy(pal.water);
      } else {
        // 높거나 비탈진 곳은 숲, 낮고 평평한 곳은 풀밭이에요.
        const forest = Math.min(1, Math.max(0, (y - 18) / 25 + slope * 6 + (mottle - 0.5) * 0.8)) * (1 - sand * 0.9);
        const pine = Math.min(1, Math.max(0, (pineK - 0.42) * 2.2 + slope * 1.5));
        t.copy(pal.decid).lerp(pal.pine, pine);
        c.copy(pal.grass).lerp(t, forest);
        c.lerp(pal.reed, sand * 0.75);
        c.lerp(pal.sand, sand * 0.35 * (1 - forest));
        c.lerp(pal.rock, rock);
        c.multiplyScalar(0.86 + 0.28 * mottle);
      }
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }
    geometry.getAttribute('color').needsUpdate = true;
  }

  // ── 방이 든 건물의 아래층(땅까지 내려가는 벽)
  const L = ctx.layout;
  const D = L.ROOMS.desk, B = L.ROOMS.bed;
  const wallMat = ctx.materials.get('exterior');
  const under = (x0, x1, z0, z1) => {
    const g = new BoxGeometry(x1 - x0, O.floorAboveGround + 0.5, z1 - z0);
    const m = new Mesh(g, wallMat);
    m.position.set((x0 + x1) / 2, groundY + (O.floorAboveGround + 0.5) / 2 - 0.52, (z0 + z1) / 2);
    m.userData.static = true;
    return m;
  };
  group.add(under(-L.T_PART, D.x1 + L.T_EXT, -L.T_EXT, D.z1 + L.T_EXT));
  group.add(under(B.x0 - L.T_EXT, -L.T_PART, -L.T_EXT, B.z1 + L.T_EXT));

  // ── 가까운 나무
  let trees = null;
  try {
    trees = createTrees(ctx, { model, groundY, siteH, material });
    if (trees) group.add(trees.object3d);
  } catch (e) {
    console.warn('나무를 만들지 못했어요:', e);
  }

  // ── 먼 곳이 흐려지는 안개(방 안처럼 가까운 곳에는 거의 없어요)
  const fog = new FogExp2(0xbcd3ea, O.fogDensity);
  ctx.scene.fog = fog;

  let paintedDay = -1;
  function checkSeason() {
    const p = kstParts(ctx.time.now());
    const doy = dayOfYear(p.year, p.month, p.day);
    if (doy === paintedDay) return;
    paintedDay = doy;
    const pal = seasonPalette(doy);
    paint(pal);
    trees?.paint(pal, doy);
  }
  checkSeason();

  let since = 0;
  function update(dt) {
    const u = material.uniforms;
    const s = ctx.sun;
    u.uSunDir.value.copy(s.dir);
    if (u.uSunDir.value.y < 0.02) u.uSunDir.value.y = 0.02;
    u.uSunDir.value.normalize();
    u.uSun.value.copy(s.color).multiplyScalar(s.illuminance);
    const sky = ctx.scene.background;
    if (sky && sky.isColor) {
      u.uSky.value.copy(sky).multiplyScalar(2.2);
      fog.color.copy(sky);
    }
    since += dt;
    if (since > 2) {
      since = 0;
      checkSeason();
    }
  }

  return { object3d: group, update };
}
