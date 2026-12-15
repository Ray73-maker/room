// 노트북의 문서와 파일(2026-12-15, 사용자 요청). 그 기기 안(localStorage)에만 저장하고 저장소나 다른 곳으로 보내지 않아요.
// - 문서: 손글씨 문서(kind 'hand', 책 안쪽처럼 줄 노트에 필기하고 쪽을 넘겨요)와 오피스 문서(kind 'office', 자판으로 써요).
// - 파일: 문서 여러 개를 묶어 두는 꾸러미예요(사용자가 정함). 「빈파일」은 처음부터 있는 빈 파일이에요.
// 손글씨 획은 책 필기와 같은 꼴이에요(src/furniture/bookNotes.js의 makeStroke·pushPoint): { c: 색 번호, p: [x, y, 굵기, ...] }.

const KEY = 'room-laptop-v1';
export const FIXED_FILE = { id: 'empty', name: '빈파일' };
export const HAND_ASPECT = 1.3; // 새 손글씨 문서 쪽의 세로/가로(책장 책과 비슷하게)

export function createLaptopStore(storage, now = () => Date.now()) {
  let data = load();

  function blank() {
    return { v: 1, seq: 0, files: [{ ...FIXED_FILE, fixed: true }], docs: [], settings: { wallpaper: 0, bright: 1, seconds: false } };
  }
  function load() {
    try {
      const text = storage?.getItem(KEY);
      const d = text ? JSON.parse(text) : null;
      if (d && d.v === 1 && Array.isArray(d.files) && Array.isArray(d.docs)) {
        const b = blank();
        if (!d.files.some((f) => f.id === FIXED_FILE.id)) d.files.unshift(b.files[0]);
        d.settings = { ...b.settings, ...(d.settings || {}) };
        d.seq = Number.isFinite(d.seq) ? d.seq : d.docs.length + d.files.length;
        d.docs = d.docs.filter((x) => x && (x.kind === 'hand' || x.kind === 'office'));
        return d;
      }
    } catch {
      // 깨졌거나 저장소를 못 쓰면 새로 시작해요.
    }
    return blank();
  }
  const nextId = (p) => `${p}${++data.seq}`;
  const numbered = (base, list) => {
    let n = 1;
    const names = new Set(list);
    while (names.has(`${base} ${n}`)) n++;
    return `${base} ${n}`;
  };
  const fileOk = (id) => id === null || data.files.some((f) => f.id === id);

  const api = {
    files: () => data.files.slice(),
    file: (id) => data.files.find((f) => f.id === id) ?? null,
    /** 그 파일에 든 문서들(fileId가 null이면 바탕화면에 놓인 문서). 새로 고친 것이 앞에 와요. */
    docs(fileId = null) {
      return data.docs.filter((d) => (d.file ?? null) === fileId).sort((a, b) => b.t - a.t);
    },
    allDocs: (kind = null) => data.docs.filter((d) => !kind || d.kind === kind).sort((a, b) => b.t - a.t),
    doc: (id) => data.docs.find((d) => d.id === id) ?? null,
    newHand({ title = null, file = null, pages = null, aspect = HAND_ASPECT, from = null } = {}) {
      const d = {
        id: nextId('d'), kind: 'hand', t: now(), file: fileOk(file) ? file : null, aspect,
        title: title || numbered('새 문서', data.docs.map((x) => x.title)),
        pages: pages && pages.length ? pages : [[]],
      };
      if (from) d.from = from;
      data.docs.push(d);
      api.save();
      return d;
    },
    newOffice({ title = null, file = null, text = '' } = {}) {
      const d = { id: nextId('d'), kind: 'office', t: now(), file: fileOk(file) ? file : null, title: title || numbered('오피스 문서', data.docs.map((x) => x.title)), text };
      data.docs.push(d);
      api.save();
      return d;
    },
    newFile(name = null) {
      const f = { id: nextId('f'), name: name || numbered('새 파일', data.files.map((x) => x.name)) };
      data.files.push(f);
      api.save();
      return f;
    },
    /** 문서를 고쳤다고 알려요(고친 시각을 새로 하고 저장해요). */
    touch(doc) {
      if (doc) doc.t = now();
      return api.save();
    },
    rename(id, name) {
      const clean = String(name ?? '').trim().slice(0, 40);
      if (!clean) return false;
      const target = api.doc(id) ?? api.file(id);
      if (!target) return false;
      if ('kind' in target) target.title = clean;
      else target.name = clean;
      return api.save();
    },
    move(docId, fileId) {
      const d = api.doc(docId);
      if (!d || !fileOk(fileId)) return false;
      d.file = fileId;
      return api.save();
    },
    removeDoc(id) {
      const i = data.docs.findIndex((d) => d.id === id);
      if (i < 0) return false;
      data.docs.splice(i, 1);
      return api.save();
    },
    /** 파일을 지워요. 든 문서는 지우지 않고 바탕화면으로 꺼내요. 「빈파일」은 지우지 못해요. */
    removeFile(id) {
      const f = api.file(id);
      if (!f || f.fixed) return false;
      for (const d of data.docs) if (d.file === id) d.file = null;
      data.files.splice(data.files.indexOf(f), 1);
      return api.save();
    },
    settings: () => data.settings,
    setSetting(k, v) {
      data.settings[k] = v;
      return api.save();
    },
    /** 문서와 파일을 모두 지워요(설정의 「모두 지우기」). */
    clear() {
      const s = data.settings;
      data = blank();
      data.settings = s;
      return api.save();
    },
    /** 저장해요. 저장하지 못했으면 false(공간이 모자라거나 저장소를 못 쓸 때) */
    save() {
      if (!storage) return false;
      try {
        storage.setItem(KEY, JSON.stringify(data));
        return true;
      } catch {
        return false;
      }
    },
    /** 저장한 크기(글자 수, 설정 화면에 보여 줘요) */
    size: () => JSON.stringify(data).length,
  };
  return api;
}

/** 책 필기(쪽 번호 → 획들)를 손글씨 문서의 쪽들로 바꿔요(「책 → 문서 변환」·「책 스캐너」). 빈 쪽은 건너뛰어요. */
export function notesToPages(notes, bookId, pageNumbers) {
  const pages = [];
  for (const n of pageNumbers) {
    const list = notes.strokes(bookId, n);
    if (list.length) pages.push(list.map((s) => ({ c: s.c, p: s.p.slice() })));
  }
  return pages;
}
