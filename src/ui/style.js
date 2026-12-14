// 화면 위 글(HUD)의 모양이에요. index.html을 건드리지 않고 여기서 스타일을 넣어요.
// 밝은 벽 앞에서도 어두운 밤 화면에서도 읽히도록, 흰 글씨 뒤에 반투명한 어두운 바탕을 깔아요.

const STYLE_ID = 'room-hud-style';

const CSS = `
.room-hud {
  position: absolute;
  inset: 0;
  z-index: 5;
  overflow: hidden;
  pointer-events: none;
  -webkit-user-select: none;
  user-select: none;
  -webkit-touch-callout: none;
  font-family: -apple-system, BlinkMacSystemFont, 'Apple SD Gothic Neo', 'Pretendard', 'Noto Sans KR',
    'Malgun Gothic', system-ui, sans-serif;
  font-size: 15px;
  line-height: 1.45;
  color: rgba(255, 255, 255, 0.94);
  word-break: keep-all;
  --room-hud-bg: rgba(22, 22, 24, 0.56);
  --room-hud-left: max(14px, env(safe-area-inset-left, 0px));
  --room-hud-right: max(14px, env(safe-area-inset-right, 0px));
  --room-hud-top: max(12px, env(safe-area-inset-top, 0px));
  --room-hud-bottom: max(22px, env(safe-area-inset-bottom, 0px));
}
.room-hud[hidden] {
  display: none;
}
.room-hud-pill {
  background: var(--room-hud-bg);
  border-radius: 999px;
  box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.07);
}

/* 시계: 왼쪽 위 구석에 작게 */
.room-hud-clock {
  position: absolute;
  top: var(--room-hud-top);
  left: var(--room-hud-left);
  max-width: calc(100% - var(--room-hud-left) - var(--room-hud-right));
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 4px;
  font-size: 13px;
  font-variant-numeric: tabular-nums;
}
.room-hud-clock-text {
  padding: 4px 11px;
  background: rgba(22, 22, 24, 0.42);
  color: rgba(255, 255, 255, 0.88);
}
.room-hud-clock-note {
  padding: 2px 11px;
  font-size: 11.5px;
  background: rgba(22, 22, 24, 0.32);
  color: rgba(255, 255, 255, 0.72);
}
.room-hud-clock-note:empty {
  display: none;
}

/* 조준점: 마우스를 붙잡고 있을 때만 */
.room-hud-crosshair {
  position: absolute;
  left: 50%;
  top: 50%;
  width: 5px;
  height: 5px;
  margin: -2.5px 0 0 -2.5px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.9);
  box-shadow: 0 0 0 1.5px rgba(0, 0, 0, 0.4);
  opacity: 0;
  transition: opacity 0.15s ease;
}
.room-hud-crosshair.is-on {
  opacity: 1;
}

/* 쓸 수 있는 물건의 이름표: 조준점 바로 아래 */
.room-hud-prompt {
  position: absolute;
  left: 50%;
  top: calc(50% + 22px);
  transform: translateX(-50%);
  max-width: 80%;
  padding: 4px 12px;
  font-size: 14px;
  white-space: nowrap;
  opacity: 0;
  transition: opacity 0.12s ease;
}
.room-hud-prompt.is-on {
  opacity: 1;
}

/* 손에 든 물건의 버튼 줄(책 펴기, 필기 등) */
.room-hud-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
}
.room-hud-actions:empty {
  display: none;
}
.room-hud-action {
  pointer-events: auto;
  appearance: none;
  -webkit-appearance: none;
  border: 0;
  color: rgba(255, 255, 255, 0.95);
  font: inherit;
  font-size: 15px;
  min-height: 40px;
  padding: 8px 16px;
  display: inline-flex;
  align-items: center;
  gap: 7px;
  cursor: pointer;
  touch-action: manipulation;
  -webkit-user-select: none;
  user-select: none;
}
.room-hud-action.is-active {
  background: rgba(255, 255, 255, 0.9);
  color: #1b1d22;
}
.room-hud-action:disabled {
  opacity: 0.4;
  cursor: default;
}
.room-hud-action-dot {
  width: 11px;
  height: 11px;
  border-radius: 50%;
  box-shadow: 0 0 0 1.5px rgba(255, 255, 255, 0.85);
}

/* 아래 가운데: 알림과 처음 안내 */
.room-hud-bottom {
  position: absolute;
  left: var(--room-hud-left);
  right: var(--room-hud-right);
  bottom: var(--room-hud-bottom);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  text-align: center;
}
.room-hud-toast,
.room-hud-hint {
  max-width: min(100%, 720px);
  padding: 8px 18px;
  border-radius: 20px;
  opacity: 0;
  transition: opacity 0.35s ease;
}
.room-hud-toast.is-on,
.room-hud-hint.is-on {
  opacity: 1;
}
.room-hud-toast {
  white-space: pre-line; /* 여러 알림을 줄을 바꿔 한 번에 보여요 */
}
.room-hud-toast:empty {
  display: none;
}
.room-hud-hint {
  font-size: 14.5px;
  color: rgba(255, 255, 255, 0.9);
  transition-duration: 0.6s;
}
.room-hud-hint[hidden] {
  display: none;
}

/* 걷는 손잡이(터치) */
.room-hud-stick {
  position: absolute;
  left: 0;
  top: 0;
  width: 0;
  height: 0;
  opacity: 0;
  transition: opacity 0.14s ease;
  will-change: transform, opacity;
}
.room-hud-stick.is-on {
  opacity: 1;
}
.room-hud-stick-base,
.room-hud-stick-knob {
  position: absolute;
  left: 0;
  top: 0;
  border-radius: 50%;
  box-sizing: border-box;
}
.room-hud-stick-base {
  background: rgba(22, 22, 24, 0.2);
  border: 1.5px solid rgba(255, 255, 255, 0.5);
  box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.22);
}
.room-hud-stick-knob {
  width: 46px;
  height: 46px;
  margin: -23px 0 0 -23px;
  background: rgba(255, 255, 255, 0.78);
  box-shadow: 0 1px 5px rgba(0, 0, 0, 0.4);
  will-change: transform;
}

/* 터치 화면: 왼쪽 아래 이동 막대와 오른쪽 아래 버튼을 피해서 안내와 알림을 놓아요. */
@media (pointer: coarse) {
  .room-hud-bottom {
    left: calc(var(--room-hud-left) + 190px);
    right: calc(var(--room-hud-right) + 100px);
  }
}

@media (max-width: 520px) {
  .room-hud {
    font-size: 14px;
  }
  .room-hud-hint {
    font-size: 13.5px;
  }
}
`;

/** 스타일을 문서에 한 번만 넣어요. */
export function injectHudStyle(doc = document) {
  if (doc.getElementById(STYLE_ID)) return;
  const style = doc.createElement('style');
  style.id = STYLE_ID;
  style.textContent = CSS;
  doc.head.appendChild(style);
}
