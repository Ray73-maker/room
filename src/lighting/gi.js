// 방 안에 되비치는 빛(반사광)이에요. three의 LightProbeGridWebGL로 방마다 빛 측정점 격자를 두고,
// 그 자리에서 방을 둘러본 모습을 모아 벽·바닥·가구가 받는 은은한 빛을 계산해요.
//
// 깜빡임 없이 바꾸려고 방마다 격자를 두 개 둬요. 보이는 격자(앞)는 그대로 두고 쉬는 격자(뒤)에
// 새로 계산한 다음 순서를 바꿔요. 새 계산은 앞 격자의 빛을 한 번 더 되비친 것이라, 몇 번 돌면 여러 번
// 되비친 빛에 가까워져요. 계산은 여러 프레임에 나눠서 해요.
//
// 등을 끄면 방이 바로 어두워져야 해요. 앞 격자의 빛을 이어받기만 하면 꺼진 등의 빛이 조금씩만 줄어서
// 한참 남아요. 그래서 빛이 크게 바뀌면(등을 켜고 끔, 시각이 크게 바뀜) '처음부터 다시' 계산해요:
// 먼저 모든 격자를 비운 채로 직접 닿는 빛만 담고, 그 뒤에 되비침을 한 번씩 더해요.
// 밤에 등을 끌 때는 다시 계산이 끝나기를 기다리지 않고 보이는 격자를 바로 비워요. 느린 기기에서도
// 끄는 순간 방이 어두워지고, 남은 빛(다른 등, 밤하늘)은 계산이 끝나는 대로 돌아와요.
import { Color, Data3DTexture, HalfFloatType, RGBAFormat } from 'three';
import { LightProbeGridWebGL } from 'three/addons/lighting/LightProbeGridWebGL.js';

const NIGHT_FLOOR_TINT = new Color(0.82, 0.9, 1); // 밤에 반사광을 계산할 때 바닥 색에 곱하는 값
const SPACING = 0.47; // 측정점 사이 간격(미터)
const CUBE = 16; // 측정점 하나가 둘러보는 그림의 한 변(화소)
const FIRST_BOUNCES = 1; // 처음 열 때 한꺼번에 계산하는 되비침 횟수(나머지는 그 뒤에 나눠서 더해요. 여는 시간을 줄이려고 적게 잡아요)
const CAPTURE_BOUNCES = 6; // 화면 찍기에서는 한꺼번에 끝까지 계산해서 늘 같은 화면이 나오게 해요
// 등을 켜고 끈 뒤(처음부터 다시 계산할 때) 되비침을 몇 번 돌릴지. 흰 방은 빛이 여러 번 되비쳐서,
// 세 번이면 등 하나만 켠 어두운 방이 다 계산한 것보다 4분의 1쯤 어두워요. 다섯 번이면 거의 같아요.
const SETTLE_ROUNDS = 5;
const TRACK_ROUNDS = 2; // 해가 조금 움직였을 때 이어서 돌리는 횟수
// 문처럼 방의 모양이 바뀌면 더 여러 번 돌려요. 처음부터 다시 하지 않고 이어서 계산하면 전의 빛이
// 한 번 돌 때마다 반쯤씩만 줄어서, 닫은 문 너머의 빛이 오래 남아요.
const SHAPE_ROUNDS = 6;
const FRAME_BUDGET_MS = 5;
const URGENT_BUDGET_MS = 10; // 등을 켜고 끈 직후(직접 닿는 빛과 첫 되비침)에는 조금 더 써서 빨리 따라가요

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
  // 밤에는 나무 바닥에서 되비친 빛이 벽과 천장을 누렇게 물들여서, 계산하는 동안만 바닥 색에서 붉은 기를 덜어요.
  // 바닥의 보이는 색과 낮의 빛은 그대로예요.
  const floor = ctx.materials.get('floor');
  const floorColor = floor.color.clone();
  const withHidden = (fn) => {
    // 거울처럼 그릴 때마다 장면을 한 번 더 그리는 것은 계산하는 동안 숨겨요.
    hidden.length = 0;
    scene.traverse((o) => {
      if (o.userData.skipGI && o.visible) { o.visible = false; hidden.push(o); }
    });
    if (!ctx.sun.isUp) floor.color.copy(floorColor).multiply(NIGHT_FLOOR_TINT);
    try { fn(); } finally {
      for (const o of hidden) o.visible = true;
      floor.color.copy(floorColor);
    }
  };

  // 직접 닿는 빛만 담을 때, 그리고 보이는 격자를 잠깐 비울 때 쓰는 빈 질감이에요.
  // 격자를 장면에서 빼면 재질을 다시 만들어야 해서, 빼지 않고 질감만 바꿔요.
  const empty = new Data3DTexture(new Uint16Array(4), 1, 1, 1);
  empty.format = RGBAFormat;
  empty.type = HalfFloatType;
  empty.needsUpdate = true;
  const real = (grid) => grid._renderTarget.texture; // 격자가 계산해 둔 제 질감
  const everyGrid = () => [around, ...rooms.flatMap((r) => [r.front, r.back])];
  const kept = [];
  const withDark = (fn) => {
    const grids = everyGrid();
    kept.length = 0;
    for (const g of grids) { kept.push(g.texture); g.texture = empty; }
    try { fn(); } finally { grids.forEach((g, i) => { g.texture = kept[i]; }); }
  };

  // 방 r의 앞뒤를 바꿔요. 비워 뒀던 격자는 여기서 제 질감을 되찾아요.
  const swap = (r) => {
    r.back.priority = ++order;
    const t = r.front;
    r.front = r.back;
    r.back = t;
    r.front.texture = real(r.front);
    r.back.texture = real(r.back);
  };

  // 방 r의 뒤 격자에 [start, start+count) 측정점을 계산해요. dark면 반사광 없이 직접 닿는 빛만 담아요.
  // 끝까지 가면 앞뒤를 바꿔요.
  function step(r, start, count, dark, extra) {
    const bake = () => r.back.bake(renderer, scene, { ...options, ...extra, start, count, pass: 0 });
    if (dark) withDark(bake);
    else bake();
    if (start + count >= r.total) swap(r);
  }

  // 나눠서 할 일의 목록이에요. 맨 앞이 지금 하는 일이고, r이 없는 것은 틈새 격자예요.
  //   { r, dark, urgent }: dark는 직접 닿는 빛만 담기, urgent는 한 프레임에 조금 더 쓰기
  let jobs = [];
  let cursor = 0; // 지금 하는 일에서 다음에 계산할 측정점
  let perFrame = 6;
  let started = false;
  let lastVersion = ctx.versions.gi;

  // 서 있는 방부터 차례로. after가 있으면 그 방 다음부터예요.
  function roomOrder(after) {
    let i;
    if (after) i = (rooms.indexOf(after) + 1) % rooms.length;
    else {
      const p = ctx.camera.position;
      i = rooms.findIndex(({ room }) => p.x >= room.x0 && p.x <= room.x1 && p.z >= room.z0 && p.z <= room.z1);
    }
    return i > 0 ? [...rooms.slice(i), ...rooms.slice(0, i)] : rooms;
  }
  const bounceRounds = (list, urgentFirst, rounds = SETTLE_ROUNDS) => {
    const out = [];
    for (let i = 0; i < rounds; i++) for (const r of list) out.push({ r, dark: false, urgent: urgentFirst && i === 0 });
    out.push({ dark: false, urgent: false }); // 방이 다 돈 뒤에 틈새 격자를 한 번
    return out;
  };

  // 처음부터 다시: 직접 닿는 빛만 먼저 담고, 되비침을 더해요. blank면 보이는 격자를 지금 바로 비워요.
  function restart(blank) {
    if (blank) {
      for (const r of rooms) r.front.texture = empty;
      around.texture = empty;
    }
    const list = roomOrder();
    jobs = list.map((r) => ({ r, dark: true, urgent: true }));
    // 틈새 격자를 비워 뒀으면, 방 다음에 직접 닿는 빛만으로 먼저 채워서 되돌려요.
    if (around.texture === empty) jobs.push({ dark: true, urgent: true });
    jobs.push(...bounceRounds(list, true));
    cursor = 0;
  }

  // 이어서 다시: 하던 일과 직접 닿는 빛 담기는 그대로 두고, 되비침을 rounds번 더 돌게 해요.
  function extend(rounds = SETTLE_ROUNDS) {
    const current = jobs.slice(0, 1);
    const darks = jobs.slice(1).filter((j) => j.dark);
    const last = [...current, ...darks].filter((j) => j.r).pop();
    const left = jobs.filter((j) => j.r && !j.dark).length / rooms.length; // 이미 남아 있던 횟수보다 줄이지는 않아요
    jobs = [...current, ...darks, ...bounceRounds(roomOrder(last && last.r), false, Math.max(rounds, Math.ceil(left)))];
  }

  // 한 번에 끝까지 계산해요(준비 화면 뒤에서, 그리고 화면 찍기에서).
  function bakeNow(bounces) {
    for (const g of everyGrid()) g.texture = real(g); // 비워 둔 것이 있으면 되돌려요
    jobs = [];
    cursor = 0;
    renderer.shadowMap.needsUpdate = true;
    withHidden(() => {
      // 직접 닿는 빛만 먼저 담고,
      rooms.forEach((r, i) => step(r, 0, r.total, true, { updateShadows: i === 0 }));
      // 방끼리 문으로 빛을 주고받으니 모든 방을 번갈아 돌리며 되비침을 더해요.
      for (let i = 0; i < bounces; i++) for (const r of rooms) step(r, 0, r.total, false);
      around.bake(renderer, scene, { ...options, bounces: 0 });
    });
  }

  // 나눠서 하는 계산의 한 걸음이에요.
  function tick() {
    const job = jobs[0];
    if (!job) return;
    const total = job.r ? job.r.total : aroundTotal;
    const count = Math.min(perFrame, total - cursor);
    const t0 = performance.now();
    withHidden(() => {
      if (job.r) {
        step(job.r, cursor, count, job.dark);
      } else {
        const bake = () => around.bake(renderer, scene, { ...options, start: cursor, count, pass: 0 });
        if (job.dark) withDark(bake);
        else bake();
      }
    });
    const ms = performance.now() - t0;
    // 한 프레임에 쓰는 시간이 정해 둔 만큼을 넘지 않게 개수를 맞춰요.
    const budget = job.urgent ? URGENT_BUDGET_MS : FRAME_BUDGET_MS;
    if (ms > budget * 1.3 && perFrame > 1) perFrame--;
    else if (ms < budget * 0.6 && perFrame < 48) perFrame++;
    cursor += count;
    if (cursor >= total) {
      cursor = 0;
      if (!job.r) around.texture = real(around);
      jobs.shift();
    }
  }

  return {
    half: !floatOK,
    get busy() { return jobs.length > 0; },
    /** 나눠서 할 일이 몇 개 남았는지(진단 화면용). */
    get pending() { return jobs.length; },
    probes: rooms.reduce((s, r) => s + r.total, 0) + aroundTotal,

    /**
     * 빛이 바뀌었으니 다시 계산하라고 알려요.
     * reset이 참이면(등을 켜고 끔, 시각이 크게 바뀜) 남아 있던 빛을 버리고 처음부터 다시 계산해요.
     * blank까지 참이면(밤에 등을 끔) 다시 계산이 끝날 때까지 기다리지 않고 지금 바로 반사광을 비워요.
     */
    refresh(reset = false, blank = false) {
      if (reset) restart(blank);
      else extend(TRACK_ROUNDS);
    },
    /** 지금 바로 처음부터 끝까지 다시 계산해요(조정과 시험용. 한꺼번에 하므로 화면이 잠깐 멈춰요). */
    rebake(bounces = CAPTURE_BOUNCES) { bakeNow(bounces); },
    /** 나눠서 하던 남은 계산을 지금 한꺼번에 끝내요(시험용). 평소와 같은 순서로 계산해요. */
    finish() { for (let guard = 0; guard < 100000 && jobs.length > 0; guard++) tick(); },

    /** 매 프레임 불러요. hold가 참이면(등이 켜지고 꺼지는 중) 이번에는 계산을 쉬어요. */
    update(hold = false) {
      if (!started) {
        // 벽과 가구가 모두 놓인 뒤에 불려야 해요(src/lighting/basic.js가 첫 프레임을 건너뛰어요).
        started = true;
        const done = ctx.busy('반사광 계산');
        bakeNow(ctx.params.capture ? CAPTURE_BOUNCES : FIRST_BOUNCES);
        if (!ctx.params.capture) extend(); // 남은 되비침은 나눠서 더해요
        done();
        lastVersion = ctx.versions.gi;
        return;
      }
      if (ctx.versions.gi !== lastVersion) {
        // 문이나 옷장 문, 블라인드가 움직였어요. 등을 켜고 끄는 것은 basic.js가 따로 알아채요.
        lastVersion = ctx.versions.gi;
        extend(SHAPE_ROUNDS);
      }
      if (ctx.params.capture) {
        // 화면 찍기에서는 나눠서 하지 않고 바로 끝까지 계산해요.
        if (jobs.length > 0) bakeNow(CAPTURE_BOUNCES);
        return;
      }
      if (!hold) tick();
    },
  };
}
