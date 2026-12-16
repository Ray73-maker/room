// 망원경(2026-12-15, 사용자 요청: 「시야를 확대할 수 있는 망원경 칸」).
// 오른쪽 위 「지도」 버튼 아래의 「망원경」 칸을 누르면 시야가 둥근 망원경 테 안으로 좁아지며 확대돼요.
// 켜면 그 아래에 배율 칸(2배·4배·8배·16배, TELESCOPE.zooms)이 나와요. 다시 누르면 꺼져요.
// 키보드는 Z로 켜고 끄고, 켜져 있을 때 마우스 휠로 배율을 바꿔요.
// 시야각은 controls.js가 zoomFov로 정하고, 둘러보는 빠르기도 배율만큼 느려져서 멀리 있는 것을 겨누기 쉬워요.

import { TELESCOPE } from '../layout.js';

/** 배율 zoom일 때의 세로 시야각(도). 맨눈 시야각 fit의 반각 탄젠트를 배율로 나눠요(실제 망원경과 같아요). */
export function zoomFov(fit, zoom) {
  if (!(zoom > 1)) return fit;
  const half = (fit * Math.PI) / 360;
  return (Math.atan(Math.tan(half) / zoom) * 360) / Math.PI;
}

const ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.5 13.5l11-6 1.6 2.9-11 6z"/><path d="M16.2 6.2l3.3-1.8 2 3.6-3.3 1.8z"/><path d="M9.5 15.2l-2.3 5.3M11 14.4l2.6 6.1"/></svg>`;

const CSS = `
.room-scope-btn, .room-scope-zoom button {
  pointer-events: auto;
  border: 0; border-radius: 999px;
  background: rgba(22, 22, 24, 0.5);
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.08);
  color: rgba(255, 255, 255, 0.94);
  font: 600 14px/1.2 -apple-system, BlinkMacSystemFont, 'Apple SD Gothic Neo', 'Noto Sans KR', system-ui, sans-serif;
  cursor: pointer; touch-action: manipulation;
  -webkit-user-select: none; user-select: none; -webkit-tap-highlight-color: transparent;
}
.room-scope-btn {
  position: fixed;
  top: calc(max(12px, env(safe-area-inset-top, 0px)) + 46px);
  right: max(14px, env(safe-area-inset-right, 0px));
  z-index: 8;
  display: inline-flex; align-items: center; gap: 6px;
  min-height: 38px; padding: 6px 14px 6px 11px;
}
.room-scope-btn svg { width: 18px; height: 18px; }
.room-scope-btn.is-on, .room-scope-zoom button.is-on { background: rgba(255, 255, 255, 0.92); color: #1b1d22; }
.room-scope-zoom {
  position: fixed;
  top: calc(max(12px, env(safe-area-inset-top, 0px)) + 138px);
  right: max(14px, env(safe-area-inset-right, 0px));
  z-index: 8;
  display: flex; flex-direction: column; align-items: flex-end; gap: 6px;
}
.room-scope-zoom[hidden], .room-scope-ring[hidden] { display: none; }
.room-scope-zoom button { min-width: 58px; min-height: 36px; padding: 6px 12px; }
.room-scope-ring {
  position: fixed; inset: 0; z-index: 4; pointer-events: none;
  background: radial-gradient(circle at 50% 50%, rgba(0, 0, 0, 0) 0, rgba(0, 0, 0, 0) calc(var(--r) - 22px),
    rgba(0, 0, 0, 0.55) calc(var(--r) - 6px), rgba(4, 5, 6, 0.96) var(--r));
}
.room-scope-ring::after {
  content: ''; position: absolute; left: 50%; top: 50%;
  width: calc(var(--r) * 2); height: calc(var(--r) * 2);
  transform: translate(-50%, -50%); border-radius: 50%;
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.1);
}
`;

/**
 * 망원경 칸을 만들어요. 화면 찍기와 ?hud=0에서는 만들지 않아요(배율 1).
 * @param {object} ctx
 * @returns {{ readonly zoom: number, readonly on: boolean, toggle: () => void, setZoom: (z: number) => void, info: () => object } | null}
 */
export function createTelescope(ctx) {
  if (typeof document === 'undefined' || ctx.params?.capture === true || ctx.params?.hud === false) return null;
  const doc = document;
  const T = TELESCOPE;
  if (!doc.getElementById('room-scope-style')) {
    const st = doc.createElement('style');
    st.id = 'room-scope-style';
    st.textContent = CSS;
    doc.head.appendChild(st);
  }
  const mount = doc.getElementById('ui') ?? doc.body;

  const ring = doc.createElement('div');
  ring.className = 'room-scope-ring';
  ring.hidden = true;
  mount.appendChild(ring);

  const btn = doc.createElement('button');
  btn.type = 'button';
  btn.className = 'room-scope-btn';
  btn.innerHTML = `${ICON}<span>망원경</span>`;
  btn.setAttribute('aria-label', '망원경');
  btn.setAttribute('aria-pressed', 'false');
  mount.appendChild(btn);

  const bar = doc.createElement('div');
  bar.className = 'room-scope-zoom';
  bar.hidden = true;
  bar.setAttribute('role', 'group');
  bar.setAttribute('aria-label', '망원경 배율');
  const zoomBtns = T.zooms.map((z) => {
    const b = doc.createElement('button');
    b.type = 'button';
    b.textContent = `${z}배`;
    b.dataset.zoom = String(z);
    bar.appendChild(b);
    return b;
  });
  mount.appendChild(bar);

  let on = false;
  let pick = T.start;
  let lastWheel = -1e9;

  function layout() {
    const r = Math.round(Math.min(window.innerWidth, window.innerHeight) * T.ring);
    ring.style.setProperty('--r', `${r}px`);
  }
  function render() {
    btn.classList.toggle('is-on', on);
    btn.setAttribute('aria-pressed', String(on));
    bar.hidden = !on;
    ring.hidden = !on;
    for (const b of zoomBtns) b.classList.toggle('is-on', Number(b.dataset.zoom) === pick);
    if (on) layout();
  }
  function toggle() {
    on = !on;
    render();
  }
  function setZoom(z) {
    if (!T.zooms.includes(z)) return;
    pick = z;
    on = true;
    render();
  }
  function step(dir) {
    const i = T.zooms.indexOf(pick);
    const j = Math.max(0, Math.min(T.zooms.length - 1, i + dir));
    if (j !== i) setZoom(T.zooms[j]);
  }

  // 화면을 둘러보는 손가락·마우스와 섞이지 않게, 칸에서 일어난 입력은 여기서 멈춰요.
  const tap = (el, fn) =>
    el.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      fn(e);
    });
  for (const el of [btn, bar]) {
    el.addEventListener('pointerdown', (e) => e.stopPropagation());
    el.addEventListener('touchstart', (e) => e.stopPropagation(), { passive: true });
  }
  tap(btn, toggle);
  for (const b of zoomBtns) tap(b, () => setZoom(Number(b.dataset.zoom)));

  window.addEventListener('resize', () => on && layout());
  window.addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey || e.repeat) return;
    const tag = doc.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || doc.activeElement?.isContentEditable) return;
    if (ctx.map?.isOpen) return;
    if (e.code === 'KeyZ') {
      toggle();
      e.preventDefault();
    }
  });
  // 켜져 있을 때 화면 위에서 휠을 굴리면 배율을 바꿔요(지도가 열려 있으면 지도가 휠을 써요).
  const view = doc.getElementById('view');
  view?.addEventListener(
    'wheel',
    (e) => {
      if (!on || ctx.map?.isOpen) return;
      e.preventDefault();
      // 트랙패드는 휠 신호를 잇달아 보내서, 한 칸 바꾼 뒤 잠깐은 더 바꾸지 않아요.
      if (e.timeStamp - lastWheel < 250 || Math.abs(e.deltaY) < 2) return;
      lastWheel = e.timeStamp;
      step(e.deltaY < 0 ? 1 : -1);
    },
    { passive: false },
  );

  render();
  return {
    get zoom() {
      return on ? pick : 1;
    },
    get on() {
      return on;
    },
    toggle,
    setZoom,
    /** 시험용 */
    info() {
      return { on, zoom: on ? pick : 1, pick, fov: ctx.camera.fov, button: !!btn.isConnected };
    },
  };
}
