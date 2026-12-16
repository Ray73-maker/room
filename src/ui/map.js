// 지도(2026-12-15, 사용자 요청 「위에 지도를 띄워 주세요」, 고른 방식: 버튼을 눌러야 나오는 큰 지도).
// 오른쪽 위 「지도」 버튼을 누르면 화면 가운데에 큰 지도가 떠요. 버튼을 다시 누르거나, 지도 바깥이나 「닫기」를 누르면 닫혀요.
// 지도 그림은 내려받지 않아요. 창밖 땅과 같은 지형 모형(src/outside/terrain.js)에서 점을 뽑아 물, 땅 높이, 모래톱, 바위를 칠하고,
// 그 위에 건물, 잔교와 배, 여의도 흙길과 선착장, 산·섬·물길 이름, 내 자리 화살표를 선으로 그려요. 위가 북쪽이에요.
// 점 뽑기는 처음 열 때 몇 프레임에 나눠서 해요(아이패드가 멈칫하지 않게). 키보드는 M으로 열고 닫고, Esc로 닫아요.
// 두 손가락을 벌리고 오므려 확대·축소하고, 한 손가락으로 끌어 옮겨요(2026-12-15, 사용자 요청). 컴퓨터는 마우스 휠과 끌기예요.
// 움직이는 동안에는 이미 그린 바탕 그림을 늘리고 옮겨 바로 보여 주고, 손을 떼면 그 자리를 새로 그려요.
import { Vector3 } from 'three';
import { toLocal } from '../outside/terrain.js';
import { roadLines } from '../outside/roads.js';

/** 지도 크기. radius는 가운데에서 가장자리까지(m)예요. follow면 내 자리를 따라 가운데를 옮겨요. */
export const MAP_LEVELS = [
  { id: 'near', label: '건물 둘레', radius: 60, follow: true, relief: 1 },
  { id: 'river', label: '한강', radius: 1500, relief: 1.6 },
  { id: 'seoul', label: '서울', radius: 15000, relief: 2.6 },
];
const GRID = 200; // 한 변에서 뽑는 점 수
const BUDGET_MS = 12; // 지도가 열려 있을 때 한 프레임에 점 뽑기에 쓰는 시간
const WARM_MS = 3; // 닫혀 있을 때 「한강」 지도를 미리 그리는 시간(한 프레임에)
const NICE = [5, 10, 20, 50, 100, 200, 500, 1000, 2000, 5000, 10000];
const ZOOM = { min: 30, max: 20000, reach: 30000 }; // 확대·축소할 수 있는 반지름(m)과 가운데를 옮길 수 있는 거리
const REDRAW_MS = 220; // 손을 떼고 이만큼 가만있으면 새로 그려요

/** 지도 반지름에 맞는 높낮이 강조: 크기 단계 사이는 반지름의 로그로 이어요. */
export function reliefFor(radius) {
  const L = MAP_LEVELS;
  if (radius <= L[0].radius) return L[0].relief;
  for (let k = 1; k < L.length; k++) {
    if (radius <= L[k].radius) {
      const t = Math.log(radius / L[k - 1].radius) / Math.log(L[k].radius / L[k - 1].radius);
      return L[k - 1].relief + (L[k].relief - L[k - 1].relief) * t;
    }
  }
  return L[L.length - 1].relief;
}

/** 확대·축소: 지도 위 (fx, fy)(0~1) 자리의 땅이 손가락 밑에 그대로 남게 반지름을 factor배로 바꿔요. */
export function zoomView(view, factor, fx = 0.5, fy = 0.5) {
  const radius = Math.max(ZOOM.min, Math.min(ZOOM.max, view.radius * factor));
  const wx = view.cx + (fx - 0.5) * 2 * view.radius, wz = view.cz + (fy - 0.5) * 2 * view.radius;
  return clampView({ cx: wx - (fx - 0.5) * 2 * radius, cz: wz - (fy - 0.5) * 2 * radius, radius });
}
function clampView(v) {
  const c = (a) => Math.max(-ZOOM.reach, Math.min(ZOOM.reach, a));
  return { cx: c(v.cx), cz: c(v.cz), radius: v.radius, relief: reliefFor(v.radius) };
}

const clamp01 = (v) => Math.max(0, Math.min(1, v));
const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];

/** 장면 좌표(x 동쪽, z 남쪽)를 지도 칸 좌표(0~1, 위가 북쪽)로 바꿔요. */
export function toMapUV(view, x, z) {
  return { u: (x - view.cx) / (2 * view.radius) + 0.5, v: (z - view.cz) / (2 * view.radius) + 0.5 };
}

/** 바라보는 방향(장면의 x, z 성분)을 지도 위 화살표의 각도로: 0이면 위(북쪽), 시계 방향으로 커져요. */
export function headingOnMap(dx, dz) {
  return Math.atan2(dx, -dz);
}

/** 막대 자 길이(m): 지도 폭의 약 5분의 1을 넘지 않는 깔끔한 값 */
export function scaleBarMeters(radius) {
  const want = (2 * radius) / 5;
  let best = NICE[0];
  for (const n of NICE) if (n <= want) best = n;
  return best;
}

const LAND = [
  [0, [212, 219, 176]],
  [25, [188, 206, 152]],
  [70, [152, 183, 124]],
  [160, [118, 154, 100]],
  [320, [126, 132, 99]],
  [550, [158, 149, 126]],
  [800, [188, 181, 166]],
];
function landColor(h) {
  if (h <= LAND[0][0]) return LAND[0][1];
  for (let k = 1; k < LAND.length; k++) {
    if (h <= LAND[k][0]) return mix(LAND[k - 1][1], LAND[k][1], (h - LAND[k - 1][0]) / (LAND[k][0] - LAND[k - 1][0]));
  }
  return LAND[LAND.length - 1][1];
}
const SHALLOW = [158, 203, 224], DEEP = [76, 134, 184], SAND = [229, 215, 174], ROCK = [170, 164, 152];
const SHOAL = [205, 226, 226]; // 얕아서 배가 못 가는 물(옅은 물빛)

/** 뽑아 둔 점들로 지도 바탕 그림(GRID×GRID)의 색을 칠해요. */
function paint(job, img) {
  const { h, water, depth, sand, rock, nav } = job;
  const n = GRID, cell = (2 * job.view.radius) / n, relief = job.view.relief ?? 1;
  const L = Math.hypot(0.55, 0.75, 0.55), flat = 0.75 / L;
  for (let j = 0; j < n; j++) {
    for (let i = 0; i < n; i++) {
      const k = j * n + i;
      const hx = (h[j * n + Math.min(n - 1, i + 1)] - h[j * n + Math.max(0, i - 1)]) / (2 * cell);
      const hz = (h[Math.min(n - 1, j + 1) * n + i] - h[Math.max(0, j - 1) * n + i]) / (2 * cell);
      const gx = hx * relief, gz = hz * relief;
      const dot = (0.55 * gx + 0.75 + 0.55 * gz) / Math.hypot(gx, 1, gz) / L;
      const shade = Math.max(0.5, Math.min(1.22, 0.55 + 0.45 * (dot / flat)));
      let c = landColor(h[k]);
      c = mix(c, SAND, clamp01(sand[k]));
      c = mix(c, ROCK, clamp01(rock[k] * 0.7));
      c = [c[0] * shade, c[1] * shade, c[2] * shade];
      let wc = mix(SHALLOW, DEEP, clamp01(depth[k] / 5));
      // 배로 갈 수 없는 물(얕은 물가, 좁은 천)은 옅게 칠해요(2026-12-16, 사용자: 「배로 갈수 있는 접근 가능 구역도 알려주세요」).
      if (nav && !nav[k]) wc = mix(wc, SHOAL, 0.7);
      c = mix(c, wc, clamp01(water[k]));
      img.data[k * 4] = c[0];
      img.data[k * 4 + 1] = c[1];
      img.data[k * 4 + 2] = c[2];
      img.data[k * 4 + 3] = 255;
    }
  }
}

/** 지도에 이름을 붙일 것들(장면 좌표). 한 번만 만들어요. */
export function mapFeatures(O, site, shift = { x: 0, z: 0 }) {
  const loc = (lat, lon) => {
    const p = toLocal(site, lat, lon);
    return [p.x - shift.x, p.z - shift.z];
  };
  const rivers = (O.rivers ?? []).map((r) => {
    const pts = r.points.map(([lat, lon]) => loc(lat, lon));
    const ws = r.points.map((p) => p[2]).filter(Number.isFinite);
    return { name: r.name, han: !!r.han, pts, width: ws.length ? ws.reduce((a, b) => a + b, 0) / ws.length : 40 };
  });
  const mountains = (O.mountains ?? []).map(([name, lat, lon, height]) => ({ name, at: loc(lat, lon), height }));
  // 섬 이름: 밤섬은 두 조각을 하나로, 이름 없는 모래섬은 빼요.
  const isl = new Map();
  for (const [name, lat, lon] of O.islands ?? []) {
    if (/모래섬/.test(name)) continue;
    const key = name.replace(/ (동|서)쪽$/, '');
    const a = isl.get(key) ?? { name: key, sx: 0, sz: 0, n: 0 };
    const [x, z] = loc(lat, lon);
    a.sx += x; a.sz += z; a.n++;
    isl.set(key, a);
  }
  const islands = [...isl.values()].map((a) => ({ name: a.name, at: [a.sx / a.n, a.sz / a.n] }));
  const roads = roadLines(O, site, shift);
  const landing = O.pier?.at ? loc(O.pier.at[0], O.pier.at[1]) : null;
  return { rivers, mountains, islands, roads, roadWidth: O.roads?.width ?? 4, landing };
}

const CSS = `
.room-map-btn {
  position: fixed;
  top: max(12px, env(safe-area-inset-top, 0px));
  right: max(14px, env(safe-area-inset-right, 0px));
  z-index: 8;
  pointer-events: auto;
  display: inline-flex; align-items: center; gap: 6px;
  min-height: 38px; padding: 6px 14px 6px 11px;
  border: 0; border-radius: 999px;
  background: rgba(22, 22, 24, 0.5);
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.08);
  color: rgba(255, 255, 255, 0.94);
  font: 600 14px/1.2 -apple-system, BlinkMacSystemFont, 'Apple SD Gothic Neo', 'Noto Sans KR', system-ui, sans-serif;
  cursor: pointer; touch-action: manipulation;
  -webkit-user-select: none; user-select: none; -webkit-tap-highlight-color: transparent;
}
.room-map-btn.is-on { background: rgba(255, 255, 255, 0.92); color: #1b1d22; }
.room-map-btn svg { width: 18px; height: 18px; }
.room-map {
  position: fixed; inset: 0; z-index: 30;
  pointer-events: auto;
  display: flex; align-items: center; justify-content: center;
  background: rgba(10, 12, 16, 0.38);
  touch-action: none;
  -webkit-user-select: none; user-select: none;
}
.room-map[hidden] { display: none; }
.room-map-panel {
  display: flex; flex-direction: column; gap: 8px;
  padding: 10px; border-radius: 18px;
  background: rgba(24, 26, 30, 0.86);
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.35), 0 0 0 1px rgba(255, 255, 255, 0.08);
  color: rgba(255, 255, 255, 0.94);
  font: 14px/1.4 -apple-system, BlinkMacSystemFont, 'Apple SD Gothic Neo', 'Noto Sans KR', system-ui, sans-serif;
  word-break: keep-all;
}
.room-map-head { display: flex; align-items: center; gap: 8px; }
.room-map-tabs { display: flex; gap: 6px; flex: 1; flex-wrap: wrap; }
.room-map-head button {
  appearance: none; -webkit-appearance: none; border: 0; border-radius: 999px;
  min-height: 36px; padding: 6px 14px;
  background: rgba(255, 255, 255, 0.1); color: inherit; font: inherit; cursor: pointer;
  touch-action: manipulation; -webkit-tap-highlight-color: transparent;
}
.room-map-head button.is-on { background: rgba(255, 255, 255, 0.92); color: #1b1d22; font-weight: 600; }
.room-map-frame { position: relative; border-radius: 12px; overflow: hidden; background: #9fc6dc; touch-action: none; cursor: grab; }
.room-map-frame canvas { display: block; }
.room-map-wait {
  position: absolute; inset: 0; display: flex; align-items: center; justify-content: center;
  background: rgba(24, 26, 30, 0.5); font-size: 15px;
}
.room-map-wait[hidden] { display: none; }
.room-map-foot { font-size: 12px; color: rgba(255, 255, 255, 0.7); padding: 0 4px; }
`;

const ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M3 6.5l5.5-2.5 7 2.5 5.5-2.5v13.5l-5.5 2.5-7-2.5-5.5 2.5z"/><path d="M8.5 4v13.5M15.5 6.5V20"/></svg>';

/**
 * @param {object} ctx
 * @param {{ model: { sample: Function, shift?: {x:number,z:number} }, O: object, site: {lat:number,lon:number},
 *   footprint?: number[][], stairwell?: {x0:number,x1:number,z0:number,z1:number},
 *   places?: { name: string, footprint: number[][], center: number[] }[] }} opts
 */
export function createMap(ctx, { model, O, site, footprint = null, stairwell = null, places = [], lanes = [], lamps = [] }) {
  if (typeof document === 'undefined' || ctx.params?.capture === true || ctx.params?.hud === false) return null;
  const doc = document;
  const feats = mapFeatures(O, site, model.shift);
  const F = O.ferry;
  const walkRadius = O.walkRadius ?? 0; // 걸어서 갈 수 있는 범위(m, 건물에서)
  // 흙길(OUTSIDE.lanes): 가운데 선을 4 m쯤마다 솎아서 그려요(지도에서는 그만큼이면 충분해요).
  const laneLines = lanes.map((l) => {
    const pts = [];
    let last = -Infinity;
    l.pts.forEach((p, i) => {
      if (p.s - last >= 4 || i === l.pts.length - 1) { pts.push([p.x, p.z]); last = p.s; }
    });
    return { width: l.width, pts };
  });

  if (!doc.getElementById('room-map-style')) {
    const st = doc.createElement('style');
    st.id = 'room-map-style';
    st.textContent = CSS;
    doc.head.appendChild(st);
  }
  const mount = doc.getElementById('ui') ?? doc.body;
  const press = (node, fn) =>
    node.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      e.stopPropagation();
      fn(e);
    });

  const btn = doc.createElement('button');
  btn.type = 'button';
  btn.className = 'room-map-btn';
  btn.innerHTML = `${ICON}<span>지도</span>`;
  btn.setAttribute('aria-label', '지도 열기');
  mount.appendChild(btn);

  const overlay = doc.createElement('div');
  overlay.className = 'room-map';
  overlay.hidden = true;
  overlay.innerHTML = `
    <div class="room-map-panel" role="dialog" aria-label="지도">
      <div class="room-map-head"><div class="room-map-tabs"></div><button type="button" class="room-map-close">닫기</button></div>
      <div class="room-map-frame"><canvas></canvas><div class="room-map-wait">지도를 그리는 중이에요…</div></div>
      <div class="room-map-foot">위가 북쪽이에요 · 빨간 화살표가 나예요 · 주황 점선 안(건물에서 ${walkRadius} m, 나루와 배를 대고 내린 자리에서 ${O.ports?.walk ?? 80} m)의 뭍이 걸어서 갈 수 있는 곳이에요 · 배는 짙은 물빛이면 어디든 가요(옅은 물빛은 얕아서 못 가요) · 두 손가락으로 확대·축소하고 끌어서 옮겨요 · 물길 자료 © OpenStreetMap 기여자</div>
    </div>`;
  mount.appendChild(overlay);
  const panel = overlay.querySelector('.room-map-panel');
  const tabs = overlay.querySelector('.room-map-tabs');
  const canvas = overlay.querySelector('canvas');
  const wait = overlay.querySelector('.room-map-wait');
  const g = canvas.getContext('2d');

  const tabBtns = MAP_LEVELS.map((lv) => {
    const b = doc.createElement('button');
    b.type = 'button';
    b.textContent = lv.label;
    press(b, () => setLevel(lv.id));
    tabs.appendChild(b);
    return b;
  });
  press(overlay.querySelector('.room-map-close'), () => close());
  press(btn, () => toggle());
  overlay.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!panel.contains(e.target)) close();
  });
  overlay.addEventListener('touchmove', (e) => e.preventDefault(), { passive: false });
  overlay.addEventListener('gesturestart', (e) => e.preventDefault()); // 사파리가 화면 전체를 확대하지 않게

  // ── 지도 바탕 그림: 크기마다 하나씩 두고, 다 그린 것(shown)과 그리는 중인 것(job)을 따로 둬요.
  const cache = new Map(); // id → { shown: { view, img: canvas } | null, job: object | null }
  let level = 'river';
  let isOpen = false;
  let raf = 0;
  let size = 0, dpr = 1;
  let lastKey = '';
  // 손으로 옮기거나 확대·축소한 지도(free). null이면 고른 크기 단계(level) 그대로예요.
  let free = null;
  const freeEntry = { shown: null, job: null };
  let backdrop = null; // 마지막으로 보인 바탕 그림(새로 그리는 동안 늘려서 보여 줘요)
  let redrawAt = 0;
  const touches = new Map(); // 지도에 닿아 있는 손가락(또는 마우스): id → 지도 위 자리(0~1)
  let gesture = null;

  const levelOf = (id) => MAP_LEVELS.find((l) => l.id === id) ?? MAP_LEVELS[1];
  const dir = new Vector3();
  const me = () => {
    const p = ctx.camera.position;
    ctx.camera.getWorldDirection(dir);
    return { x: p.x, z: p.z, angle: headingOnMap(dir.x, dir.z) };
  };

  function startJob(entry, lv, cx, cz) {
    const n = GRID * GRID;
    entry.job = {
      view: { cx, cz, radius: lv.radius, relief: lv.relief ?? reliefFor(lv.radius) },
      row: 0,
      h: new Float32Array(n), water: new Float32Array(n), depth: new Float32Array(n),
      sand: new Float32Array(n), rock: new Float32Array(n),
      nav: ctx.boat?.navigable ? new Uint8Array(n) : null, // 배가 뜰 수 있는 물인지
    };
  }
  function entryFor(lv) {
    let e = cache.get(lv.id);
    if (!e) {
      e = { shown: null, job: null };
      cache.set(lv.id, e);
    }
    const p = me();
    const snap = (v) => Math.round(v / 10) * 10;
    if (lv.follow) {
      const ref = e.job?.view ?? e.shown?.view;
      if (!ref || Math.hypot(p.x - ref.cx, p.z - ref.cz) > lv.radius * 0.4) startJob(e, lv, snap(p.x), snap(p.z));
    } else if (!e.shown && !e.job) startJob(e, lv, 0, 0);
    return e;
  }
  function work(e, budget = BUDGET_MS) {
    const job = e.job;
    if (!job) return false;
    const t0 = performance.now();
    const { cx, cz, radius } = job.view;
    const cell = (2 * radius) / GRID;
    while (job.row < GRID && performance.now() - t0 < budget) {
      const j = job.row++;
      const z = cz - radius + (j + 0.5) * cell;
      for (let i = 0; i < GRID; i++) {
        const x = cx - radius + (i + 0.5) * cell;
        const s = model.sample(x, z);
        const k = j * GRID + i;
        if (job.nav && s.water > 0.5) job.nav[k] = ctx.boat.navigable(x, z) ? 1 : 0;
        job.h[k] = s.h;
        job.water[k] = s.water;
        job.depth[k] = s.depth;
        job.sand[k] = Math.max((s.sand ?? 0) * 0.6, (s.beach ?? 0) * 0.85);
        job.rock[k] = s.rock ?? 0;
      }
    }
    if (job.row < GRID) return true;
    const c = doc.createElement('canvas');
    c.width = c.height = GRID;
    const cg = c.getContext('2d');
    const img = cg.createImageData(GRID, GRID);
    paint(job, img);
    cg.putImageData(img, 0, 0);
    e.shown = { view: job.view, img: c };
    e.job = null;
    return true;
  }

  function layout() {
    const vw = window.innerWidth, vh = window.innerHeight;
    const s = Math.floor(Math.max(200, Math.min(720, vw - 44, vh - 150)));
    dpr = Math.min(2, window.devicePixelRatio || 1);
    if (s === size && canvas.width === Math.round(s * dpr)) return;
    size = s;
    canvas.style.width = canvas.style.height = `${s}px`;
    panel.style.width = `${s}px`; // 아래 글이 길어도 창이 지도보다 넓어지지 않게(넓어지면 바깥을 눌러도 안 닫혀요)
    canvas.width = canvas.height = Math.round(s * dpr);
    lastKey = '';
  }

  // ── 그리기
  /** view: 화면에 보일 자리, shown: 바탕 그림(다른 자리·크기로 그린 것이면 늘리고 옮겨 겹쳐요) */
  function draw(view, shown) {
    const S = canvas.width;
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.fillStyle = '#9fc6dc';
    g.fillRect(0, 0, S, S);
    if (!view) return;
    const pxm = S / (2 * view.radius); // 1 m가 몇 픽셀인지
    const X = (x) => ((x - view.cx) / (2 * view.radius) + 0.5) * S;
    const Y = (z) => ((z - view.cz) / (2 * view.radius) + 0.5) * S;
    const u = dpr; // 글자·선 굵기 기준(CSS 1px)
    g.imageSmoothingEnabled = true;
    g.imageSmoothingQuality = 'high';
    let cellPx = S / GRID;
    if (shown) {
      // 바탕 그림 가운데 화면에 들어오는 부분만 잘라 그려요(크게 확대해도 큰 그림을 만들지 않게).
      const sv = shown.view, k = shown.img.width / (2 * sv.radius);
      const x0 = Math.max(view.cx - view.radius, sv.cx - sv.radius), x1 = Math.min(view.cx + view.radius, sv.cx + sv.radius);
      const z0 = Math.max(view.cz - view.radius, sv.cz - sv.radius), z1 = Math.min(view.cz + view.radius, sv.cz + sv.radius);
      if (x1 > x0 && z1 > z0) {
        g.drawImage(shown.img, (x0 - sv.cx + sv.radius) * k, (z0 - sv.cz + sv.radius) * k, (x1 - x0) * k, (z1 - z0) * k, X(x0), Y(z0), (x1 - x0) * pxm, (z1 - z0) * pxm);
      }
      cellPx = (2 * sv.radius * pxm) / GRID;
    }

    const line = (pts, closed = false) => {
      g.beginPath();
      pts.forEach(([x, z], k) => (k ? g.lineTo(X(x), Y(z)) : g.moveTo(X(x), Y(z))));
      if (closed) g.closePath();
    };
    g.lineJoin = g.lineCap = 'round';
    // 작은 물길(천, 샛강): 바탕 그림의 점 간격으로는 안 보일 만큼 가늘 때만 선으로 그어요(넓으면 바탕 그림 그대로).
    g.strokeStyle = 'rgb(152,199,222)';
    for (const r of feats.rivers) {
      if (r.han || r.width * pxm > 2.5 * cellPx) continue;
      g.lineWidth = Math.max(1.3 * u, r.width * pxm);
      line(r.pts);
      g.stroke();
    }
    // 여의도 흙길
    const rw = Math.max(1.4 * u, feats.roadWidth * pxm);
    for (const pass of [['rgba(110,86,58,0.8)', rw + 1.2 * u], ['rgb(214,186,140)', rw]]) {
      g.strokeStyle = pass[0];
      g.lineWidth = pass[1];
      for (const r of feats.roads) {
        line(r.pts);
        g.stroke();
      }
    }
    // 흙길(집 앞 강변길 등)과 가로등. 길은 폭대로, 등은 가까이 확대했을 때만 작은 점으로 그려요.
    for (const pass of [['rgba(110,86,58,0.8)', 1.2 * u], ['rgb(214,186,140)', 0]]) {
      g.strokeStyle = pass[0];
      for (const l of laneLines) {
        g.lineWidth = Math.max(1.4 * u, l.width * pxm) + pass[1];
        line(l.pts);
        g.stroke();
      }
    }
    if (pxm * 9 > 7 * u) {
      const r = Math.max(1.6 * u, 0.35 * pxm);
      for (const s of lamps) {
        g.beginPath();
        g.arc(X(s.x), Y(s.z), r, 0, Math.PI * 2);
        g.fillStyle = 'rgb(255,214,120)';
        g.fill();
        g.lineWidth = 0.8 * u;
        g.strokeStyle = 'rgba(90,70,40,0.9)';
        g.stroke();
      }
    }
    // 나루(항구)의 잔교: 뿌리에서 끝까지 나무 빛 선으로, 작게 보이면 네모 점으로 그려요(거주지 앞, 이니티움, 노들섬, 북쪽 기슭, 여의도).
    const ports = ctx.boat?.ports?.() ?? [];
    const fleet = ctx.boat?.boats?.() ?? [];
    for (const p of ports) {
      if (p.length * pxm > 6 * u) {
        g.strokeStyle = 'rgb(160,118,78)';
        g.lineCap = 'butt';
        g.lineWidth = Math.max(1.5 * u, p.width * pxm);
        g.beginPath();
        g.moveTo(X(p.x), Y(p.z));
        g.lineTo(X(p.end[0]), Y(p.end[1]));
        g.stroke();
        g.lineCap = 'round';
      } else if (p.id !== 'home') {
        const s = 5 * u;
        g.fillStyle = 'rgb(150,108,70)';
        g.strokeStyle = '#fff';
        g.lineWidth = 1.2 * u;
        g.fillRect(X(p.end[0]) - s / 2, Y(p.end[1]) - s / 2, s, s);
        g.strokeRect(X(p.end[0]) - s / 2, Y(p.end[1]) - s / 2, s, s);
      }
    }
    // 걸어서 갈 수 있는 범위(2026-12-16, 사용자 요청 「지도에 접근 가능 거리 표시」): 건물에서 walkRadius(m)까지,
    // 그리고 나루와 배를 대고 내린 자리에서 walk(m)까지의 뭍이에요. 점선 테두리를 그리고, 테두리 밖은 살짝 어둡게 덮어요.
    // 지도가 너무 넓어 테두리가 점처럼 작아지면 그리지 않아요.
    const farWalk = ctx.boat?.walk ?? 0;
    const zones = [
      ...(walkRadius > 0 ? [{ x: 0, z: 0, r: walkRadius }] : []),
      ...(farWalk > 0 ? ports.filter((p) => p.id !== 'home').map((p) => ({ x: p.x, z: p.z, r: farWalk })) : []),
      ...(farWalk > 0 ? fleet.filter((b) => b.anchor && !b.moored).map((b) => ({ x: b.anchor.x, z: b.anchor.z, r: farWalk })) : []),
    ].filter((q) => q.r * pxm > 5 * u && Math.abs(q.x - view.cx) < view.radius + q.r && Math.abs(q.z - view.cz) < view.radius + q.r);
    const walkPx = walkRadius * pxm;
    if (zones.length) {
      g.save();
      // 테두리 밖만 어둡게: 동그라미마다 그 바깥으로 자르기를 거듭해요(겹친 동그라미도 바르게 비워져요).
      for (const q of zones) {
        g.beginPath();
        g.rect(0, 0, S, S);
        g.arc(X(q.x), Y(q.z), q.r * pxm, 0, Math.PI * 2, true);
        g.clip('evenodd');
      }
      g.fillStyle = 'rgba(20, 24, 30, 0.13)';
      g.fillRect(0, 0, S, S);
      g.restore();
      g.save();
      g.setLineDash([7 * u, 5 * u]);
      for (const q of zones) {
        g.beginPath();
        g.arc(X(q.x), Y(q.z), q.r * pxm, 0, Math.PI * 2);
        g.lineWidth = 3.4 * u;
        g.strokeStyle = 'rgba(255, 255, 255, 0.85)';
        g.stroke();
        g.lineWidth = 1.8 * u;
        g.strokeStyle = '#c8501e';
        g.stroke();
      }
      g.restore();
    }
    // 건물(거주지): 작으면 점으로
    const bw = footprint ? (Math.max(...footprint.map((p) => p[0])) - Math.min(...footprint.map((p) => p[0]))) * pxm : 0;
    if (footprint && bw > 8 * u) {
      g.fillStyle = 'rgb(120,122,128)';
      g.strokeStyle = '#fff';
      g.lineWidth = 1.5 * u;
      line(footprint, true);
      g.fill();
      g.stroke();
      if (stairwell) {
        const sx = X(stairwell.x0), sz = Y(stairwell.z0);
        const sw = (stairwell.x1 - stairwell.x0) * pxm, sh = (stairwell.z1 - stairwell.z0) * pxm;
        g.fillRect(sx, sz, sw, sh);
        g.strokeRect(sx, sz, sw, sh);
      }
    } else {
      g.fillStyle = 'rgb(90,92,98)';
      g.strokeStyle = '#fff';
      g.lineWidth = 2 * u;
      g.beginPath();
      g.arc(X(0.5), Y(2), 5 * u, 0, Math.PI * 2);
      g.fill();
      g.stroke();
    }
    // 대형마트 같은 곳: 크면 지붕 모양, 작으면 네모 점(2026-12-15)
    for (const pl of places) {
      if (pl.kind === 'flag') {
        // 태극기: 작은 깃대와 깃발(흰 바탕에 태극)
        const fx = X(pl.center[0]), fy = Y(pl.center[1]);
        g.strokeStyle = '#333';
        g.lineWidth = 1.6 * u;
        g.beginPath();
        g.moveTo(fx, fy);
        g.lineTo(fx, fy - 20 * u);
        g.stroke();
        g.fillStyle = '#fff';
        g.fillRect(fx, fy - 20 * u, 13.5 * u, 9 * u);
        g.lineWidth = 0.8 * u;
        g.strokeRect(fx, fy - 20 * u, 13.5 * u, 9 * u);
        const tx = fx + 6.75 * u, ty = fy - 15.5 * u, tr = 2.3 * u;
        g.fillStyle = '#cd2e3a';
        g.beginPath();
        g.arc(tx, ty, tr, Math.PI, 2 * Math.PI);
        g.fill();
        g.fillStyle = '#0047a0';
        g.beginPath();
        g.arc(tx, ty, tr, 0, Math.PI);
        g.fill();
        continue;
      }
      if (pl.kind === 'lighthouse') {
        // 등대: 크게 볼 때는 돌섬의 모양, 그 위에 세 단 탑과 꼭대기 불빛 그림
        const ex = pl.footprint.map((p) => p[0]);
        if ((Math.max(...ex) - Math.min(...ex)) * pxm > 9 * u) {
          g.fillStyle = 'rgb(198,190,172)';
          g.strokeStyle = 'rgba(90,84,70,0.85)';
          g.lineWidth = 1 * u;
          line(pl.footprint, true);
          g.fill();
          g.stroke();
        }
        const lx = X(pl.center[0]), ly = Y(pl.center[1]);
        g.fillStyle = '#f4efe2';
        g.strokeStyle = '#3a352c';
        g.lineWidth = 1.2 * u;
        g.beginPath();
        g.moveTo(lx - 5 * u, ly);
        g.lineTo(lx - 3.6 * u, ly - 11 * u);
        g.lineTo(lx - 2.5 * u, ly - 11 * u);
        g.lineTo(lx - 1.8 * u, ly - 17 * u);
        g.lineTo(lx + 1.8 * u, ly - 17 * u);
        g.lineTo(lx + 2.5 * u, ly - 11 * u);
        g.lineTo(lx + 3.6 * u, ly - 11 * u);
        g.lineTo(lx + 5 * u, ly);
        g.closePath();
        g.fill();
        g.stroke();
        g.fillStyle = '#f2a93b';
        g.beginPath();
        g.arc(lx, ly - 19.5 * u, 2.4 * u, 0, Math.PI * 2);
        g.fill();
        g.stroke();
        continue;
      }
      const xs = pl.footprint.map((p) => p[0]);
      const pw = (Math.max(...xs) - Math.min(...xs)) * pxm;
      g.fillStyle = 'rgb(168,118,70)';
      g.strokeStyle = '#fff';
      g.lineWidth = 1.5 * u;
      if (pw > 7 * u) {
        line(pl.footprint, true);
        g.fill();
        g.stroke();
      } else {
        const s = 7 * u;
        g.fillRect(X(pl.center[0]) - s / 2, Y(pl.center[1]) - s / 2, s, s);
        g.strokeRect(X(pl.center[0]) - s / 2, Y(pl.center[1]) - s / 2, s, s);
      }
    }
    // 배: 나루마다 한 척씩, 모두 그려요.
    for (const b of F?.boat ? fleet : []) {
      g.save();
      g.translate(X(b.x), Y(b.z));
      g.rotate(-b.heading);
      const L = Math.max(9 * u, F.boat.length * pxm), W = Math.max(3.5 * u, F.boat.beam * pxm);
      g.fillStyle = 'rgb(122,86,52)';
      g.strokeStyle = '#fff';
      g.lineWidth = 1.2 * u;
      g.beginPath();
      g.moveTo(0, -L / 2);
      g.quadraticCurveTo(W / 2, -L / 6, W / 2.4, L / 2);
      g.lineTo(-W / 2.4, L / 2);
      g.quadraticCurveTo(-W / 2, -L / 6, 0, -L / 2);
      g.fill();
      g.stroke();
      g.restore();
    }

    // ── 이름: 겹치지 않게 중요한 것부터 놓아요.
    const placed = [];
    const label = (text, x, y, { size = 13, weight = 600, color = '#1d2a33', halo = 'rgba(255,255,255,0.85)', mark = null } = {}) => {
      g.font = `${weight} ${size * u}px -apple-system, BlinkMacSystemFont, 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif`;
      const full = mark ? `${mark} ${text}` : text;
      const w = g.measureText(full).width, h = size * u * 1.2;
      const r = { x0: x - w / 2 - 3 * u, x1: x + w / 2 + 3 * u, y0: y - h / 2, y1: y + h / 2 };
      if (r.x0 < 2 || r.x1 > S - 2 || r.y0 < 2 || r.y1 > S - 2) return false;
      if (placed.some((q) => r.x0 < q.x1 && r.x1 > q.x0 && r.y0 < q.y1 && r.y1 > q.y0)) return false;
      placed.push(r);
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.lineWidth = 3 * u;
      g.strokeStyle = halo;
      g.strokeText(full, x, y);
      g.fillStyle = color;
      g.fillText(full, x, y);
      return true;
    };
    const inView = ([x, z], m = 0) => Math.abs(x - view.cx) < view.radius - m && Math.abs(z - view.cz) < view.radius - m;

    // 거주지와 내 화살표 자리는 먼저 비워 둬요.
    const topZ = stairwell ? stairwell.z0 : footprint ? Math.min(...footprint.map((q) => q[1])) : 2;
    const homeY = bw > 8 * u ? Y(topZ) - 11 * u : Y(2) - 15 * u;
    if (inView([0.5, 2])) label('거주지', X(0.5), homeY, { size: 13, weight: 700, color: '#222' });
    // 걷는 범위 이름표: 테두리의 북쪽 끝(화면 밖이면 남쪽 끝) 바로 안쪽에 적어요.
    if (walkRadius > 0 && walkPx > 60 * u) {
      const text = `걸어서 갈 수 있는 곳 · ${walkRadius} m`;
      const ok = label(text, X(0), Y(-walkRadius) + 12 * u, { size: 12, weight: 700, color: '#a23c10' });
      if (!ok) label(text, X(0), Y(walkRadius) - 12 * u, { size: 12, weight: 700, color: '#a23c10' });
    } else if (walkRadius > 0 && walkPx > 10 * u) {
      // 테두리가 작게 보일 때는 테두리 바로 아래(남쪽)에 거리만 짧게 적어요.
      label(`걸어서 ${walkRadius} m`, X(0), Y(walkRadius) + 11 * u, { size: 11, weight: 700, color: '#a23c10' });
    }
    for (const pl of places) {
      if (!inView(pl.center)) continue;
      if (pl.kind === 'flag') {
        label(pl.name, X(pl.center[0]) + 7 * u, Y(pl.center[1]) - 29 * u, { size: 12, weight: 700, color: '#8a1f28' });
        continue;
      }
      if (pl.kind === 'lighthouse') {
        label(pl.name, X(pl.center[0]), Y(pl.center[1]) - 30 * u, { size: 12, weight: 700, color: '#5a4a1c' });
        continue;
      }
      const zs = pl.footprint.map((p) => p[1]);
      const ty = Math.min(Y(Math.min(...zs)), Y(pl.center[1]) - 4 * u) - 10 * u;
      label(pl.name, X(pl.center[0]), ty, { size: 12, weight: 700, color: '#5a3a1c' });
    }
    if (F && view.radius < 400) label('잔교', X(F.x - (F.width ?? 1.5)) - 16 * u, Y(F.root + F.length * 0.5), { size: 12, weight: 500 });
    for (const p of ports) {
      if (p.id === 'home' || !inView(p.end)) continue;
      const text = view.radius < 3000 ? p.name : p.id === 'yeouido' ? '선착장' : null;
      if (text) label(text, X(p.end[0]), Y(p.end[1]) - 12 * u, { size: 12, weight: 500 });
    }
    // 물길 이름
    const waterLabel = { color: '#1f4f78', halo: 'rgba(230,243,250,0.85)' };
    for (const r of feats.rivers) {
      const vis = r.pts.filter((p) => inView(p, view.radius * 0.06));
      if (!vis.length) continue;
      if (r.han) {
        const want = view.radius * (view.radius < 400 ? 0.35 : 0.45);
        let best = null, bd = Infinity;
        for (const p of vis) {
          const d = Math.abs(Math.hypot(p[0] - view.cx, p[1] - view.cz) - want);
          if (d < bd) { bd = d; best = p; }
        }
        // 한강은 넓어서, 물 위에 놓이게 가운데 선 가까이에 써요.
        if (best) label('한강', X(best[0]), Y(best[1]), { ...waterLabel, size: 15, weight: 700 });
      } else if (vis.length >= 3) {
        const p = vis[Math.floor(vis.length / 2)];
        label(r.name, X(p[0]), Y(p[1]), { ...waterLabel, size: 12, weight: 600 });
      }
    }
    for (const isl of feats.islands) {
      if (inView(isl.at)) label(isl.name, X(isl.at[0]), Y(isl.at[1]), { size: 13, weight: 700, color: '#3b3a2a' });
    }
    const minH = view.radius > 8000 ? 180 : view.radius > 800 ? 60 : 0;
    const ms = feats.mountains.filter((m) => m.height >= minH && inView(m.at)).sort((a, b) => (b.name === '남산') - (a.name === '남산') || b.height - a.height);
    for (const m of ms) label(`${m.name} ${Math.round(m.height)} m`, X(m.at[0]), Y(m.at[1]), { size: 12, weight: 600, color: '#3d3524', mark: '▲' });

    // ── 막대 자와 북쪽 표시
    const meters = scaleBarMeters(view.radius);
    const len = meters * pxm, bx = 12 * u, by = S - 14 * u;
    g.fillStyle = 'rgba(255,255,255,0.85)';
    g.fillRect(bx - 4 * u, by - 18 * u, len + 8 * u + 46 * u, 26 * u);
    g.fillStyle = '#222';
    g.fillRect(bx, by - 3 * u, len, 4 * u);
    g.fillRect(bx, by - 8 * u, 1.5 * u, 9 * u);
    g.fillRect(bx + len - 1.5 * u, by - 8 * u, 1.5 * u, 9 * u);
    g.font = `600 ${12 * u}px -apple-system, 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif`;
    g.textAlign = 'left';
    g.textBaseline = 'middle';
    g.fillText(meters >= 1000 ? `${meters / 1000} km` : `${meters} m`, bx + len + 6 * u, by - 3 * u);
    const nx = S - 22 * u, ny = 26 * u;
    g.fillStyle = 'rgba(255,255,255,0.85)';
    g.beginPath();
    g.arc(nx, ny, 15 * u, 0, Math.PI * 2);
    g.fill();
    g.fillStyle = '#c33';
    g.beginPath();
    g.moveTo(nx, ny - 11 * u);
    g.lineTo(nx + 5 * u, ny - 1 * u);
    g.lineTo(nx - 5 * u, ny - 1 * u);
    g.fill();
    g.fillStyle = '#222';
    g.font = `700 ${11 * u}px -apple-system, 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif`;
    g.textAlign = 'center';
    g.fillText('북', nx, ny + 6 * u);

    // ── 내 자리: 바라보는 쪽을 가리키는 빨간 화살표. 지도 밖이면 가장자리에 흐리게 붙여요.
    const p = me();
    let ax = X(p.x), ay = Y(p.z);
    const pad = 14 * u, outside = ax < pad || ax > S - pad || ay < pad || ay > S - pad;
    ax = Math.max(pad, Math.min(S - pad, ax));
    ay = Math.max(pad, Math.min(S - pad, ay));
    g.save();
    g.globalAlpha = outside ? 0.55 : 1;
    g.translate(ax, ay);
    g.rotate(p.angle);
    const a = 9 * u;
    g.beginPath();
    g.moveTo(0, -a);
    g.lineTo(a * 0.72, a * 0.78);
    g.lineTo(0, a * 0.38);
    g.lineTo(-a * 0.72, a * 0.78);
    g.closePath();
    g.lineWidth = 2.4 * u;
    g.strokeStyle = '#fff';
    g.stroke();
    g.fillStyle = '#e0392f';
    g.fill();
    g.restore();
  }

  /** 지금 보일 자리와 그 바탕 그림 꾸러미 */
  function current() {
    if (free) return { e: freeEntry, view: free };
    const e = entryFor(levelOf(level));
    return { e, view: e.shown?.view ?? e.job?.view ?? null };
  }
  const vkey = (v) => (v ? `${v.cx.toFixed(1)},${v.cz.toFixed(1)},${v.radius.toFixed(1)}` : '-');

  function frame() {
    raf = 0;
    if (!isOpen) return;
    if (free && redrawAt && !touches.size && performance.now() >= redrawAt) {
      redrawAt = 0;
      startJob(freeEntry, free, free.cx, free.cz);
    }
    const { e, view } = current();
    const busy = touches.size ? false : work(e, BUDGET_MS);
    const img = e.shown ?? backdrop;
    if (e.shown) backdrop = e.shown;
    wait.hidden = !!img;
    const p = me();
    const b = ctx.boat?.state?.();
    const key = `${free ? 'f' : level}|${vkey(view)}|${vkey(img?.view)}|${p.x.toFixed(1)},${p.z.toFixed(1)},${p.angle.toFixed(2)}|${b ? `${b.x.toFixed(1)},${b.z.toFixed(1)},${b.heading.toFixed(2)}` : ''}|${canvas.width}`;
    if (busy || key !== lastKey) {
      lastKey = key;
      draw(view, img);
    }
    raf = requestAnimationFrame(frame);
  }

  function setLevel(id) {
    level = levelOf(id).id;
    free = null;
    freeEntry.job = null;
    redrawAt = 0;
    tabBtns.forEach((b, k) => b.classList.toggle('is-on', MAP_LEVELS[k].id === level));
    lastKey = '';
    if (isOpen && !raf) raf = requestAnimationFrame(frame);
  }

  // ── 손으로 옮기기와 확대·축소
  /** 지도를 v 자리로 옮겨요. 크기 단계에서 처음 움직이면 그때 보이던 그림을 바탕으로 이어받아요. */
  function goFree(v) {
    if (!free) {
      freeEntry.shown = current().e.shown ?? backdrop;
      tabBtns.forEach((b) => b.classList.remove('is-on'));
    }
    free = v;
    freeEntry.job = null;
    redrawAt = performance.now() + REDRAW_MS;
    if (isOpen && !raf) raf = requestAnimationFrame(frame);
  }
  const frameEl = overlay.querySelector('.room-map-frame');
  const rel = (e) => {
    const r = canvas.getBoundingClientRect();
    return { x: (e.clientX - r.left) / Math.max(1, r.width), y: (e.clientY - r.top) / Math.max(1, r.height) };
  };
  /** 손가락 수가 바뀔 때마다 지금 자리에서 새로 시작해요. */
  function begin() {
    gesture = { view: free ?? current().view, pts: [...touches.values()].map((q) => ({ ...q })), moved: gesture?.moved ?? false };
  }
  frameEl.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!current().view) return;
    try {
      frameEl.setPointerCapture(e.pointerId);
    } catch {}
    touches.set(e.pointerId, rel(e));
    begin();
  });
  frameEl.addEventListener('pointermove', (e) => {
    if (!touches.has(e.pointerId) || !gesture?.view) return;
    e.preventDefault();
    e.stopPropagation();
    touches.set(e.pointerId, rel(e));
    const pts = [...touches.values()], p0 = gesture.pts, base = gesture.view;
    let next;
    if (pts.length >= 2 && p0.length >= 2) {
      const d0 = Math.hypot(p0[0].x - p0[1].x, p0[0].y - p0[1].y), d1 = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      const m0x = (p0[0].x + p0[1].x) / 2, m0y = (p0[0].y + p0[1].y) / 2;
      const m1x = (pts[0].x + pts[1].x) / 2, m1y = (pts[0].y + pts[1].y) / 2;
      if (!gesture.moved && Math.abs(d1 - d0) * size < 6 && Math.hypot(m1x - m0x, m1y - m0y) * size < 6) return;
      // 두 손가락 가운데 밑의 땅이 손가락을 따라가게: 먼저 그 자리를 붙잡고 확대·축소한 뒤 가운데가 움직인 만큼 옮겨요.
      const z = zoomView(base, d0 / Math.max(d1, 1e-3), m0x, m0y);
      next = clampView({ cx: z.cx - (m1x - m0x) * 2 * z.radius, cz: z.cz - (m1y - m0y) * 2 * z.radius, radius: z.radius });
    } else {
      const dx = pts[0].x - p0[0].x, dy = pts[0].y - p0[0].y;
      if (!gesture.moved && Math.hypot(dx, dy) * size < 6) return;
      next = clampView({ cx: base.cx - dx * 2 * base.radius, cz: base.cz - dy * 2 * base.radius, radius: base.radius });
    }
    gesture.moved = true;
    goFree(next);
  });
  const lift = (e) => {
    if (!touches.delete(e.pointerId)) return;
    e.stopPropagation();
    if (touches.size) begin();
    else gesture = null;
    if (free) redrawAt = performance.now() + REDRAW_MS;
  };
  for (const t of ['pointerup', 'pointercancel', 'lostpointercapture']) frameEl.addEventListener(t, lift);
  frameEl.addEventListener(
    'wheel',
    (e) => {
      e.preventDefault();
      e.stopPropagation();
      const base = free ?? current().view;
      if (!base) return;
      const dy = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 400 : 1);
      const p = rel(e);
      goFree(zoomView(base, Math.exp(Math.max(-300, Math.min(300, dy)) * 0.0015), p.x, p.y));
    },
    { passive: false }
  );
  function open(id) {
    if (id) level = levelOf(id).id;
    if (doc.pointerLockElement) doc.exitPointerLock?.();
    isOpen = true;
    overlay.hidden = false;
    btn.classList.add('is-on');
    btn.setAttribute('aria-label', '지도 닫기');
    layout();
    setLevel(level);
    if (!raf) raf = requestAnimationFrame(frame);
  }
  function close() {
    isOpen = false;
    overlay.hidden = true;
    btn.classList.remove('is-on');
    btn.setAttribute('aria-label', '지도 열기');
    if (raf) cancelAnimationFrame(raf);
    raf = 0;
  }
  function toggle() {
    if (isOpen) close();
    else open();
  }
  window.addEventListener('resize', () => {
    if (isOpen) layout();
  });
  window.addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey || e.repeat) return;
    const tag = doc.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') return;
    if (e.code === 'KeyM') {
      toggle();
      e.preventDefault();
    } else if (e.code === 'Escape' && isOpen) {
      close();
      e.preventDefault();
    }
  });
  setLevel(level);
  // 방이 열리고 조금 뒤, 닫혀 있는 동안 「한강」 지도를 프레임마다 조금씩 미리 그려 둬요(처음 열 때 기다리지 않게).
  const warmUp = () => {
    if (isOpen) return;
    const e = entryFor(levelOf('river'));
    work(e, WARM_MS);
    if (e.job) requestAnimationFrame(warmUp);
  };
  setTimeout(() => requestAnimationFrame(warmUp), 6000);

  return {
    open,
    close,
    toggle,
    get isOpen() {
      return isOpen;
    },
    /** 시험용: 지금 지도 상태 */
    info() {
      const e = free ? freeEntry : cache.get(level);
      const view = free ?? e?.shown?.view ?? null;
      const ready = !!e?.shown && !e.job && !redrawAt && !touches.size;
      const p = me();
      return { open: isOpen, level, free: !!free, ready, view, me: view ? toMapUV(view, p.x, p.z) : null, size, button: !!btn.isConnected };
    },
  };
}
