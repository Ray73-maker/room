// 모든 모듈이 함께 쓰는 ctx 꾸러미를 만들어요.
//
//   ctx.params, ctx.layout, ctx.canvas, ctx.renderer, ctx.scene, ctx.camera
//   ctx.state, ctx.time, ctx.sun, ctx.materials
//   ctx.hud, ctx.collision, ctx.interact, ctx.player
//   ctx.invalidate(what), ctx.onUpdate(fn)
//
// 빌드 계약에 더한 것(조명·찍기 쪽에서 써요):
//   ctx.view                그리는 장치 둘레의 도우미(render, stats 등. src/render/renderer.js)
//   ctx.quality             지금 품질 단계의 설정값(그림자 지도 크기 등)
//   ctx.versions            { shadows, gi, env } 무효화될 때마다 1씩 느는 숫자. 지난번 값과 비교해서 써요
//   ctx.onInvalidate(fn)    invalidate가 불릴 때마다 fn(what)
//   ctx.busy(label)         오래 걸리는 준비(질감 만들기, 빛 굽기)를 시작할 때 불러요. 돌려받은 함수를 부르면 끝.
//                           화면 찍기 모드는 이런 일이 다 끝나야 찍어요.

import { Color, PerspectiveCamera, Scene, Vector3 } from 'three';
import * as layout from '../layout.js';
import { SITE, sunPosition } from '../sun.js';
import { createWeather } from './weather.js';
import { createState, initialState } from './state.js';
import { createTime } from './time.js';
import { createRenderer } from '../render/renderer.js';
import { createMaterials } from '../materials/index.js';
import { createHud } from '../ui/hud.js';
import { createCollision } from '../player/collision.js';
import { createInteract } from '../interact/interact.js';
import { createPlayer } from '../player/controls.js';
import { createTelescope } from '../ui/telescope.js';
import { createStatus } from '../ui/status.js';

/** 걸어 다닐 때의 세로 시야각(도). 좁은 방이라 조금 넓게 잡아요. */
export const DEFAULT_FOV = 68;
const NEAR = 0.04;
const FAR = 60000; // 창밖의 먼 산까지 보여요

const INVALIDATE_KINDS = ['shadows', 'gi', 'env'];

/**
 * @param {{canvas: HTMLCanvasElement, params: object}} options
 */
export function createContext({ canvas, params }) {
  const time = createTime({ start: params.time, speed: params.speed });

  const startSun = sunPosition(time.now());
  const state = createState(initialState(layout, params, startSun.elevation));

  const view = createRenderer(canvas, params);

  const scene = new Scene();
  scene.name = '방';

  const camera = new PerspectiveCamera(DEFAULT_FOV, 4 / 3, NEAR, FAR);
  camera.rotation.order = 'YXZ';
  camera.name = '눈';
  scene.add(camera);

  const updaters = new Set();
  const invalidateListeners = new Set();
  const versions = { shadows: 0, gi: 0, env: 0 };
  const busyLabels = new Map();
  let busySeq = 0;

  const ctx = {
    params,
    layout,
    canvas,
    renderer: view.renderer,
    view,
    quality: view.quality,
    scene,
    camera,
    state,
    time,
    // 해의 지금 상태. 매 프레임 src/lighting/basic.js의 update가 채워요.
    sun: {
      azimuth: startSun.azimuth,
      elevation: startSun.elevation,
      dir: new Vector3(0, 1, 0),
      illuminance: 0,
      color: new Color(1, 1, 1),
      isUp: startSun.elevation > 0,
    },
    materials: createMaterials(),
    // 실제 날씨(구름 양, 바람). 매 프레임 main.js가 update를 불러요.
    weather: createWeather({ params, time, site: SITE }),
    hud: null,
    collision: null,
    interact: null,
    player: null,
    telescope: null,

    versions,

    /** 빛에 영향을 주는 것이 바뀌었을 때 불러요. what: 'shadows' | 'gi' | 'env' | 'all' */
    invalidate(what = 'all') {
      const kinds = what === 'all' ? INVALIDATE_KINDS : [what];
      for (const kind of kinds) {
        if (kind in versions) versions[kind]++;
      }
      for (const fn of [...invalidateListeners]) fn(what);
    },

    onInvalidate(fn) {
      invalidateListeners.add(fn);
      return () => invalidateListeners.delete(fn);
    },

    /** 매 프레임 fn(dt, ctx)를 불러요. 돌려받은 함수를 부르면 그만 불러요. */
    onUpdate(fn) {
      updaters.add(fn);
      return () => updaters.delete(fn);
    },

    /** main.js가 매 프레임 불러요. */
    runUpdaters(dt) {
      for (const fn of [...updaters]) fn(dt, ctx);
    },

    busy(label = '준비') {
      const id = ++busySeq;
      busyLabels.set(id, label);
      return () => busyLabels.delete(id);
    },

    get busyCount() {
      return busyLabels.size;
    },

    get busyList() {
      return [...busyLabels.values()];
    },
  };

  view.onContextRestored(() => ctx.invalidate('all'));

  // 다른 모듈보다 먼저 있어야 하는 것부터 차례로 만들어요.
  ctx.hud = createHud(ctx);
  ctx.collision = createCollision(layout);
  ctx.interact = createInteract(ctx);
  ctx.player = createPlayer(ctx);
  ctx.telescope = createTelescope(ctx); // 오른쪽 위 「망원경」 칸. 화면 찍기에서는 null(배율 1)
  ctx.life = createStatus(ctx); // 생활 수치(체력·졸림·배고픔)와 오른쪽 위 「상태」 칸

  return ctx;
}
