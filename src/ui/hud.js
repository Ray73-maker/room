// 화면 위에 띄우는 글이에요: 알림, 이름표, 처음 안내, 시계, 조준점, 걷는 손잡이(터치).
// 메뉴 화면은 없어요. 전부 눌리지 않는 층(pointer-events: none)이라 조작을 가로막지 않아요.
//
// 계약에 있는 것:  toast(text, ms?)  setPrompt(textOrNull)  setVisible(bool)  update(dt)
// 조작 쪽(src/player/controls.js)이 쓰는 것:  setCrosshair(bool)  setStick(stickOrNull)  noteInput()

import { clockNote, formatKoreanDateTime } from './clockText.js';
import { injectHudStyle } from './style.js';

export const HINT_TOUCH = '왼쪽 아래 이동 막대를 끌면 걸어요 · 달리려면 달리기 버튼을 켜요 · 그 밖의 화면을 끌면 둘러봐요 · 물건을 톡 누르면 쓸 수 있어요';
export const HINT_DESKTOP = '화면을 누르면 시작해요 · W A S D로 걸어요 · Shift를 누른 채 걸으면 달려요 · 마우스로 둘러봐요 · 누르거나 E 키로 물건을 써요 · C 수그리기 · X 바닥에 앉기 · 스페이스 점프';

/** 처음 조작한 뒤 안내가 사라지기 시작할 때까지의 시간(밀리초) */
const HINT_LINGER_MS = 1500;
const HINT_FADE_MS = 600;
const TOAST_FADE_MS = 350;

/** 손가락으로 쓰는 기기인지 어림해요. 안내 문구를 고르는 데만 써요. */
export function isTouchDevice(win = window) {
  const mq = (q) => typeof win.matchMedia === 'function' && win.matchMedia(q).matches;
  if (mq('(pointer: coarse)')) return true;
  const touchPoints = win.navigator?.maxTouchPoints ?? 0;
  return touchPoints > 0 && !mq('(pointer: fine)');
}

function el(doc, className, parent, tag = 'div') {
  const node = doc.createElement(tag);
  node.className = className;
  parent?.appendChild(node);
  return node;
}

/** 화면에 아무것도 띄우지 않는 HUD예요(화면 찍기 모드, hud=0, 문서가 없는 환경). */
function silentHud() {
  return {
    toast() {},
    setPrompt() {},
    setVisible() {},
    update() {},
    setCrosshair() {},
    setStick() {},
    noteInput() {},
    setActions() {},
  };
}

export function createHud(ctx) {
  const params = ctx.params ?? {};
  // 주소에서 껐으면(hud=0, capture=1) 끝까지 꺼 둬요.
  const off = params.capture === true || params.hud === false;
  if (off || typeof document === 'undefined') return silentHud();

  const doc = document;
  injectHudStyle(doc);

  const mount = doc.getElementById('ui') ?? doc.body;
  const root = el(doc, 'room-hud', mount);
  if (mount === doc.body) root.style.position = 'fixed';

  // --- 시계 ---
  const clock = el(doc, 'room-hud-clock', root);
  const clockText = el(doc, 'room-hud-clock-text room-hud-pill', clock);
  const clockNoteEl = el(doc, 'room-hud-clock-note room-hud-pill', clock);
  let clockKey = '';

  function refreshClock() {
    const time = ctx.time;
    if (!time) return;
    const now = time.now();
    const note = clockNote({ fromUrl: params.time != null, isReal: time.isReal !== false, speed: time.speed ?? 1 }) ?? '';
    const key = `${Math.floor(now.getTime() / 60000)}|${note}`;
    if (key === clockKey) return;
    clockKey = key;
    clockText.textContent = formatKoreanDateTime(now);
    clockNoteEl.textContent = note;
  }

  // --- 조준점과 이름표 ---
  const crosshair = el(doc, 'room-hud-crosshair', root);
  const prompt = el(doc, 'room-hud-prompt room-hud-pill', root);
  let promptText = null;

  // --- 아래 가운데: 알림, 처음 안내 ---
  const bottom = el(doc, 'room-hud-bottom', root);
  // 손에 든 물건의 버튼(책 펴기, 필기, 쪽 넘기기 등). setActions로 바꿔요.
  const actions = el(doc, 'room-hud-actions', bottom);
  let actionsKey = '';
  const actionGroups = new Map(); // 버튼을 내는 쪽마다 따로 둬요(손에 든 책, 앉기·눕기). 늘 같은 순서로 이어 붙여요.
  const toastEl = el(doc, 'room-hud-toast room-hud-pill', bottom);
  toastEl.setAttribute('role', 'status');
  toastEl.setAttribute('aria-live', 'polite');
  let toastTimer = 0;
  let toastClearTimer = 0;

  const hint = el(doc, 'room-hud-hint room-hud-pill is-on', bottom);
  hint.textContent = isTouchDevice() ? HINT_TOUCH : HINT_DESKTOP;
  let hintState = 'shown'; // 'shown' → 'leaving' → 'gone'
  let hintTimer = 0;

  // --- 걷는 손잡이 ---
  const stick = el(doc, 'room-hud-stick', root);
  const stickBase = el(doc, 'room-hud-stick-base', stick);
  const stickKnob = el(doc, 'room-hud-stick-knob', stick);
  let stickRadius = 0;

  refreshClock();

  return {
    /** 아래 가운데에 잠깐 띄우는 알림. 새 알림이 오면 앞의 것을 바꿔요. */
    toast(text, ms = 2200) {
      clearTimeout(toastTimer);
      clearTimeout(toastClearTimer);
      if (text == null || text === '') {
        toastEl.classList.remove('is-on');
        toastEl.textContent = '';
        return;
      }
      toastEl.textContent = String(text);
      // 글을 넣은 다음 프레임에 켜야 서서히 나타나요.
      void toastEl.offsetWidth;
      toastEl.classList.add('is-on');
      toastTimer = setTimeout(() => {
        toastEl.classList.remove('is-on');
        toastClearTimer = setTimeout(() => (toastEl.textContent = ''), TOAST_FADE_MS + 50);
      }, Math.max(300, ms));
    },

    /**
     * 아래 가운데에 버튼 줄을 띄워요. null이면 숨겨요.
     * list: [{ text, label, onPress, active, disabled, dot }]  dot은 글 앞의 작은 색 점(펜 색)이에요.
     * group: 버튼을 내는 쪽의 이름. 여러 쪽이 함께 띄우면 이어서 보여요.
     */
    setActions(list, group = 'default') {
      if (Array.isArray(list) && list.length) actionGroups.set(group, list);
      else actionGroups.delete(group);
      const items = [...actionGroups.values()].flat();
      const key = JSON.stringify(items.map((a) => [a.text, a.label, a.dot, !!a.active, !!a.disabled]));
      if (key === actionsKey) {
        items.forEach((a, i) => { if (actions.children[i]) actions.children[i]._press = a.onPress; });
        return;
      }
      actionsKey = key;
      actions.replaceChildren();
      for (const a of items) {
        const b = doc.createElement('button');
        b.type = 'button';
        b.className = 'room-hud-action room-hud-pill' + (a.active ? ' is-active' : '');
        b.disabled = !!a.disabled;
        if (a.dot) {
          const d = doc.createElement('span');
          d.className = 'room-hud-action-dot';
          d.style.background = a.dot;
          b.appendChild(d);
        }
        b.appendChild(doc.createTextNode(a.text));
        b.setAttribute('aria-label', a.label ?? a.text);
        b._press = a.onPress;
        b.addEventListener('pointerdown', (e) => {
          e.preventDefault();
          e.stopPropagation();
          if (!b.disabled) b._press?.();
        });
        actions.appendChild(b);
      }
    },

    /** 조준점 아래 물건의 이름표. null이면 숨겨요. */
    setPrompt(textOrNull) {
      const text = textOrNull == null || textOrNull === '' ? null : String(textOrNull);
      if (text === promptText) return;
      promptText = text;
      if (text != null) prompt.textContent = text;
      prompt.classList.toggle('is-on', text != null);
    },

    setVisible(visible) {
      root.hidden = !visible;
    },

    update(dt) {
      refreshClock();
    },

    /** 조준점은 마우스를 붙잡고(포인터 잠금) 있을 때만 켜요. */
    setCrosshair(on) {
      crosshair.classList.toggle('is-on', !!on);
    },

    /**
     * 걷는 손잡이를 그려요. null이면 숨겨요.
     * @param {{ x: number, y: number, dx: number, dy: number, radius: number } | null} s
     *   x, y: 바탕 원의 가운데(화면 좌표), dx, dy: 가운데에서 손잡이까지, radius: 바탕 원의 반지름
     */
    setStick(s) {
      if (!s) {
        stick.classList.remove('is-on');
        return;
      }
      if (s.radius !== stickRadius) {
        stickRadius = s.radius;
        const d = `${s.radius * 2}px`;
        stickBase.style.width = d;
        stickBase.style.height = d;
        stickBase.style.margin = `${-s.radius}px 0 0 ${-s.radius}px`;
      }
      const rect = root.getBoundingClientRect();
      stick.style.transform = `translate3d(${s.x - rect.left}px, ${s.y - rect.top}px, 0)`;
      stickKnob.style.transform = `translate3d(${s.dx}px, ${s.dy}px, 0)`;
      stick.classList.add('is-on');
    },

    /** 처음으로 제대로 조작했을 때 불러요. 처음 안내가 잠시 뒤 사라져요. */
    noteInput() {
      if (hintState !== 'shown') return;
      hintState = 'leaving';
      hintTimer = setTimeout(() => {
        hint.classList.remove('is-on');
        hintTimer = setTimeout(() => {
          hint.hidden = true;
          hintState = 'gone';
        }, HINT_FADE_MS + 50);
      }, HINT_LINGER_MS);
    },
  };
}
