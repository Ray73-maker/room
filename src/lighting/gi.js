// 방 안에 되비치는 빛(반사광)이에요. three의 LightProbeGridWebGL로 방마다 빛 측정점 격자를 두고,
// 그 자리에서 방을 둘러본 모습을 모아 벽·바닥·가구가 받는 은은한 빛을 계산해요.
//
// 깜빡임 없이 바꾸려고 방마다 격자를 두 개 둬요. 보이는 격자(앞)는 그대로 두고 쉬는 격자(뒤)에
// 새로 계산한 다음 순서를 바꿔요. 새 계산은 앞 격자의 빛을 한 번 더 되비친 것이라, 몇 번 돌면 여러 번
// 되비친 빛에 가까워져요. 계산은 여러 프레임에 나눠서 해요.
import { LightProbeGridWebGL } from 'three/addons/lighting/LightProbeGridWebGL.js';

const SPACING = 0.47; // 측정점 사이 간격(미터)
const CUBE = 16; // 측정점 하나가 둘러보는 그림의 한 변(화소)
const SETTLE_ROUNDS = 3; // 무언가 바뀐 뒤 몇 번 다시 돌릴지
const FRAME_BUDGET_MS = 5;

export function createGI(ctx) {
  const gl = ctx.view.gl;
  const floatOK = !!gl.getExtension('EXT_color_buffer_float') && !!gl.getExtension('OES_texture_float_linear');
  const halfOK = !!gl.getExtension('EXT_color_buffer_half_float') || !!gl.getExtension('EXT_color_buffer_float');
  if (!floatOK && !halfOK) return null;
  // 아이패드처럼 float 질감을 부드럽게 읽지 못하는 기기에서는 half float로 계산해요(tools/build.mjs가 그 자리를 바꿔 둬요).
  if (!floatOK) globalThis.__ROOM_GI_HALF = true;

  const L = ctx.layout;
  const H = L.CEILING_H;
  const renderer = ctx.renderer;
  const scene = ctx.scene;
  const options = { cubemapSize: CUBE, near: 0.04, far: 80, updateShadows: false };
  let order = 0;

  const rooms = Object.values(L.ROOMS).map((room) => {
    // 문틀 안쪽 면까지 빛을 받도록 벽 속으로 조금 넓혀요.
    const m = 0.07;
    const w = room.x1 - room.x0 + 2 * m, d = room.z1 - room.z0 + 2 * m;
    const n = (len) => Math.max(3, Math.round(len / SPACING));
    const make = () => {
      const grid = new LightProbeGridWebGL(w, H, d, n(w), n(H), n(d));
      grid.position.set((room.x0 + room.x1) / 2, H / 2, (room.z0 + room.z1) / 2);
      grid.updateBoundingBox();
      grid.name = `${room.name} 반사광`;
      grid._ensureTextures(); // 격자 수가 늘 같아야 재질을 다시 만들지 않아요
      scene.add(grid);
      return grid;
    };
    const front = make(), back = make();
    front.priority = ++order;
    back.priority = 0;
    const total = front.resolution.x * front.resolution.y * front.resolution.z;
    return { room, front, back, total };
  });

  // 방 격자에 들지 않는 곳(창틀과 문틀 안쪽, 벽 두께 속)을 위한 성긴 격자예요. 건물 전체를 조금 넉넉히 덮고,
  // 순서가 가장 낮아서 방 격자가 없는 곳에서만 쓰여요.
  const xs = L.WALLS.flatMap((w) => [w.x0, w.x1]), zs = L.WALLS.flatMap((w) => [w.z0, w.z1]);
  const bx0 = Math.min(...xs) - 0.3, bx1 = Math.max(...xs) + 0.3, bz0 = Math.min(...zs) - 0.3, bz1 = Math.max(...zs) + 0.3;
  const around = new LightProbeGridWebGL(bx1 - bx0, H + 0.4, bz1 - bz0, Math.round((bx1 - bx0) / 0.6), 4, Math.round((bz1 - bz0) / 0.6));
  around.position.set((bx0 + bx1) / 2, H / 2, (bz0 + bz1) / 2);
  around.updateBoundingBox();
  around.name = '틈새 반사광';
  around.priority = -1;
  around._ensureTextures();
  scene.add(around);
  const aroundTotal = around.resolution.x * around.resolution.y * around.resolution.z;
  let aroundCursor = -1; // 0 이상이면 다시 계산하는 중

  const hidden = [];
  const withHidden = (fn) => {
    // 거울처럼 그릴 때마다 장면을 한 번 더 그리는 것은 계산하는 동안 숨겨요.
    hidden.length = 0;
    scene.traverse((o) => {
      if (o.userData.skipGI && o.visible) { o.visible = false; hidden.push(o); }
    });
    try { fn(); } finally { for (const o of hidden) o.visible = true; }
  };

  // 처음에는 한 번에 끝까지 계산해요(준비 화면 뒤에서).
  function bakeNow() {
    renderer.shadowMap.needsUpdate = true;
    withHidden(() => {
      for (const r of rooms) r.front.bake(renderer, scene, { ...options, updateShadows: true, bounces: 0 });
      // 방끼리 문으로 빛을 주고받으니, 모든 방을 번갈아 두 번 더 돌려요.
      for (let i = 0; i < 2; i++) for (const r of rooms) step(r, 0, r.total, true);
      around.bake(renderer, scene, { ...options, bounces: 0 });
    });
  }

  // 뒤 격자에 [start, start+count) 측정점을 계산해요. 끝까지 가면 앞뒤를 바꿔요.
  function step(r, start, count, finishAll = false) {
    r.back.bake(renderer, scene, { ...options, start, count, pass: 0 });
    if (start + count >= r.total || finishAll) {
      r.back.priority = ++order;
      const t = r.front;
      r.front = r.back;
      r.back = t;
    }
  }

  let started = false;
  let rounds = 0; // 남은 다시 돌리기 횟수
  let roomIndex = 0;
  let cursor = 0;
  let perFrame = 6;
  let lastVersion = ctx.versions.gi;

  return {
    half: !floatOK,
    get busy() { return rounds > 0; },
    probes: rooms.reduce((s, r) => s + r.total, 0) + aroundTotal,

    /** 빛이 바뀌었으니 다시 계산하라고 알려요. */
    refresh() { rounds = SETTLE_ROUNDS; },

    update() {
      if (!started) {
        started = true;
        const done = ctx.busy('반사광 계산');
        bakeNow();
        done();
        lastVersion = ctx.versions.gi;
        return;
      }
      if (ctx.versions.gi !== lastVersion) {
        lastVersion = ctx.versions.gi;
        rounds = SETTLE_ROUNDS;
      }
      if (rounds <= 0 && aroundCursor < 0) return;
      if (aroundCursor >= 0) {
        // 방 격자가 다 돈 뒤에 틈새 격자를 한 번 돌려요.
        const n = Math.min(perFrame, aroundTotal - aroundCursor);
        withHidden(() => around.bake(renderer, scene, { ...options, start: aroundCursor, count: n, pass: 0 }));
        aroundCursor += n;
        if (aroundCursor >= aroundTotal) aroundCursor = -1;
        return;
      }
      const r = rooms[roomIndex];
      const count = Math.min(perFrame, r.total - cursor);
      const t0 = performance.now();
      withHidden(() => step(r, cursor, count));
      const ms = performance.now() - t0;
      // 한 프레임에 쓰는 시간이 정해 둔 만큼을 넘지 않게 개수를 맞춰요.
      if (ms > FRAME_BUDGET_MS * 1.3 && perFrame > 2) perFrame--;
      else if (ms < FRAME_BUDGET_MS * 0.6 && perFrame < 48) perFrame++;
      cursor += count;
      if (cursor >= r.total) {
        cursor = 0;
        roomIndex = (roomIndex + 1) % rooms.length;
        if (roomIndex === 0 && --rounds === 0) aroundCursor = 0;
      }
    },
  };
}
