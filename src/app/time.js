// 방 안의 시계예요. 아무 값도 주지 않으면 실제 지금 시각을 따라가요(사용자가 정함).
//
//   time.now()            지금(방 안의 시각)을 Date로 돌려줘요
//   time.set(date)        시각을 건너뛰어요. 이때부터는 실제 시계를 따라가지 않아요
//   time.speed            배속(기본 1). 0이면 멈춰요
//   time.update(dt)       매 프레임 불러요. dt는 실제로 흐른 초
//   time.onJump(fn)       시각이 뚝 끊겨 바뀌었을 때 불려요
//   time.isReal           실제 시계를 따라가는 중이면 true

import { kstParts } from '../sun.js';

/** 실제 시계가 이만큼(밀리초) 넘게 건너뛰면 시각이 끊긴 것으로 봐요(화면을 껐다 켰을 때 등). */
const REAL_JUMP_MS = 30000;

/**
 * @param {{start?: Date|null, speed?: number, clock?: () => number}} options
 *   start가 없고 speed가 1이면 실제 시계를 따라가요. clock은 시험할 때 바꿔 끼우는 시계예요.
 */
export function createTime({ start = null, speed = 1, clock = () => Date.now() } = {}) {
  let isReal = start == null && speed === 1;
  let simMs = start ? start.getTime() : clock();
  let rate = speed;
  let lastRealMs = clock();
  const jumpListeners = new Set();

  const emitJump = () => {
    const d = new Date(isReal ? clock() : simMs);
    for (const fn of [...jumpListeners]) fn(d);
  };

  return {
    now() {
      return new Date(isReal ? clock() : simMs);
    },

    set(date) {
      simMs = date.getTime();
      isReal = false;
      emitJump();
    },

    /** 다시 실제 시계를 따라가요. */
    followReal() {
      isReal = true;
      rate = 1;
      lastRealMs = clock();
      emitJump();
    },

    get speed() {
      return rate;
    },
    set speed(value) {
      const next = Number.isFinite(value) ? value : 1;
      if (next === rate) return;
      // 배속을 바꾸면 그 순간의 시각에서 이어 가요.
      if (isReal) {
        simMs = clock();
        isReal = false;
      }
      rate = next;
    },

    get isReal() {
      return isReal;
    },

    update(realDtSeconds) {
      if (isReal) {
        const nowMs = clock();
        if (Math.abs(nowMs - lastRealMs) > REAL_JUMP_MS) emitJump();
        lastRealMs = nowMs;
        return;
      }
      if (rate !== 0 && realDtSeconds > 0) simMs += realDtSeconds * rate * 1000;
    },

    onJump(fn) {
      jumpListeners.add(fn);
      return () => jumpListeners.delete(fn);
    },
  };
}

const pad = (n) => String(n).padStart(2, '0');

/** 화면에 보여 줄 시각. 예: '오후 4:45' (사용자가 정함: 오전·오후로 말해요) */
export function formatClock(date, withSeconds = false) {
  const p = kstParts(date);
  const half = p.hour < 12 ? '오전' : '오후';
  const h12 = p.hour % 12 === 0 ? 12 : p.hour % 12;
  return `${half} ${h12}:${pad(p.minute)}${withSeconds ? ':' + pad(p.second) : ''}`;
}

/** 화면에 보여 줄 날짜. 예: '2026년 12월 2일' */
export function formatDate(date) {
  const p = kstParts(date);
  return `${p.year}년 ${p.month}월 ${p.day}일`;
}

/** 한국 표준시 기준의 ISO 꼴 문자열. 예: '2026-12-02T16:45' (주소의 t 값과 같은 꼴이에요) */
export function kstIso(date, withSeconds = false) {
  const p = kstParts(date);
  const base = `${p.year}-${pad(p.month)}-${pad(p.day)}T${pad(p.hour)}:${pad(p.minute)}`;
  return withSeconds ? `${base}:${pad(p.second)}` : base;
}
