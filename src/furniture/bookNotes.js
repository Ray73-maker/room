// 책에 한 필기를 담아 두는 곳이에요. 필기는 이 기기 안(브라우저 저장소)에만 저장해요.
// 저장소에 보내지 않으니, 다른 사람이 주소를 열면 빈 노트가 보여요.
//
// 한 획 = { c: 색 번호, p: [x, y, k, x, y, k, ...] }
//   x, y는 쪽 왼쪽 위에서 잰 자리를 0~10000 정수로 적은 것(쪽 폭·높이에 대한 비율 × 10000)
//   k는 그 점의 굵기 배율 × 100 (펜을 세게 누를수록 굵어요)

export const PEN_COLORS = ['#1c1d22', '#1f4fb5', '#c8322f']; // 검정, 파랑, 빨강
export const PEN_COLOR_NAMES = ['검정', '파랑', '빨강'];
export const PEN_WIDTH = 0.0034; // 쪽 폭에 대한 비율(약 0.7 mm)
export const ERASER_RADIUS = 0.022; // 지우개가 닿는 반지름(쪽 폭에 대한 비율)
const Q = 10000;
const PREFIX = 'room-notes-v1:';

export function makeStroke(color = 0) {
  return { c: color, p: [] };
}

/** 획에 점 하나를 더해요. 바로 앞 점과 너무 가까우면 건너뛰고 false를 돌려줘요. */
export function pushPoint(stroke, x, y, k = 1) {
  const p = stroke.p;
  const qx = Math.round(clamp01(x) * Q), qy = Math.round(clamp01(y) * Q), qk = Math.round(Math.max(0.2, Math.min(2, k)) * 100);
  const n = p.length;
  if (n >= 3 && Math.abs(p[n - 3] - qx) + Math.abs(p[n - 2] - qy) < 6) return false;
  p.push(qx, qy, qk);
  return true;
}

/** 쪽의 (x, y)에서 반지름 r 안에 지나가는 획인지 봐요(x, y, r은 0~1 비율). aspect = 쪽 높이 / 폭 */
export function strokeNear(stroke, x, y, r, aspect = 1) {
  const p = stroke.p;
  const px = x * Q, py = y * Q * aspect, rr = r * Q;
  for (let i = 0; i < p.length; i += 3) {
    const ax = p[i], ay = p[i + 1] * aspect;
    if (i + 3 >= p.length) {
      if (Math.hypot(ax - px, ay - py) <= rr) return true;
      break;
    }
    const bx = p[i + 3], by = p[i + 4] * aspect;
    const dx = bx - ax, dy = by - ay;
    const len2 = dx * dx + dy * dy;
    const t = len2 > 0 ? Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / len2)) : 0;
    if (Math.hypot(ax + t * dx - px, ay + t * dy - py) <= rr) return true;
  }
  return false;
}

/**
 * 책마다의 필기 모음. storage는 localStorage 같은 것(getItem, setItem)이에요. 없으면 기억만 하고 저장하지 않아요.
 */
export function createNotes(storage) {
  const books = new Map(); // 책 이름 → { 쪽 번호: [획, ...] }

  function book(id) {
    let pages = books.get(id);
    if (!pages) {
      pages = {};
      try {
        const text = storage?.getItem(PREFIX + id);
        const data = text ? JSON.parse(text) : null;
        if (data && typeof data.pages === 'object') {
          for (const [k, list] of Object.entries(data.pages)) {
            if (Array.isArray(list)) pages[k] = list.filter((s) => s && Array.isArray(s.p) && s.p.length >= 3);
          }
        }
      } catch {
        // 저장된 것이 깨졌거나 저장소를 못 쓰면 빈 노트로 시작해요.
      }
      books.set(id, pages);
    }
    return pages;
  }

  return {
    /** 그 쪽의 획들(고치면 그대로 반영돼요) */
    strokes(id, page) {
      const pages = book(id);
      return (pages[page] ??= []);
    },
    add(id, page, stroke) {
      this.strokes(id, page).push(stroke);
    },
    /** 획 하나를 빼요(되돌리기). 뺐으면 true */
    remove(id, page, stroke) {
      const list = this.strokes(id, page);
      const i = list.lastIndexOf(stroke);
      if (i < 0) return false;
      list.splice(i, 1);
      return true;
    },
    /** (x, y) 둘레 반지름 r 안을 지나는 획을 지우고, 지운 것들을 [{ index, stroke }]로 돌려줘요. */
    eraseAt(id, page, x, y, r, aspect = 1) {
      const list = this.strokes(id, page);
      const removed = [];
      for (let i = list.length - 1; i >= 0; i--) {
        if (strokeNear(list[i], x, y, r, aspect)) removed.push({ index: i, stroke: list.splice(i, 1)[0] });
      }
      return removed.reverse();
    },
    /** eraseAt으로 지운 것을 제자리에 되돌려요. */
    restore(id, page, removed) {
      const list = this.strokes(id, page);
      for (const { index, stroke } of removed) list.splice(Math.min(index, list.length), 0, stroke);
    },
    /** 저장해요. 저장하지 못했으면 false(저장 공간이 모자라거나 저장소를 못 쓸 때) */
    save(id) {
      if (!storage) return false;
      const pages = book(id);
      const kept = {};
      for (const [k, list] of Object.entries(pages)) if (list.length) kept[k] = list;
      try {
        if (Object.keys(kept).length) storage.setItem(PREFIX + id, JSON.stringify({ v: 1, pages: kept }));
        else storage.removeItem?.(PREFIX + id);
        return true;
      } catch {
        return false;
      }
    },
    /** 필기가 있는 쪽 번호들(작은 것부터). 노트북의 책 스캐너·책 → 문서 변환이 써요. */
    pagesWithNotes(id) {
      return Object.entries(book(id)).filter(([, list]) => list.length).map(([k]) => Number(k)).sort((a, b) => a - b);
    },
    /** 그 책에 필기가 있는 쪽 수(시험용) */
    count(id) {
      return Object.values(book(id)).reduce((n, list) => n + list.length, 0);
    },
  };
}

/** 쓸 수 있는 브라우저 저장소. 사생활 보호 창처럼 못 쓰면 null이에요. */
export function deviceStorage() {
  try {
    const s = globalThis.localStorage;
    if (!s) return null;
    const k = PREFIX + '__test';
    s.setItem(k, '1');
    s.removeItem(k);
    return s;
  } catch {
    return null;
  }
}

function clamp01(v) {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}
