// 생활 수치(체력·졸림·배고픔, 결정 41번)를 굴리고, 오른쪽 위 「상태」 칸으로 보여 줘요(2026-12-16, 사용자가 고름).
// - 「상태」 칸을 누르면(키보드는 V) 세 수치가 막대와 말로 보이고, 평소에는 숨겨져 있어요. 나쁜 수치가 있으면 칸에 작은 점이 켜져요.
// - 수치는 실제 시간으로 흘러요. 화면이 가려진 동안(창 닫기, 다른 앱, 잠금)은 비운 것으로 쳐서, 돌아오면 그만큼 셈해요:
//   침대에 누운 채 나갔으면 잔 것, 아니면 깨어서 쉰 것이에요.
// - 그 기기 안에만 저장해요. 주소 값 ?t= 로 시각을 바꿔 볼 때와 화면 찍기에서는 셈하지도 저장하지도 않아요.
import { LIFE } from '../layout.js';
import { away, canRun, createLife, describe, eat, slowFactor, tick } from '../life/stats.js';

const STORE_KEY = 'room.life.v1';
const EAT_TEXT = { fridge: '냉장고에서 꺼내 먹었어요', rice: '밥을 먹었어요' };

const CSS = `
.room-status-btn {
  position: fixed;
  top: calc(max(12px, env(safe-area-inset-top, 0px)) + 92px);
  right: max(14px, env(safe-area-inset-right, 0px));
  z-index: 8; pointer-events: auto;
  display: inline-flex; align-items: center; gap: 7px;
  min-height: 38px; padding: 6px 14px;
  border: 0; border-radius: 999px;
  background: rgba(22, 22, 24, 0.5);
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.08);
  color: rgba(255, 255, 255, 0.94);
  font: 600 14px/1.2 -apple-system, BlinkMacSystemFont, 'Apple SD Gothic Neo', 'Noto Sans KR', system-ui, sans-serif;
  cursor: pointer; touch-action: manipulation;
  -webkit-user-select: none; user-select: none; -webkit-tap-highlight-color: transparent;
}
.room-status-btn.is-on { background: rgba(255, 255, 255, 0.92); color: #1b1d22; }
.room-status-dot { width: 8px; height: 8px; border-radius: 50%; background: #f0a23c; display: none; }
.room-status-btn.is-bad .room-status-dot { display: block; }
.room-status-panel {
  position: fixed;
  top: calc(max(12px, env(safe-area-inset-top, 0px)) + 92px);
  right: calc(max(14px, env(safe-area-inset-right, 0px)) + 84px);
  z-index: 8; width: 236px; padding: 12px 14px 10px;
  border-radius: 16px;
  background: rgba(22, 22, 24, 0.72);
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.08);
  -webkit-backdrop-filter: blur(10px); backdrop-filter: blur(10px);
  color: rgba(255, 255, 255, 0.94);
  font: 500 13px/1.3 -apple-system, BlinkMacSystemFont, 'Apple SD Gothic Neo', 'Noto Sans KR', system-ui, sans-serif;
}
.room-status-panel[hidden] { display: none; }
.room-status-row { display: grid; grid-template-columns: 46px 1fr; align-items: center; column-gap: 10px; margin-bottom: 9px; }
.room-status-name { font-weight: 600; }
.room-status-word { grid-column: 2; font-size: 12px; color: rgba(255, 255, 255, 0.7); margin-top: 3px; }
.room-status-bar { height: 7px; border-radius: 4px; background: rgba(255, 255, 255, 0.16); overflow: hidden; }
.room-status-fill { height: 100%; width: 100%; border-radius: 4px; background: #8fd08a; transform-origin: left center; }
.room-status-row.is-bad .room-status-fill { background: #f0a23c; }
.room-status-row.is-bad .room-status-word { color: #f6c07a; }
.room-status-note { font-size: 12px; color: rgba(255, 255, 255, 0.6); margin-top: 2px; }
.room-status-temp { display: grid; grid-template-columns: 46px 1fr; column-gap: 10px; align-items: baseline; margin: 2px 0 7px; padding-top: 8px; border-top: 1px solid rgba(255, 255, 255, 0.12); }
.room-status-temp b { font-weight: 600; }
.room-status-temp span { font-size: 12px; color: rgba(255, 255, 255, 0.78); }
`;

export function createStatus(ctx) {
  // 시각을 바꿔 보는 중(?t=)과 화면 찍기에서는 수치가 멈춰 있어요.
  const frozen = ctx.params?.capture === true || ctx.params?.time != null;
  const hasDoc = typeof document !== 'undefined';
  const read = () => {
    try { return JSON.parse(localStorage.getItem(STORE_KEY) ?? 'null'); } catch { return null; }
  };
  const saved = frozen ? null : read();
  const state = createLife(LIFE, saved);
  const applyAway = (at, asleep) => {
    if (!Number.isFinite(at)) return;
    const seconds = Math.min(LIFE.awayMaxHours * 3600, (Date.now() - at) / 1000);
    if (seconds >= LIFE.awayMin) away(state, LIFE, seconds, asleep);
  };
  if (saved) applyAway(saved.at, !!saved.asleep);
  const lying = () => ctx.player?.resting === 'lie';
  const save = () => {
    if (frozen) return;
    try { localStorage.setItem(STORE_KEY, JSON.stringify({ ...state, at: Date.now(), asleep: lying() })); } catch { /* 저장할 수 없으면 그냥 넘어가요 */ }
  };

  // ── 화면: 「상태」 칸과 펼치는 판
  let btn = null, panel = null, rows = [], shown = false, key = '', tempText = null;
  const ui = hasDoc && ctx.params?.capture !== true && ctx.params?.hud !== false;
  if (ui) {
    const doc = document;
    if (!doc.getElementById('room-status-style')) {
      const st = doc.createElement('style');
      st.id = 'room-status-style';
      st.textContent = CSS;
      doc.head.appendChild(st);
    }
    const mount = doc.getElementById('ui') ?? doc.body;
    btn = doc.createElement('button');
    btn.type = 'button';
    btn.className = 'room-status-btn';
    btn.setAttribute('aria-label', '상태 보기');
    btn.setAttribute('aria-expanded', 'false');
    btn.append(doc.createTextNode('상태'));
    const dot = doc.createElement('span');
    dot.className = 'room-status-dot';
    btn.append(dot);
    panel = doc.createElement('div');
    panel.className = 'room-status-panel';
    panel.hidden = true;
    panel.setAttribute('role', 'status');
    for (const d of describe(state)) {
      const row = doc.createElement('div');
      row.className = 'room-status-row';
      const name = doc.createElement('div');
      name.className = 'room-status-name';
      name.textContent = d.name;
      const bar = doc.createElement('div');
      bar.className = 'room-status-bar';
      const fill = doc.createElement('div');
      fill.className = 'room-status-fill';
      bar.append(fill);
      const word = doc.createElement('div');
      word.className = 'room-status-word';
      row.append(name, bar, word);
      panel.append(row);
      rows.push({ row, fill, word });
    }
    // 방 온도(보일러·에어컨·창에 따라 바뀌어요. src/furniture/climate.js)
    const tempRow = doc.createElement('div');
    tempRow.className = 'room-status-temp';
    const tempName = doc.createElement('b');
    tempName.textContent = '방 온도';
    tempText = doc.createElement('span');
    tempRow.append(tempName, tempText);
    panel.append(tempRow);
    if (frozen) {
      const note = doc.createElement('div');
      note.className = 'room-status-note';
      note.textContent = '시각을 바꿔 보는 중이라 수치가 멈춰 있어요';
      panel.append(note);
    }
    mount.append(btn, panel);
    btn.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); ctx.hud?.noteInput?.(); toggle(); });
    for (const type of ['pointerdown', 'pointerup', 'click', 'touchstart']) panel.addEventListener(type, (e) => e.stopPropagation());
    window.addEventListener('keydown', (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.repeat || e.code !== 'KeyV') return;
      const t = doc.activeElement;
      if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return; // 글을 쓰는 중
      if (ctx.laptop?.ui?.debug?.().open) return; // 노트북 화면이 떠 있는 동안
      toggle();
    });
  }
  function refresh() {
    if (!btn) return;
    const list = describe(state);
    const c = shown && ctx.climate ? ctx.climate.describe() : null;
    const k = list.map((d) => `${Math.round(d.level * 100)}${d.word}${d.bad ? 1 : 0}`).join('|') + (shown ? 1 : 0) + (c ? `${c.text}${c.word}${c.outside}` : '');
    if (k === key) return;
    key = k;
    if (c && tempText) tempText.textContent = `${c.text} · ${c.word} (바깥 ${c.outside})`;
    btn.classList.toggle('is-bad', list.some((d) => d.bad));
    list.forEach((d, i) => {
      rows[i].row.classList.toggle('is-bad', d.bad);
      rows[i].fill.style.transform = `scaleX(${Math.max(0.02, d.level).toFixed(3)})`;
      rows[i].word.textContent = d.word;
    });
  }
  function toggle(on = !shown) {
    if (!btn) return;
    shown = !!on;
    panel.hidden = !shown;
    btn.classList.toggle('is-on', shown);
    btn.setAttribute('aria-expanded', String(shown));
    refresh();
  }
  refresh();

  // ── 시간 흐름: 화면을 보는 동안은 프레임마다, 가려진 동안은 돌아올 때 한꺼번에
  let last = hasDoc ? performance.now() : 0, saveIn = LIFE.saveEvery, refreshIn = 0, hiddenAt = null, hiddenAsleep = false;
  if (!frozen && hasDoc) {
    const onHide = () => { if (hiddenAt !== null) return; hiddenAsleep = lying(); save(); hiddenAt = Date.now(); };
    const onShow = () => {
      if (hiddenAt === null) return;
      applyAway(hiddenAt, hiddenAsleep);
      hiddenAt = null;
      last = performance.now();
      save();
      refresh();
    };
    document.addEventListener('visibilitychange', () => (document.hidden ? onHide() : onShow()));
    window.addEventListener('pagehide', onHide);
    window.addEventListener('pageshow', onShow);
    ctx.onUpdate(() => {
      if (document.hidden) return;
      const t = performance.now(), seconds = Math.min(5, Math.max(0, (t - last) / 1000));
      last = t;
      tick(state, LIFE, seconds, ctx.player?.activity ?? {});
      saveIn -= seconds;
      if (saveIn <= 0) { saveIn = LIFE.saveEvery; save(); }
      refreshIn -= seconds;
      if (refreshIn <= 0) { refreshIn = 1; refresh(); }
    });
  }

  return {
    /** 지금 수치(복사본) */
    state: () => ({ ...state }),
    describe: () => describe(state),
    /** 걸음 빠르기에 곱할 값(1이면 그대로) */
    speed: () => (frozen ? 1 : slowFactor(state, LIFE)),
    canRun: () => frozen || canRun(state),
    /** 먹어요('fridge' | 'rice'). 먹었으면 true. 화면 아래에 한 줄 알려요. */
    eat(kind) {
      const ok = eat(state, LIFE, kind);
      ctx.hud?.toast?.(ok ? EAT_TEXT[kind] ?? '먹었어요' : '배가 불러요');
      if (ok) { save(); refresh(); }
      return ok;
    },
    /** 시험용: 수치를 바로 바꿔요. */
    set(values) { Object.assign(state, values); refresh(); },
    toggle,
    get shown() { return shown; },
    frozen,
  };
}
