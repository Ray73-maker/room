// 노트북 화면(2026-12-15, 사용자가 그려 준 바탕화면 그림을 따라요).
// 켜진 노트북을 누르면 화면 가운데에 노트북 화면이 크게 떠요. 왼쪽에 앱이 세로로 서고, 오른쪽에 「새 문서 작성」·「새 파일」과
// 만든 파일·문서가 놓여요. 바탕은 코드로 그린 푸른 빛줄기예요(어느 회사의 바탕화면이나 로고도 따라 그리지 않아요).
// - 구글·마이크로소프트·뉴스·메일: 누를 때만 브라우저 새 탭으로 진짜 사이트를 열어요(사용자가 고름). 방이 따로 요청을 보내지 않아요.
// - 시계, E-Book 도서관(책장 책의 필기를 읽기만 해요), 설정(바탕화면·밝기·시계·저장 공간), 빈파일(처음부터 있는 빈 파일),
//   책 스캐너(필기한 쪽을 골라 문서로), 책 → 문서 변환(필기한 쪽을 모두 문서 하나로), 오피스 문서(자판으로 쓰는 문서)
// - 새 문서 작성: 책 안쪽처럼 줄 노트에 필기하고 쪽을 넘기는 문서. 새 파일: 문서를 묶어 두는 파일.
// 문서와 파일은 그 기기 안에만 저장해요(src/ui/laptopStore.js).
import { ERASER_RADIUS, PEN_COLORS, PEN_COLOR_NAMES, PEN_WIDTH, createNotes, deviceStorage, makeStroke, pushPoint, strokeNear } from '../furniture/bookNotes.js';
import { SERIES, bookTitle, drawPageBase, drawStroke } from '../furniture/bookArt.js';
import { FIXED_FILE, notesToPages } from './laptopStore.js';
import { formatClock, formatDate } from '../app/time.js';
import { kstParts } from '../sun.js';
import { LAST_KEY, backupFileName, collect, parseBackup, stagePending } from './backup.js';

export const APPS = [
  { id: 'google', name: '구글', url: 'https://www.google.com/', icon: 'search', tile: '#f4f6fa', ink: '#3b6fd8' },
  { id: 'microsoft', name: '마이크로소프트', url: 'https://www.microsoft.com/ko-kr/', icon: 'globe', tile: '#e9eef3', ink: '#4a5560' },
  { id: 'clock', name: '시계', icon: 'clock', tile: '#23262d', ink: '#ffffff' },
  { id: 'ebook', name: 'E-Book 도서관', icon: 'books', tile: '#f1e3c8', ink: '#7a4b1c' },
  { id: 'settings', name: '설정', icon: 'gear', tile: '#5d6470', ink: '#ffffff' },
  { id: 'empty', name: FIXED_FILE.name, icon: 'folder', tile: '#f5c85a', ink: '#7a5a10', file: FIXED_FILE.id },
  { id: 'scanner', name: '책 스캐너', icon: 'scan', tile: '#2f8f83', ink: '#ffffff' },
  { id: 'news', name: '뉴스', url: 'https://news.naver.com/', icon: 'news', tile: '#ffffff', ink: '#2b2f36' },
  { id: 'mail', name: '메일', url: 'https://mail.naver.com/', icon: 'mail', tile: '#3d7be0', ink: '#ffffff' },
  { id: 'convert', name: '책 → 문서 변환', icon: 'convert', tile: '#8a5cc2', ink: '#ffffff' },
  { id: 'office', name: '오피스 문서', icon: 'doc', tile: '#2f62b8', ink: '#ffffff' },
];

/** 바탕화면 그림. 빛이 at(화면 비율) 자리에서 왼쪽 아래로 부채꼴로 퍼져요. */
export const WALLPAPERS = [
  { name: '푸른 빛', top: '#041a42', bottom: '#0b3c8c', glow: '160, 210, 255', at: [0.72, 0.42] },
  { name: '노을', top: '#2a1946', bottom: '#d9784f', glow: '255, 215, 160', at: [0.3, 0.72] },
  { name: '숲', top: '#0d3327', bottom: '#4d875a', glow: '225, 255, 205', at: [0.62, 0.22] },
];
const RAYS = [[196, 7], [212, 4], [226, 9], [243, 5], [258, 8]]; // 빛줄기: [방향(도), 폭(도)]

const SVG = {
  search: '<circle cx="10.5" cy="10.5" r="6"/><path d="M15 15l5 5"/>',
  globe: '<circle cx="12" cy="12" r="8.5"/><ellipse cx="12" cy="12" rx="3.6" ry="8.5"/><path d="M3.5 12h17M5 7.5h14M5 16.5h14"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7v5l3.5 2"/>',
  books: '<rect x="4" y="5" width="4" height="14" rx="0.6"/><rect x="9.5" y="4" width="4" height="15" rx="0.6"/><path d="M15.2 6.2l3.8-1 3 13.4-3.8 1z"/>',
  gear: '<circle cx="12" cy="12" r="3.2"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/>',
  folder: '<path d="M3 7.5a1.5 1.5 0 0 1 1.5-1.5h4.2l2 2h8.8A1.5 1.5 0 0 1 21 9.5v8a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5z"/>',
  scan: '<path d="M4 8V5h3M17 5h3v3M20 16v3h-3M7 19H4v-3"/><path d="M4 12h16"/>',
  news: '<rect x="3.5" y="5" width="17" height="14" rx="1.5"/><path d="M7 9h6M7 12.5h10M7 15.5h10"/><rect x="14.5" y="8" width="3" height="2.5"/>',
  mail: '<rect x="3.5" y="6" width="17" height="12" rx="1.5"/><path d="M4 7l8 6 8-6"/>',
  convert: '<rect x="3" y="6" width="7" height="11" rx="0.8"/><path d="M11.5 11.5h4M14 9l2.5 2.5L14 14"/><path d="M18 6h3v12h-3"/>',
  doc: '<path d="M6 3.5h8l4 4V20.5H6z"/><path d="M14 3.5v4h4M8.5 11h7M8.5 14h7M8.5 17h5"/>',
  pen: '<path d="M5 19l1-4 10-10 3 3-10 10z"/><path d="M14 7l3 3"/>',
  folderPlus: '<path d="M3 7.5a1.5 1.5 0 0 1 1.5-1.5h4.2l2 2h8.8A1.5 1.5 0 0 1 21 9.5v8a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17.5z"/><path d="M12 11v5M9.5 13.5h5"/>',
  hand: '<path d="M6 3.5h12V20.5H6z"/><path d="M8.5 8h7M8.5 11h7M8.5 14h7M8.5 17h7"/><path d="M9 15.5c1.5-2 2.5 1 4-1s2 0 3-1"/>',
};
const icon = (name) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${SVG[name] ?? ''}</svg>`;
const WEEK = ['일', '월', '화', '수', '목', '금', '토'];
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

/** 바탕화면을 CSS 배경으로 */
function wallCss(w) {
  const [ax, ay] = w.at;
  const stops = [];
  for (const [dir, width] of RAYS) {
    const a = dir - width / 2, b = dir + width / 2;
    stops.push(`transparent ${a}deg`, `rgba(${w.glow}, 0.16) ${dir}deg`, `transparent ${b}deg`);
  }
  return [
    `radial-gradient(circle at ${ax * 100}% ${ay * 100}%, rgba(${w.glow}, 0.85) 0, rgba(${w.glow}, 0.25) 7%, transparent 32%)`,
    `conic-gradient(from 0deg at ${ax * 100}% ${ay * 100}%, ${stops.join(', ')}, transparent 360deg)`,
    `linear-gradient(180deg, ${w.top}, ${w.bottom})`,
  ].join(', ');
}

/** 바탕화면을 캔버스에(노트북 화면의 질감) */
function paintWall(g, W, H, w) {
  const lin = g.createLinearGradient(0, 0, 0, H);
  lin.addColorStop(0, w.top);
  lin.addColorStop(1, w.bottom);
  g.fillStyle = lin;
  g.fillRect(0, 0, W, H);
  const ax = w.at[0] * W, ay = w.at[1] * H, R = Math.hypot(W, H);
  for (const [dir, width] of RAYS) {
    const a0 = ((dir - width / 2 - 90) * Math.PI) / 180, a1 = ((dir + width / 2 - 90) * Math.PI) / 180;
    g.fillStyle = `rgba(${w.glow}, 0.1)`;
    g.beginPath();
    g.moveTo(ax, ay);
    g.lineTo(ax + Math.cos(a0) * R, ay + Math.sin(a0) * R);
    g.lineTo(ax + Math.cos(a1) * R, ay + Math.sin(a1) * R);
    g.fill();
  }
  const rad = g.createRadialGradient(ax, ay, 0, ax, ay, 0.32 * Math.max(W, H));
  rad.addColorStop(0, `rgba(${w.glow}, 0.85)`);
  rad.addColorStop(0.22, `rgba(${w.glow}, 0.25)`);
  rad.addColorStop(1, `rgba(${w.glow}, 0)`);
  g.fillStyle = rad;
  g.fillRect(0, 0, W, H);
}

function roundRect(g, x, y, w, h, r) {
  g.beginPath();
  g.moveTo(x + r, y);
  g.arcTo(x + w, y, x + w, y + h, r);
  g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r);
  g.arcTo(x, y, x + w, y, r);
  g.closePath();
}

/**
 * 노트북 화면(3D) 그림. 창 크기 W×H 캔버스에 바탕화면과 아이콘, 아래 줄의 시계, 열린 앱 창을 그려요.
 * info: { wall, items: [{ name, kind: 'new' | 'file' | 'doc' }], clock, window: 제목 | null }
 */
export function paintScreen(g, W, H, info) {
  g.setTransform(1, 0, 0, 1, 0, 0);
  paintWall(g, W, H, WALLPAPERS[info.wall] ?? WALLPAPERS[0]);
  const bar = H * 0.07, rowH = (H - bar) / (APPS.length + 1), s = rowH * 0.62;
  g.textBaseline = 'middle';
  g.font = `500 ${Math.round(rowH * 0.42)}px sans-serif`;
  APPS.forEach((a, i) => {
    const y = rowH * (i + 0.6);
    g.fillStyle = a.tile;
    roundRect(g, W * 0.03, y - s / 2, s, s, s * 0.22);
    g.fill();
    g.fillStyle = 'rgba(255,255,255,0.92)';
    g.fillText(a.name, W * 0.03 + s * 1.35, y);
  });
  info.items.slice(0, 12).forEach((it, i) => {
    const col = Math.floor(i / 6), y = rowH * ((i % 6) * 1.6 + 0.8), x = W * (0.36 + col * 0.2);
    if (it.kind === 'new') {
      g.strokeStyle = 'rgba(255,255,255,0.85)';
      g.setLineDash([3, 3]);
      roundRect(g, x, y - s / 2, s, s, s * 0.18);
      g.stroke();
      g.setLineDash([]);
    } else {
      g.fillStyle = it.kind === 'file' ? '#f5c85a' : '#f7f7f4';
      roundRect(g, x, y - s / 2, s, s, s * 0.18);
      g.fill();
    }
    g.fillStyle = 'rgba(255,255,255,0.92)';
    g.fillText(it.name.slice(0, 9), x + s * 1.3, y);
  });
  if (info.window) {
    const x = W * 0.14, y = H * 0.08, w = W * 0.72, h = H * 0.78;
    g.fillStyle = '#f6f7f9';
    roundRect(g, x, y, w, h, 6);
    g.fill();
    g.fillStyle = '#dde1e7';
    g.fillRect(x, y + 4, w, rowH * 0.9);
    g.fillStyle = '#2b2f36';
    g.fillText(info.window, x + 10, y + 4 + rowH * 0.45);
    g.fillStyle = 'rgba(80, 100, 130, 0.25)';
    for (let k = 1; k < 9; k++) g.fillRect(x + 14, y + rowH * (1.4 + k * 0.75), w * (k % 3 ? 0.8 : 0.5), 2);
  }
  g.fillStyle = 'rgba(10, 14, 22, 0.72)';
  g.fillRect(0, H - bar, W, bar);
  g.fillStyle = '#ffffff';
  g.textAlign = 'right';
  g.fillText(info.clock, W * 0.97, H - bar / 2);
  g.textAlign = 'left';
}

const CSS = `
.lt { position: fixed; inset: 0; z-index: 32; pointer-events: auto; display: flex; align-items: center; justify-content: center;
  background: rgba(10, 12, 16, 0.45); font-family: -apple-system, 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif; color: #1f232a;
  -webkit-user-select: none; user-select: none; overscroll-behavior: contain; }
.lt[hidden] { display: none; }
.lt-screen { position: relative; border-radius: 14px; border: 10px solid #15171b; background: #000; overflow: hidden;
  box-shadow: 0 12px 40px rgba(0,0,0,0.5); display: flex; flex-direction: column; }
.lt-screen button { font: inherit; cursor: pointer; }
.lt-dim { position: absolute; inset: 0; background: #000; pointer-events: none; z-index: 5; }
.lt-desk { position: relative; flex: 1; display: flex; gap: 2%; padding: 1.4% 2%; min-height: 0; }
.lt-col { display: flex; flex-direction: column; justify-content: space-between; min-width: 0; }
.lt-right { flex: 1; display: flex; flex-flow: column wrap; align-content: flex-start; gap: 1.2% 3%; min-height: 0; }
.lt-ic { display: flex; align-items: center; gap: 8px; background: none; border: 0; color: #fff; padding: 2px 6px 2px 2px;
  border-radius: 8px; text-align: left; text-shadow: 0 1px 3px rgba(0,0,0,0.6); font-size: var(--lt-font); }
.lt-ic:active, .lt-ic:hover { background: rgba(255,255,255,0.14); }
.lt-ic i { flex: none; width: var(--lt-icon); height: var(--lt-icon); border-radius: 22%; display: flex; align-items: center; justify-content: center;
  box-shadow: 0 1px 4px rgba(0,0,0,0.35); }
.lt-ic i svg { width: 68%; height: 68%; }
.lt-ic.is-new i { background: rgba(255,255,255,0.08) !important; border: 1.5px dashed rgba(255,255,255,0.85); box-shadow: none; color: #fff; }
.lt-ic span { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; max-width: 12em; }
.lt-task { flex: none; height: var(--lt-bar); display: flex; align-items: center; gap: 8px; padding: 0 10px;
  background: rgba(12, 15, 22, 0.82); color: #fff; font-size: var(--lt-font); }
.lt-task button { background: rgba(255,255,255,0.12); color: #fff; border: 0; border-radius: 6px; padding: 3px 10px; }
.lt-task .lt-clock { margin-left: auto; font-variant-numeric: tabular-nums; }
.lt-win { position: absolute; left: 0; right: 0; top: 0; bottom: var(--lt-bar); background: #f4f5f7; display: flex; flex-direction: column; z-index: 2; }
.lt-win[hidden] { display: none; }
.lt-head { flex: none; display: flex; align-items: center; gap: 10px; padding: 6px 10px; background: #e2e5ea; font-size: var(--lt-font); }
.lt-head b { font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.lt-head button, .lt-body button { background: #fff; border: 1px solid #c9ced6; border-radius: 7px; padding: 4px 10px; color: #1f232a; }
.lt-body button.is-on { background: #2f62b8; border-color: #2f62b8; color: #fff; }
.lt-body button.is-warn { border-color: #d24a43; color: #c0352f; }
.lt-body { flex: 1; min-height: 0; overflow: auto; padding: 10px 12px; font-size: var(--lt-font); -webkit-overflow-scrolling: touch; }
.lt-row { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; margin-bottom: 8px; }
.lt-body input[type=text] { font: inherit; padding: 4px 8px; border: 1px solid #c9ced6; border-radius: 7px; min-width: 10em; flex: 1; -webkit-user-select: text; user-select: text; }
.lt-body select { font: inherit; padding: 3px 6px; border-radius: 7px; }
.lt-body textarea { font: inherit; font-size: calc(var(--lt-font) * 1.05); line-height: 1.6; width: 100%; height: calc(100% - 44px); box-sizing: border-box;
  padding: 10px 12px; border: 1px solid #c9ced6; border-radius: 8px; resize: none; background: #fff; -webkit-user-select: text; user-select: text; }
.lt-grid { display: flex; flex-wrap: wrap; gap: 12px; }
.lt-card { width: 7.5em; padding: 8px; border-radius: 10px; background: #fff; border: 1px solid #d5d9e0; text-align: left; }
.lt-card i { display: block; height: 4.6em; border-radius: 6px; margin-bottom: 6px; display: flex; align-items: center; justify-content: center; }
.lt-card i svg { width: 48%; height: 70%; }
.lt-card small { display: block; color: #6a717c; font-size: 0.82em; margin-top: 2px; }
.lt-cover { display: flex !important; flex-direction: column; justify-content: center; padding: 0 8px; font-weight: 700; line-height: 1.25; text-align: left; }
.lt-page { display: flex; justify-content: center; align-items: flex-start; height: calc(100% - 48px); }
.lt-page canvas { background: #f8f6f0; box-shadow: 0 2px 10px rgba(0,0,0,0.18); touch-action: none; border-radius: 3px; }
.lt-dot { width: 26px; height: 26px; border-radius: 50%; padding: 0 !important; border: 3px solid #fff !important; box-shadow: 0 0 0 1px #c9ced6; }
.lt-dot.is-on { box-shadow: 0 0 0 2px #2f62b8; }
.lt-big { font-size: calc(var(--lt-font) * 4.2); font-weight: 300; text-align: center; margin-top: 8%; font-variant-numeric: tabular-nums; }
.lt-sub { text-align: center; color: #565d68; font-size: calc(var(--lt-font) * 1.3); }
.lt-note { color: #6a717c; font-size: 0.9em; }
.lt-thumbs { display: flex; flex-wrap: wrap; gap: 10px; }
.lt-thumbs button { padding: 4px !important; }
.lt-thumbs canvas { display: block; }
`;

/**
 * @param {object} ctx
 * @param {{ store: ReturnType<import('./laptopStore.js').createLaptopStore>, onChange: Function, onPowerOff: Function, onOpen: Function, onClose: Function }} opts
 */
export function createLaptopUI(ctx, { store, onChange = () => {}, onPowerOff = () => {}, onOpen = () => {}, onClose = () => {} }) {
  if (typeof document === 'undefined') return null;
  const doc = document;
  const L = ctx.layout;
  if (!doc.getElementById('room-laptop-style')) {
    const st = doc.createElement('style');
    st.id = 'room-laptop-style';
    st.textContent = CSS;
    doc.head.appendChild(st);
  }
  const mount = doc.getElementById('ui') ?? doc.body;
  const root = doc.createElement('div');
  root.className = 'lt';
  root.hidden = true;
  root.innerHTML = `
    <div class="lt-screen" role="dialog" aria-label="노트북 화면">
      <div class="lt-desk"><div class="lt-col"></div><div class="lt-right"></div></div>
      <div class="lt-win" hidden><div class="lt-head"><button type="button" data-act="back">← 뒤로</button><b></b></div><div class="lt-body"></div></div>
      <div class="lt-task"><button type="button" data-act="power">전원 끄기</button><button type="button" data-act="close">닫기</button><span class="lt-clock"></span></div>
      <div class="lt-dim"></div>
    </div>`;
  mount.appendChild(root);
  const screen = root.querySelector('.lt-screen');
  const left = root.querySelector('.lt-col'), right = root.querySelector('.lt-right');
  const win = root.querySelector('.lt-win'), winTitle = win.querySelector('b'), body = win.querySelector('.lt-body');
  const clockEl = root.querySelector('.lt-clock'), dim = root.querySelector('.lt-dim');
  const on = (el, fn) => el.addEventListener('click', (e) => { e.stopPropagation(); fn(e); });
  on(root.querySelector('[data-act=back]'), () => back());
  on(root.querySelector('[data-act=close]'), () => close());
  on(root.querySelector('[data-act=power]'), () => { close(); onPowerOff(); });
  root.addEventListener('click', (e) => { if (!screen.contains(e.target)) close(); });
  for (const t of ['pointerdown', 'pointermove', 'wheel']) root.addEventListener(t, (e) => e.stopPropagation());

  let isOpen = false, timer = 0, stack = [], view = null, wasEnabled = true;
  const now = () => ctx.time?.now?.() ?? new Date();
  const clockText = (sec = false) => formatClock(now(), sec);

  function sizeUp() {
    const vw = window.innerWidth, vh = window.innerHeight;
    const w = Math.min(vw * 0.96, 1040, vh * 0.86 * 1.6);
    const h = w / 1.6;
    screen.style.width = `${Math.round(w)}px`;
    screen.style.height = `${Math.round(h)}px`;
    const font = Math.max(11, Math.min(16, h / 34));
    screen.style.setProperty('--lt-font', `${font}px`);
    screen.style.setProperty('--lt-icon', `${Math.round(font * 1.9)}px`);
    screen.style.setProperty('--lt-bar', `${Math.round(font * 2.4)}px`);
  }
  function applySettings() {
    const s = store.settings();
    root.querySelector('.lt-desk').style.background = wallCss(WALLPAPERS[s.wallpaper] ?? WALLPAPERS[0]);
    dim.style.opacity = String(1 - Math.max(0.4, Math.min(1, s.bright)));
  }
  function tile(el, name, ic, bg, ink, extra = '') {
    el.innerHTML = `<i style="background:${bg};color:${ink}">${icon(ic)}</i><span>${esc(name)}</span>${extra}`;
  }

  // ── 바탕화면
  function desktopItems() {
    const items = [{ id: 'new-hand', name: '새 문서 작성', kind: 'new' }, { id: 'new-file', name: '새 파일', kind: 'new' }];
    for (const f of store.files()) if (!f.fixed) items.push({ id: f.id, name: f.name, kind: 'file' });
    for (const d of store.docs(null)) items.push({ id: d.id, name: d.title, kind: 'doc', doc: d });
    return items;
  }
  function renderDesk() {
    left.textContent = '';
    for (const a of APPS) {
      const b = doc.createElement('button');
      b.type = 'button';
      b.className = 'lt-ic';
      b.dataset.app = a.id;
      tile(b, a.id === 'empty' ? store.file(FIXED_FILE.id)?.name ?? a.name : a.name, a.icon, a.tile, a.ink);
      on(b, () => openApp(a.id));
      left.appendChild(b);
    }
    right.textContent = '';
    for (const it of desktopItems()) {
      const b = doc.createElement('button');
      b.type = 'button';
      b.className = `lt-ic${it.kind === 'new' ? ' is-new' : ''}`;
      b.dataset.item = it.id;
      const ic = it.id === 'new-hand' ? 'pen' : it.id === 'new-file' ? 'folderPlus' : it.kind === 'file' ? 'folder' : it.doc.kind === 'office' ? 'doc' : 'hand';
      const bg = it.kind === 'file' ? '#f5c85a' : it.kind === 'doc' ? '#f7f7f4' : 'transparent';
      tile(b, it.name, ic, bg, it.kind === 'file' ? '#7a5a10' : '#3a4250');
      on(b, () => {
        if (it.id === 'new-hand') push(handView(store.newHand()));
        else if (it.id === 'new-file') push(fileView(store.newFile()));
        else if (it.kind === 'file') push(fileView(store.file(it.id)));
        else push(docView(it.doc));
      });
      right.appendChild(b);
    }
  }

  // ── 창 넘기기: 뒤로 가면 앞 창으로, 다 닫으면 바탕화면으로 돌아가요.
  function show(v) {
    view?.leave?.();
    view = v;
    if (!v) {
      win.hidden = true;
      renderDesk();
    } else {
      win.hidden = false;
      winTitle.textContent = v.title;
      win.dataset.view = v.id;
      body.textContent = '';
      v.render(body);
    }
    onChange();
  }
  function push(v) {
    if (!v) return;
    if (view) stack.push(view);
    show(v);
  }
  function back() {
    show(stack.pop() ?? null);
  }
  function retitle(t) {
    if (view) view.title = t;
    winTitle.textContent = t;
    onChange();
  }
  const el = (tag, cls = '', html = '') => {
    const n = doc.createElement(tag);
    if (cls) n.className = cls;
    if (html) n.innerHTML = html;
    return n;
  };
  const button = (label, fn, cls = '', act = '') => {
    const b = el('button', cls);
    b.type = 'button';
    b.textContent = label;
    if (act) b.dataset.act = act;
    on(b, fn);
    return b;
  };
  const row = (...kids) => {
    const r = el('div', 'lt-row');
    kids.filter(Boolean).forEach((k) => r.appendChild(k));
    return r;
  };
  /** 두 번 눌러야 하는 버튼(지우기처럼 되돌릴 수 없는 일) */
  const confirmButton = (label, fn, act, again = '한 번 더 누르면 지워요') => {
    let armed = 0;
    const b = button(label, () => {
      if (Date.now() - armed < 4000) return fn();
      armed = Date.now();
      b.textContent = again;
    }, 'is-warn', act);
    return b;
  };

  // ── 저장한 것 지키기(점검 문제 4): 이 기기에 저장한 필기·문서·책 자리·생활 수치를 파일 하나로 내보내고 가져와요.
  // 파일은 사용자의 기기에만 생기고 어디로도 보내지 않아요.
  const deviceGet = (k) => { try { return localStorage.getItem(k); } catch { return null; } };
  function exportAll() {
    let data;
    try { data = collect(localStorage); } catch { return false; }
    const url = URL.createObjectURL(new Blob([JSON.stringify(data)], { type: 'application/json' }));
    const a = doc.createElement('a');
    a.href = url;
    a.download = backupFileName();
    doc.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
    try { localStorage.setItem(LAST_KEY, formatDate(new Date())); } catch { /* 적지 못해도 내보내기는 됐어요 */ }
    // 브라우저에 오래 보관해 달라고 부탁해요(들어줄지는 브라우저가 정해요).
    try { navigator.storage?.persist?.()?.catch?.(() => {}); } catch { /* 없는 브라우저 */ }
    return true;
  }
  function importAll(say) {
    const input = doc.createElement('input');
    input.type = 'file';
    input.accept = 'application/json,.json';
    input.addEventListener('change', async () => {
      const f = input.files?.[0];
      if (!f) return;
      let data = null;
      try { data = parseBackup(await f.text()); } catch { data = null; }
      if (!data || !Object.keys(data.items).length) { say('방에서 내보낸 파일이 아니에요. 바뀐 것은 없어요.'); return; }
      try { stagePending(localStorage, data); } catch { say('저장할 공간이 모자라 가져오지 못했어요.'); return; }
      say('가져왔어요. 화면을 다시 열어요…');
      setTimeout(() => location.reload(), 600);
    });
    input.click();
  }

  function openApp(id) {
    const a = APPS.find((x) => x.id === id);
    if (!a) return;
    if (a.url) {
      // 누를 때만 새 탭으로 열어요(사용자가 고름). 방은 이 주소로 아무것도 보내지 않아요.
      try { window.open(a.url, '_blank', 'noopener,noreferrer'); } catch { /* 막혀도 괜찮아요 */ }
      return;
    }
    if (a.file) return push(fileView(store.file(a.file)));
    push({ clock: clockView, ebook: ebookView, settings: settingsView, scanner: scannerView, convert: convertView, office: officeView }[id]?.());
  }

  // ── 시계
  function clockView() {
    let big, sub;
    return {
      id: 'clock', title: '시계',
      render(b) {
        big = el('div', 'lt-big');
        sub = el('div', 'lt-sub');
        b.append(big, sub, el('p', 'lt-sub lt-note', '방의 시각이에요(서울, 한국 표준시)'));
        this.tick();
      },
      tick() {
        const t = now(), p = kstParts(t);
        big.textContent = formatClock(t, true);
        const wd = WEEK[new Date(Date.UTC(p.year, p.month - 1, p.day)).getUTCDay()];
        sub.textContent = `${formatDate(t)} ${wd}요일`;
      },
    };
  }

  // ── 책: 책장 책 목록(표지는 책과 같은 색)
  const bookList = () => Object.entries(L.BOOKS ?? {}).map(([id, b]) => ({ id, b, title: bookTitle(b) }));
  function bookCard(bk, sub, fn) {
    const s = SERIES[bk.b.series] ?? {};
    const c = el('button', 'lt-card');
    c.type = 'button';
    c.dataset.book = bk.id;
    c.innerHTML = `<i class="lt-cover" style="background:${s.cover};color:${s.accent}">${esc(s.name ?? '')}<br>${esc(bk.b.subject)}</i>${esc(bk.title)}<small>${esc(sub)}</small>`;
    on(c, fn);
    return c;
  }
  const pageCount = (b) => 2 * Math.max(2, Math.round((b.pages ?? 200) / 2));
  function drawBookPage(canvas, bk, notes, p, cssW) {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const W = Math.round(cssW * dpr), H = Math.round((W * bk.b.h) / bk.b.w);
    canvas.width = W;
    canvas.height = H;
    canvas.style.width = `${cssW}px`;
    canvas.style.height = `${Math.round(H / dpr)}px`;
    const g = canvas.getContext('2d');
    drawPageBase(g, W, H, bk.b, p, pageCount(bk.b));
    for (const s of notes.strokes(bk.id, p)) drawStroke(g, W, H, s, PEN_COLORS, PEN_WIDTH);
  }
  const fitWidth = (aspect, pad = 60) => Math.max(120, Math.min(body.clientWidth - 24, (body.clientHeight - pad) / aspect));

  function ebookView() {
    const notes = createNotes(deviceStorage());
    return {
      id: 'ebook', title: 'E-Book 도서관',
      render(b) {
        b.append(el('p', 'lt-note', '책장에 꽂힌 책이에요. 필기는 책장에서 책을 꺼내 펴서 해요. 여기서는 읽기만 해요.'));
        const grid = el('div', 'lt-grid');
        for (const bk of bookList()) {
          const n = notes.pagesWithNotes(bk.id).length;
          grid.appendChild(bookCard(bk, n ? `필기한 쪽 ${n}쪽` : '필기 없음', () => push(readerView(bk, notes))));
        }
        b.appendChild(grid);
      },
    };
  }
  function readerView(bk, notes) {
    const written = notes.pagesWithNotes(bk.id), total = pageCount(bk.b);
    let p = written[0] ?? 1;
    return {
      id: 'reader', title: bk.title,
      render(b) {
        const label = el('span');
        const canvas = el('canvas');
        const wrap = el('div', 'lt-page');
        wrap.appendChild(canvas);
        const draw = () => {
          label.textContent = `${p} / ${total - 1}쪽`;
          drawBookPage(canvas, bk, notes, p, fitWidth(bk.b.h / bk.b.w));
        };
        const go = (n) => { p = Math.max(0, Math.min(total - 1, n)); draw(); };
        const nextWritten = () => go(written.find((n) => n > p) ?? written[0] ?? p);
        b.append(row(button('◀', () => go(p - 1), '', 'prev'), label, button('▶', () => go(p + 1), '', 'next'),
          written.length ? button('다음 필기한 쪽', nextWritten, '', 'next-note') : el('span', 'lt-note', '아직 필기한 쪽이 없어요')), wrap);
        requestAnimationFrame(draw);
      },
    };
  }

  // ── 책 스캐너: 필기한 쪽을 골라 손글씨 문서로 만들어요.
  function scannerView() {
    const notes = createNotes(deviceStorage());
    return {
      id: 'scanner', title: '책 스캐너',
      render(b) {
        b.append(el('p', 'lt-note', '스캔할 책을 고르세요. 필기한 쪽만 보여요.'));
        const grid = el('div', 'lt-grid');
        for (const bk of bookList()) {
          const n = notes.pagesWithNotes(bk.id).length;
          grid.appendChild(bookCard(bk, n ? `필기한 쪽 ${n}쪽` : '필기 없음', () => push(scanBookView(bk, notes))));
        }
        b.appendChild(grid);
      },
    };
  }
  function scanBookView(bk, notes) {
    return {
      id: 'scan-book', title: `${bk.title} 스캔`,
      render(b) {
        const pages = notes.pagesWithNotes(bk.id);
        if (!pages.length) {
          b.append(el('p', '', '이 책에는 아직 필기가 없어요. 책장에서 책을 꺼내 펴서 필기해 보세요.'));
          return;
        }
        b.append(el('p', 'lt-note', '스캔할 쪽을 누르세요.'));
        const list = el('div', 'lt-thumbs');
        for (const p of pages) {
          const t = el('button');
          t.type = 'button';
          t.dataset.page = String(p);
          const c = el('canvas');
          t.append(c, el('div', 'lt-note', `${p}쪽`));
          on(t, () => push(scanPageView(bk, notes, p)));
          list.appendChild(t);
          drawBookPage(c, bk, notes, p, 96);
        }
        b.appendChild(list);
      },
    };
  }
  function scanPageView(bk, notes, p) {
    return {
      id: 'scan-page', title: `${bk.title} ${p}쪽`,
      render(b) {
        const msg = el('span', 'lt-note');
        const canvas = el('canvas');
        const wrap = el('div', 'lt-page');
        wrap.appendChild(canvas);
        b.append(row(button('이 쪽을 스캔해서 문서로', () => {
          const d = store.newHand({ title: `${bk.title} ${p}쪽 스캔`, pages: notesToPages(notes, bk.id, [p]), aspect: bk.b.h / bk.b.w, from: { book: bk.id, pages: [p] } });
          msg.textContent = `「${d.title}」을 바탕화면에 놓았어요.`;
          onChange();
        }, 'is-on', 'scan'), msg), wrap);
        requestAnimationFrame(() => drawBookPage(canvas, bk, notes, p, fitWidth(bk.b.h / bk.b.w)));
      },
    };
  }

  // ── 책 → 문서 변환: 필기한 쪽을 모두 모아 손글씨 문서 하나로
  function convertView() {
    const notes = createNotes(deviceStorage());
    return {
      id: 'convert', title: '책 → 문서 변환',
      render(b) {
        b.append(el('p', 'lt-note', '책에 필기한 쪽을 모두 모아 문서 하나로 바꿔요. 바꾼 문서는 바탕화면에 놓여요.'));
        const msg = el('p');
        const grid = el('div', 'lt-grid');
        for (const bk of bookList()) {
          const pages = notes.pagesWithNotes(bk.id);
          grid.appendChild(bookCard(bk, pages.length ? `필기한 쪽 ${pages.length}쪽 · 누르면 바꿔요` : '필기 없음', () => {
            if (!pages.length) { msg.textContent = `${bk.title}에는 아직 필기가 없어요.`; return; }
            const d = store.newHand({ title: `${bk.title} 필기`, pages: notesToPages(notes, bk.id, pages), aspect: bk.b.h / bk.b.w, from: { book: bk.id, pages } });
            msg.textContent = `「${d.title}」(${d.pages.length}쪽)을 바탕화면에 놓았어요.`;
            onChange();
          }));
        }
        b.append(grid, msg);
      },
    };
  }

  // ── 설정: 노트북 자체의 설정이에요(방의 불·블라인드는 실제처럼 가까이 가서 써요).
  function settingsView() {
    return {
      id: 'settings', title: '설정',
      render(b) {
        const s = store.settings();
        const walls = WALLPAPERS.map((w, i) => button(w.name, () => { store.setSetting('wallpaper', i); applySettings(); show(view); }, s.wallpaper === i ? 'is-on' : '', `wall-${i}`));
        b.append(row(el('b', '', '바탕화면'), ...walls));
        const range = el('input');
        range.type = 'range';
        range.min = '0.4';
        range.max = '1';
        range.step = '0.05';
        range.value = String(s.bright);
        range.addEventListener('input', () => { store.setSetting('bright', Number(range.value)); applySettings(); onChange(); });
        b.append(row(el('b', '', '화면 밝기'), range));
        b.append(row(el('b', '', '시계에 초 보이기'), button(s.seconds ? '켬' : '끔', () => { store.setSetting('seconds', !s.seconds); show(view); }, s.seconds ? 'is-on' : '', 'seconds')));
        const kb = Math.max(1, Math.round(store.size() / 1024));
        b.append(row(el('b', '', '저장 공간'), el('span', '', `문서 ${store.allDocs().length}개 · 파일 ${store.files().length}개 · 약 ${kb} KB (이 기기 안에만 저장해요)`)));
        b.append(row(confirmButton('문서와 파일 모두 지우기', () => { store.clear(); stack = []; show(null); }, 'clear')));
        const last = deviceGet(LAST_KEY);
        const told = el('span', 'lt-note', last ? `마지막으로 내보낸 날: ${last}` : '아직 내보낸 적이 없어요');
        const say = (text) => { told.textContent = text; };
        b.append(row(el('b', '', '저장한 것 지키기'),
          button('파일로 내보내기', () => say(exportAll() ? '내보냈어요. 내려받은 파일을 잘 간직해 주세요.' : '내보내지 못했어요.'), '', 'export'),
          confirmButton('파일에서 가져오기', () => importAll(say), 'import', '한 번 더 누르면 파일을 골라요')));
        b.append(row(told));
        b.append(row(el('span', 'lt-note', '필기, 문서, 책 자리, 생활 수치를 파일 하나로 내보내요. 브라우저는 오래 열지 않은 사이트의 저장을 지울 수 있어서, 가끔 내보내 두면 안전해요. 가져오면 지금 저장된 것은 파일의 것으로 바뀌어요.')));
      },
    };
  }

  // ── 파일: 든 문서를 보여 주고, 새 문서를 바로 넣을 수 있어요.
  function fileView(f) {
    if (!f) return null;
    return {
      id: 'file', title: f.name,
      render(b) {
        const name = el('input');
        name.type = 'text';
        name.value = f.name;
        name.setAttribute('aria-label', '파일 이름');
        name.addEventListener('change', () => { if (store.rename(f.id, name.value)) retitle(f.name); });
        b.append(row(name, button('손글씨 문서 넣기', () => push(handView(store.newHand({ file: f.id }))), '', 'file-new-hand'),
          button('오피스 문서 넣기', () => push(officeEditor(store.newOffice({ file: f.id }))), '', 'file-new-office'),
          f.fixed ? null : confirmButton('파일 지우기', () => { store.removeFile(f.id); back(); }, 'file-remove')));
        const docs = store.docs(f.id);
        if (!docs.length) b.append(el('p', 'lt-note', '빈 파일이에요. 문서를 넣거나, 문서 화면의 「옮기기」로 이 파일에 옮겨요.'));
        b.append(docGrid(docs));
      },
    };
  }
  function docGrid(docs) {
    const grid = el('div', 'lt-grid');
    for (const d of docs) {
      const c = el('button', 'lt-card');
      c.type = 'button';
      c.dataset.doc = d.id;
      const sub = d.kind === 'hand' ? `손글씨 · ${d.pages.length}쪽` : `오피스 · ${d.text.length}자`;
      c.innerHTML = `<i style="background:#eef1f5;color:#3a4250">${icon(d.kind === 'hand' ? 'hand' : 'doc')}</i>${esc(d.title)}<small>${sub}</small>`;
      on(c, () => push(docView(d)));
      grid.appendChild(c);
    }
    return grid;
  }
  const docView = (d) => (d.kind === 'hand' ? handView(d) : officeEditor(d));

  /** 문서 위쪽 줄: 이름, 옮기기, 지우기 */
  function docHeader(d) {
    const name = el('input');
    name.type = 'text';
    name.value = d.title;
    name.setAttribute('aria-label', '문서 이름');
    name.addEventListener('change', () => { if (store.rename(d.id, name.value)) retitle(d.title); });
    const sel = el('select');
    sel.setAttribute('aria-label', '옮기기');
    sel.dataset.act = 'move';
    const opts = [{ id: '', name: '바탕화면' }, ...store.files()];
    sel.innerHTML = opts.map((o) => `<option value="${esc(o.id)}"${(d.file ?? '') === o.id ? ' selected' : ''}>${o.id ? '파일: ' : ''}${esc(o.name)}</option>`).join('');
    sel.addEventListener('change', () => { store.move(d.id, sel.value || null); onChange(); });
    return row(name, el('span', 'lt-note', '옮기기'), sel, confirmButton('문서 지우기', () => { store.removeDoc(d.id); back(); }, 'doc-remove'));
  }

  // ── 오피스 문서: 자판으로 쓰는 문서(사용자가 정한 이름)
  function officeView() {
    return {
      id: 'office', title: '오피스 문서',
      render(b) {
        b.append(row(button('새 오피스 문서', () => push(officeEditor(store.newOffice())), 'is-on', 'new-office')));
        const docs = store.allDocs('office');
        b.append(docs.length ? docGrid(docs) : el('p', 'lt-note', '아직 쓴 문서가 없어요.'));
      },
    };
  }
  function officeEditor(d) {
    let t = 0;
    const flush = (ta) => { clearTimeout(t); t = 0; if (ta && d.text !== ta.value) { d.text = ta.value; store.touch(d); } };
    let area = null;
    return {
      id: 'office-edit', title: d.title, typing: true,
      render(b) {
        b.append(docHeader(d));
        area = el('textarea');
        area.value = d.text;
        area.placeholder = '여기에 쓰세요';
        area.setAttribute('aria-label', '문서 내용');
        area.addEventListener('input', () => { clearTimeout(t); t = setTimeout(() => flush(area), 400); });
        area.addEventListener('keydown', (e) => e.stopPropagation());
        b.append(area);
      },
      leave() { flush(area); },
    };
  }

  // ── 손글씨 문서: 책 안쪽처럼 줄 노트에 펜·지우개로 쓰고 쪽을 넘겨요.
  function drawRuled(g, W, H, n, total) {
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.fillStyle = '#f8f6f0';
    g.fillRect(0, 0, W, H);
    const top = H * 0.115, bottom = H * 0.93, gap = H * 0.0275;
    g.fillStyle = 'rgba(120, 150, 190, 0.45)';
    for (let y = top; y <= bottom; y += gap) g.fillRect(W * 0.06, Math.round(y), W * 0.88, Math.max(1, W / 600));
    g.fillStyle = 'rgba(120, 150, 190, 0.8)';
    g.fillRect(W * 0.06, Math.round(top - gap), W * 0.88, Math.max(1.5, W / 400));
    g.fillStyle = '#8a8f98';
    g.font = `500 ${H * 0.018}px sans-serif`;
    g.textAlign = 'right';
    g.fillText(`${n + 1} / ${total}`, W * 0.94, H * 0.965);
    g.textAlign = 'left';
  }
  function handView(d) {
    let page = 0, tool = 'pen', color = 0, canvas = null, g = null, cur = null, erased = null;
    const undo = [];
    let label = null, toolBtns = [];
    const strokes = () => (d.pages[page] ??= []);
    const redraw = () => {
      if (!g) return;
      drawRuled(g, canvas.width, canvas.height, page, d.pages.length);
      for (const s of strokes()) drawStroke(g, canvas.width, canvas.height, s, PEN_COLORS, PEN_WIDTH);
      if (label) label.textContent = `${page + 1} / ${d.pages.length}쪽`;
    };
    const size = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const w = fitWidth(d.aspect, 100);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(w * d.aspect * dpr);
      canvas.style.width = `${Math.round(w)}px`;
      canvas.style.height = `${Math.round(w * d.aspect)}px`;
      redraw();
    };
    const at = (e) => {
      const r = canvas.getBoundingClientRect();
      return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height];
    };
    const force = (e) => (e.pointerType === 'pen' && e.pressure > 0 ? 0.5 + e.pressure : 1);
    const eraseAt = (x, y) => {
      const list = strokes();
      let hit = false;
      for (let i = list.length - 1; i >= 0; i--) {
        if (strokeNear(list[i], x, y, ERASER_RADIUS, d.aspect)) { erased.push({ index: i, stroke: list.splice(i, 1)[0] }); hit = true; }
      }
      if (hit) redraw();
    };
    const setTool = (t, c = color) => {
      tool = t;
      color = c;
      toolBtns.forEach((b) => b.classList.toggle('is-on', b.dataset.tool === (t === 'pen' ? `pen-${c}` : t)));
    };
    const go = (n) => { page = Math.max(0, Math.min(d.pages.length - 1, n)); undo.length = 0; redraw(); onChange(); };
    return {
      id: 'hand-edit', title: d.title,
      render(b) {
        b.append(docHeader(d));
        toolBtns = PEN_COLORS.map((c, i) => {
          const bt = button('', () => setTool('pen', i), 'lt-dot', '');
          bt.dataset.tool = `pen-${i}`;
          bt.style.background = c;
          bt.setAttribute('aria-label', `${PEN_COLOR_NAMES[i]} 펜`);
          return bt;
        });
        const er = button('지우개', () => setTool('eraser'));
        er.dataset.tool = 'eraser';
        toolBtns.push(er);
        label = el('span');
        b.append(row(...toolBtns, button('되돌리기', () => {
          const u = undo.pop();
          if (!u) return;
          const list = strokes();
          if (u.add) { const i = list.lastIndexOf(u.add); if (i >= 0) list.splice(i, 1); }
          else for (const { index, stroke } of u.erase) list.splice(Math.min(index, list.length), 0, stroke);
          store.touch(d);
          redraw();
        }, '', 'undo'), button('◀', () => go(page - 1), '', 'prev'), label, button('▶', () => go(page + 1), '', 'next'),
        button('쪽 더하기', () => { d.pages.push([]); store.touch(d); go(d.pages.length - 1); }, '', 'add-page')));
        canvas = el('canvas');
        canvas.setAttribute('aria-label', '필기하는 쪽');
        g = canvas.getContext('2d');
        const wrap = el('div', 'lt-page');
        wrap.appendChild(canvas);
        b.append(wrap);
        setTool(tool, color);
        canvas.addEventListener('pointerdown', (e) => {
          e.preventDefault();
          e.stopPropagation();
          try { canvas.setPointerCapture(e.pointerId); } catch { /* 괜찮아요 */ }
          const [x, y] = at(e);
          if (tool === 'pen') {
            cur = makeStroke(color);
            pushPoint(cur, x, y, force(e));
            strokes().push(cur);
            drawStroke(g, canvas.width, canvas.height, cur, PEN_COLORS, PEN_WIDTH);
          } else {
            erased = [];
            eraseAt(x, y);
          }
        });
        canvas.addEventListener('pointermove', (e) => {
          if (!cur && !erased) return;
          e.preventDefault();
          const [x, y] = at(e);
          if (cur) {
            const from = cur.p.length;
            if (pushPoint(cur, x, y, force(e))) drawStroke(g, canvas.width, canvas.height, cur, PEN_COLORS, PEN_WIDTH, from);
          } else eraseAt(x, y);
        });
        const end = () => {
          if (cur) { undo.push({ add: cur }); store.touch(d); }
          if (erased?.length) { undo.push({ erase: erased.sort((a, b2) => a.index - b2.index) }); store.touch(d); }
          if (cur || erased) onChange();
          cur = null;
          erased = null;
        };
        canvas.addEventListener('pointerup', end);
        canvas.addEventListener('pointercancel', end);
        requestAnimationFrame(size);
      },
      resize() { if (canvas) size(); },
      leave() { if (cur || erased) store.touch(d); },
    };
  }

  // ── 열고 닫기
  function tick() {
    clockEl.textContent = clockText(store.settings().seconds);
    view?.tick?.();
  }
  function open() {
    if (isOpen) return;
    if (doc.pointerLockElement) doc.exitPointerLock?.();
    isOpen = true;
    wasEnabled = ctx.player ? ctx.player.enabled : true;
    if (ctx.player) ctx.player.enabled = false; // 쓰는 동안 자판이 걷기 조작으로 새지 않게
    root.hidden = false;
    sizeUp();
    applySettings();
    stack = [];
    show(null);
    tick();
    timer = setInterval(tick, 1000);
    onOpen();
  }
  function close() {
    if (!isOpen) return;
    view?.leave?.();
    view = null;
    stack = [];
    isOpen = false;
    root.hidden = true;
    clearInterval(timer);
    if (doc.activeElement && root.contains(doc.activeElement)) doc.activeElement.blur();
    if (ctx.player) ctx.player.enabled = wasEnabled;
    onClose();
    onChange();
  }
  window.addEventListener('resize', () => {
    if (!isOpen) return;
    sizeUp();
    view?.resize?.();
  });
  window.addEventListener('keydown', (e) => {
    if (isOpen && e.code === 'Escape') { close(); e.preventDefault(); }
  });

  return {
    open,
    close,
    get isOpen() { return isOpen; },
    /** 3D 화면에 그릴 것들 */
    screenInfo() {
      const s = store.settings();
      return {
        wall: s.wallpaper, bright: s.bright, clock: clockText(false),
        items: desktopItems().map(({ name, kind }) => ({ name, kind })),
        window: isOpen && view ? view.title : null,
      };
    },
    /** 자판을 쓰는 중인지(두 손을 자판에 올려요) */
    get typing() { return isOpen; },
    /** 시험용 */
    debug: () => ({ open: isOpen, view: view?.id ?? null, title: view?.title ?? null, depth: stack.length }),
    openApp,
  };
}
