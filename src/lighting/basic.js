// 방의 빛을 정해요. 해 위치에 맞는 햇빛과 그림자, 하늘빛, 방의 등, 하늘색 배경.
// 밝기 값은 눈으로 맞춘 어림값이에요. 되비치는 빛은 gi.js, 화면 밝기는 exposure.js가 맡아요.
// 실제 밝기 단위 계산(daylight.js, estimate.js)으로 바꾸는 일은 5단계에서 다시 봐요.
import { AmbientLight, Color, DirectionalLight, Group, HemisphereLight, MathUtils, PMREMGenerator, PointLight, SpotLight, Vector3 } from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { sunPosition, sunDirection } from '../sun.js';
import { createGI } from './gi.js';
import { createExposure } from './exposure.js';

const { clamp, smoothstep, lerp } = MathUtils;
const SHADOW_STEP_DEG = 0.15; // 해가 이만큼 움직이면 그림자를 다시 그려요
const NIGHT_FILL = 0.008; // 반사광을 못 쓰는 기기에서, 불 꺼진 밤의 방에 남기는 아주 약한 밤하늘빛
// 노출을 올릴 수 있는 한계. 낮에는 볕이 덜 드는 방도 눈이 익은 것처럼 환하게 보이게 넉넉히 두고,
// 밤에는 등을 켠 방(0.8~1.1쯤)의 두세 배까지만 올려서, 불 꺼진 방은 창가만 어슴푸레하고 나머지는 캄캄하게 남겨요.
const EXPOSURE_MAX_DAY = 5, EXPOSURE_MAX_NIGHT = 2.5;
// 낮의 정도(0~1)가 이보다 낮을 때 등을 끄면 반사광을 바로 비워요(src/lighting/gi.js).
const BLANK_BELOW_DAY = 0.15;
const NIGHT_BELOW_DEG = -8; // 해 고도가 이보다 낮으면 하늘빛이 더 변하지 않는 밤이에요

export function create(ctx) {
  const L = ctx.layout;
  const H = L.CEILING_H;
  const group = new Group();
  group.name = '조명';

  const xs = L.WALLS.flatMap((w) => [w.x0, w.x1]), zs = L.WALLS.flatMap((w) => [w.z0, w.z1]);
  const center = new Vector3((Math.min(...xs) + Math.max(...xs)) / 2, 0, (Math.min(...zs) + Math.max(...zs)) / 2);
  const reach = Math.hypot(Math.max(...xs) - Math.min(...xs), Math.max(...zs) - Math.min(...zs)) / 2 + 1.5;

  // 햇빛
  const sun = new DirectionalLight(0xffffff, 0);
  sun.name = '햇빛';
  sun.castShadow = true;
  sun.shadow.mapSize.set(ctx.quality.sunShadowSize, ctx.quality.sunShadowSize);
  Object.assign(sun.shadow.camera, { left: -reach, right: reach, top: reach, bottom: -reach, near: 1, far: 60 });
  sun.shadow.bias = -0.0003;
  sun.shadow.normalBias = 0.015;
  sun.shadow.radius = 2.5;
  sun.target.position.copy(center);
  group.add(sun, sun.target);

  // 하늘빛과 방 안에 퍼진 빛(어림)
  const hemi = new HemisphereLight(0xe3ecff, 0xe6dfd3, 0);
  const ambient = new AmbientLight(0xffffff, 0);
  const bounce = new PointLight(0xffe2bd, 0, 0, 2); // 햇빛이 바닥에 닿아 방을 밝히는 것을 흉내 내요
  group.add(ambient);

  // 방의 등. 켜고 끌 때 재질을 다시 만들지 않도록 늘 장면에 두고 밝기만 바꿔요.
  const lamps = [];
  for (const def of L.LIGHTS) {
    if (def.kind === 'ceiling') {
      // 천장 등은 아래로만 비춰요. 천장은 바닥과 벽에서 되비친 빛으로 밝아져요.
      const light = new SpotLight(new Color(1, 0.96, 0.91), 0, 0, 1.36, 0.85, 2);
      light.position.set(def.x, H - 0.06, def.z);
      light.target.position.set(def.x, 0, def.z);
      light.castShadow = true;
      light.shadow.mapSize.set(ctx.quality.lampShadowSize, ctx.quality.lampShadowSize);
      light.shadow.camera.near = 0.05;
      light.shadow.camera.far = 9;
      light.shadow.bias = -0.0006;
      light.shadow.normalBias = 0.02; // 빛이 스치는 면(문틀 안쪽)에 톱니 얼룩이 지지 않게
      light.shadow.radius = 4;
      light.name = def.name;
      group.add(light, light.target);
      lamps.push({ def, light, full: 11 });
    } else {
      const deskH = L.FURNITURE.desk.h;
      const light = new SpotLight(new Color(1, 0.83, 0.62), 0, 0, 1.0, 0.7, 2);
      light.position.set(def.x - 0.2, deskH + 0.37, def.z);
      light.target.position.set(def.x - 0.36, deskH, def.z);
      light.name = def.name;
      group.add(light, light.target);
      lamps.push({ def, light, full: 0.34 }); // 책상 위가 천장 등 아래와 비슷하거나 조금 더 밝은 정도(1.3은 책상이 하얗게 날아가 눈부셨어요, 2026-12-16)
    }
  }

  // 금속과 유리에 비칠 주변 빛(코드로 만든 것). 밝기는 낮과 밤, 등에 따라 바꿔요.
  const pmrem = new PMREMGenerator(ctx.renderer);
  ctx.scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  pmrem.dispose();

  const background = new Color(0xbcd3ea);
  ctx.scene.background = background;
  // 밤하늘은 아주 약한 달빛 정도예요. 불을 다 끄면 창이 어렴풋이 보이고 방은 거의 보이지 않아요.
  const DAY = new Color(0xdfe8f2), NIGHT = new Color().setRGB(0.012, 0.018, 0.034), DUSK = new Color(0xf0a070);
  const exposure = createExposure(ctx);
  ctx.exposure = exposure;

  // 방 안에 되비치는 빛. 쓸 수 없는 기기에서는 null이고, 그때는 어림한 채움 빛을 써요.
  let gi = null;
  try {
    gi = ctx.params.gi === false ? null : createGI(ctx);
  } catch (e) {
    console.warn('반사광을 켜지 못했어요:', e);
  }
  ctx.gi = gi;
  // 하늘빛 반구와 되비침 점은 반사광을 못 쓸 때만 장면에 넣어요. 쓰지 않는 빛을 넣어 두면 재질마다 계산이 늘어요.
  if (!gi) group.add(hemi, bounce);
  const giDir = new Vector3(0, -1, 0);

  const dir = new Vector3();
  const lastShadowDir = new Vector3(0, -1, 0);
  let lastShadowVersion = -1;
  const hit = new Vector3();
  const grey = new Color();
  // 첫 프레임에는 벽과 가구가 막 놓인 참이에요. 반사광과 노출은 방이 다 갖춰진 둘째 프레임부터 계산해요.
  // (방이 비어 있을 때 반사광을 계산하면 측정점이 사방에서 하늘만 보게 돼요.)
  let frameNo = 0;

  function update(dt, initial = false) {
    if (!initial) frameNo++;
    const ready = frameNo >= 2;
    const p = sunPosition(ctx.time.now());
    dir.set(...sunDirection(p.azimuth, p.elevation));
    const el = p.elevation;
    const dayFactor = smoothstep(el, -6, 6);
    const low = clamp(1 - el / 30, 0, 1);

    // 흐린 날은 구름이 해를 가려 햇빛(그림자 지는 빛)이 약해지고 하늘이 잿빛이 돼요(src/app/weather.js).
    const wx = ctx.weather;
    const overcast = wx ? smoothstep(clamp(wx.low * 0.9 + wx.mid * 0.6 + wx.high * 0.12, 0, 1), 0.35, 1.0) : 0;
    const sunPower = 5.5 * smoothstep(el, -1, 8) * (0.5 + 0.5 * smoothstep(el, 0, 30)) * (1 - 0.88 * overcast);
    sun.color.setRGB(1, 0.94 - 0.2 * low, 0.86 - 0.42 * low);
    sun.intensity = sunPower;
    // 해가 진 뒤에는 빛이 아래에서 올라오지 않게 방향을 지평선 위로 붙들어 둬요.
    const y = Math.max(dir.y, 0.03);
    sun.position.copy(center).add(hit.set(dir.x, y, dir.z).normalize().multiplyScalar(30));

    // 등: 상태에 맞춰 부드럽게 켜고 꺼요.
    let lampLevel = 0; // 켜진 등의 수(켜지고 꺼지는 중에는 그 사이 값)
    let fading = false; // 켜지거나 꺼지는 중인 등이 있음
    let dimming = false; // 그 가운데 꺼지는 중인 등이 있음
    const k = 1 - Math.exp(-dt * 14);
    for (const lamp of lamps) {
      const on = !!ctx.state.get(`light.${lamp.def.id}.on`);
      const target = on ? lamp.full : 0;
      let level = lerp(lamp.light.intensity, target, dt > 0 ? k : 1);
      if (Math.abs(level - target) < lamp.full * 0.003) {
        level = target; // 다 왔으면 딱 맞춰요(꺼진 등은 정확히 0)
      } else {
        fading = true;
        if (!on) dimming = true;
      }
      lamp.light.intensity = level;
      lampLevel += level / lamp.full;
    }

    // 어림으로 채우는 빛은 집 전체에 고르게 더해져요. 그래서 반사광을 계산할 때는 등 때문에 더하지 않아요
    // (더하면 불 꺼진 옆방까지 밝아져요). 등의 빛이 방에 퍼지는 것은 반사광 계산이 맡아요.
    // 반사광을 못 쓰는 기기에서만 낮의 밝기와 켜진 등에 비례하게 채워요. 밤에 불을 모두 끄면 아주 약한
    // 밤하늘빛만 남아서 거의 아무것도 보이지 않아요.
    const lit = Math.max(dayFactor, Math.min(1, lampLevel));
    hemi.intensity = gi ? 0 : NIGHT_FILL + 0.04 * lit + 0.5 * dayFactor;
    ambient.intensity = gi ? 0 : 0.02 * lit + 0.1 * dayFactor;

    // 햇빛이 들어오는 창을 찾아, 그 빛이 닿는 바닥 근처에 되비친 빛을 둬요.
    bounce.intensity = 0;
    if (!gi && sunPower > 0.2 && dir.y > 0.03) {
      let best = null, bestDot = 0.15;
      for (const w of L.WINDOWS) {
        const d = w.facing[0] * dir.x + w.facing[2] * dir.z;
        if (d > bestDot) { best = w; bestDot = d; }
      }
      if (best) {
        const wall = L.WALLS.find((x) => x.id === best.wall);
        const mid = (best.a0 + best.a1) / 2;
        if (wall.along === 'x') hit.set(mid, best.sill + 0.3, best.facing[2] > 0 ? wall.z0 : wall.z1);
        else hit.set(best.facing[0] > 0 ? wall.x0 : wall.x1, best.sill + 0.3, mid);
        hit.addScaledVector(dir, -hit.y / dir.y);
        const room = L.ROOMS[best.room];
        bounce.position.set(clamp(hit.x, room.x0 + 0.4, room.x1 - 0.4), 0.45, clamp(hit.z, room.z0 + 0.4, room.z1 - 0.4));
        bounce.color.copy(sun.color);
        bounce.intensity = 0.9 * sunPower * bestDot;
      }
    }

    // 둘레 비침(환경 빛)도 집 전체에 고르게 더해지는 빛이라, 반사광을 계산할 때는 낮에만 조금 둬요.
    ctx.scene.environmentIntensity = gi ? 0.1 * dayFactor : 0.03 * lit + 0.16 * dayFactor + 0.07 * lampLevel;

    // 하늘색: 낮, 해 질 녘, 밤
    background.copy(NIGHT).lerp(DAY, dayFactor).lerp(DUSK, 0.55 * clamp(1 - Math.abs(el - 1) / 9, 0, 1) * smoothstep(el, -8, -2) * (1 - 0.7 * overcast));
    if (overcast > 0) {
      const lum = background.r * 0.3 + background.g * 0.59 + background.b * 0.11;
      background.lerp(grey.setRGB(lum, lum, lum * 1.03), 0.75 * overcast).multiplyScalar(1 - 0.22 * overcast);
    }

    // 다른 모듈이 읽는 해의 상태
    const s = ctx.sun;
    s.azimuth = p.azimuth;
    s.elevation = el;
    s.dir.copy(dir);
    s.illuminance = sunPower;
    s.color.copy(sun.color);
    s.isUp = el > 0;

    // 그림자는 해가 눈에 띄게 움직였거나 무언가 바뀌었을 때만 다시 그려요.
    const moved = Math.acos(clamp(lastShadowDir.dot(dir), -1, 1)) * MathUtils.RAD2DEG;
    if (moved > SHADOW_STEP_DEG || ctx.versions.shadows !== lastShadowVersion) {
      lastShadowDir.copy(dir);
      lastShadowVersion = ctx.versions.shadows;
      ctx.view.requestShadowUpdate();
    }

    // 반사광: 해가 눈에 띄게 움직였으면 이어서 다시 계산하고, 등이 켜지고 꺼지는 중이거나 시각이 크게
    // 바뀌었으면 남아 있던 빛을 버리고 처음부터 다시 계산해요(끈 등의 빛이 방에 남지 않게).
    // 어두울 때 등을 끄면 다시 계산이 끝나기를 기다리지 않고 반사광을 바로 비워요. 낮에는 창으로 들어온
    // 빛이 반사광의 대부분이라, 비우면 방이 잠깐 어두워져서 그대로 둬요.
    if (gi && ready) {
      const giMoved = Math.acos(clamp(giDir.dot(dir), -1, 1)) * MathUtils.RAD2DEG;
      if (fading) {
        gi.refresh(true, dimming && dayFactor < BLANK_BELOW_DAY);
      } else if (giMoved > (el > 10 ? 2 : 0.5)) {
        // 빛이 빨리 바뀌는 아침과 해 질 녘에는 0.5°마다, 해가 높을 때는 2°마다 따라가요.
        giDir.copy(dir);
        // 해가 지평선 아래 깊이 있을 때는 조금 움직여도 빛이 달라지지 않으니 다시 계산하지 않아요.
        if (giMoved > 5 || el > NIGHT_BELOW_DEG) gi.refresh(giMoved > 5);
      }
      gi.update(fading);
    }

    // 노출은 빛이 다 정해진 뒤에 재요.
    if (ready) {
      // 밤에는 조금 차분하게. 해가 낮은 아침과 해 질 녘은 한낮보다 어둡게 해서 시각이 바뀐 느낌이 나게 해요
      // (해 높이 2°에서 한낮의 0.65배, 20° 위로는 같아요).
      const lowSunKey = 0.65 + 0.35 * clamp((el - 2) / 18, 0, 1);
      exposure.key = (0.3 + 0.13 * dayFactor) * lerp(1, lowSunKey, dayFactor);
      exposure.max = lerp(EXPOSURE_MAX_NIGHT, EXPOSURE_MAX_DAY, dayFactor);
      exposure.update(dt, !fading && !(gi && gi.busy));
    }
  }

  update(0, true);
  return { object3d: group, update };
}
