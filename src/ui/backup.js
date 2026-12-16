// 이 기기에 저장한 것을 파일 하나로 내보내고 가져와요(2026-12-16, 점검 문제 4).
// 사파리는 7일 넘게 열지 않은 사이트의 저장을 지울 수 있어서, 필기·노트북 문서·생활 수치가 사라질 수 있어요.
// 내보낸 파일은 사용자의 기기에만 생기고 어디로도 보내지 않아요. three 없이 시험할 수 있어요.

export const BACKUP_KIND = 'room-backup';
export const PENDING_KEY = 'room-import-pending'; // 가져올 것을 잠깐 담아 두는 이름(다시 열 때 풀어요)
export const LAST_KEY = 'room-backup-last'; // 마지막으로 내보낸 날

/** 방이 저장하는 이름인지: 필기(room-notes-v1:…), 노트북, 책 자리, 마지막 자리, 생활 수치, 건조대 자리, 배 자리(room-boats) */
export const isRoomKey = (k) => /^room[-.]/.test(k) && k !== PENDING_KEY;

const keysOf = (storage) => {
  const out = [];
  for (let i = 0; i < storage.length; i++) {
    const k = storage.key(i);
    if (k != null && isRoomKey(k)) out.push(k);
  }
  return out.sort();
};

/** 저장된 것을 모두 모아요. */
export function collect(storage, now = new Date()) {
  const items = {};
  for (const k of keysOf(storage)) {
    const v = storage.getItem(k);
    if (typeof v === 'string') items[k] = v;
  }
  return { kind: BACKUP_KIND, version: 1, savedAt: now.toISOString(), items };
}

/** 내보낸 글(JSON)을 읽어 확인해요. 쓸 수 없으면 null이에요. */
export function parseBackup(text) {
  let data;
  try { data = JSON.parse(text); } catch { return null; }
  if (!data || data.kind !== BACKUP_KIND || !data.items || typeof data.items !== 'object') return null;
  const items = {};
  for (const [k, v] of Object.entries(data.items)) if (isRoomKey(k) && typeof v === 'string') items[k] = v;
  return { kind: BACKUP_KIND, version: 1, savedAt: typeof data.savedAt === 'string' ? data.savedAt : '', items };
}

/** 지금 저장된 것을 지우고 data의 것으로 바꿔요. 넣은 개수를 돌려줘요. */
export function restore(storage, data) {
  for (const k of keysOf(storage)) storage.removeItem(k);
  let n = 0;
  for (const [k, v] of Object.entries(data.items)) {
    storage.setItem(k, v);
    n++;
  }
  return n;
}

/**
 * 가져오기는 두 걸음이에요: 고른 파일을 PENDING_KEY에 담고 화면을 다시 열면, 방이 저장값을 읽기 전에 풀어요.
 * (열려 있는 방은 나갈 때 제 값을 다시 적어서, 바로 바꿔 쓰면 가져온 것이 덮여요.)
 */
export function stagePending(storage, data) {
  storage.setItem(PENDING_KEY, JSON.stringify(data));
}

/** 시작할 때 한 번: 담아 둔 것이 있으면 풀어요. 넣은 개수(없으면 0)를 돌려줘요. */
export function applyPending(storage) {
  let text = null;
  try { text = storage.getItem(PENDING_KEY); } catch { return 0; }
  if (!text) return 0;
  try { storage.removeItem(PENDING_KEY); } catch { /* 그냥 넘어가요 */ }
  const data = parseBackup(text);
  if (!data) return 0;
  try { return restore(storage, data); } catch { return 0; }
}

/** 파일 이름: 방3D-저장-2026-12-16.json */
export const backupFileName = (now = new Date()) => {
  const p = (n) => String(n).padStart(2, '0');
  return `방3D-저장-${now.getFullYear()}-${p(now.getMonth() + 1)}-${p(now.getDate())}.json`;
};

/** 모은 것의 요약(필기한 책 수, 문서 수 같은 것은 화면 쪽에서 세요). */
export const backupSize = (data) => Object.values(data.items).reduce((s, v) => s + v.length, 0);
