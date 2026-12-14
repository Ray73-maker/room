// 책장에 꽂힌 책. 사용자가 정한 책만 꽂아요(2026-12-14, CLAUDE.md 31번).
// 어느 칸에 어떤 책을 꽂을지와 책 크기는 src/layout.js(FURNITURE.bookshelf.books, BOOKS)에 있어요.
// 책등을 누르면 꺼내서 손에 들고, 펴서 넘기고 필기할 수 있어요(src/furniture/bookHold.js).
// 든 책은 책장 어느 칸의 빈 곳(또는 다른 책 옆)을 눌러도 그 자리에 꽂혀요(CLAUDE.md 33번). 바뀐 자리는 이 기기에만 기억해요.
// 겉모습은 src/furniture/bookArt.js가 코드로 그려요.
import { BoxGeometry, Group, Mesh, MeshBasicMaterial } from 'three';

const PLACES_KEY = 'room-book-places-v1';
const ROWS = 5;
const GAP = 0.0012; // 책 사이 틈
import { createArt } from './bookArt.js';
import { createBookHolder } from './bookHold.js';

export function create(ctx) {
  const L = ctx.layout;
  const s = L.FURNITURE.bookshelf;
  if (!s.books?.length || !L.BOOKS) return null;
  const t = 0.018, mid = (s.z0 + s.z1) / 2, gap = (s.h - 0.06 - t) / ROWS;
  const art = createArt(ctx);
  const top = new Group();
  top.name = '책';
  const shelf = new Group();
  top.add(shelf);
  const slots = new Map();
  const where = new Map(); // 책 이름 → { row, col }
  /** 칸 하나(아래에서 row번째, col 0이 북쪽)의 바닥 높이와 남북 범위 */
  const cell = (row, col) => ({
    floor: 0.06 + row * gap + t,
    zLo: (col === 0 ? s.z0 + t : mid + t / 2) + 0.006,
    zHi: (col === 0 ? mid - t / 2 : s.z1 - t) - 0.004,
  });
  const put = (mesh, b, row, col, z) => {
    // 책등이 책장 앞(서쪽, -x)을 보고, 앞표지가 남쪽(+z)을 봐요. z는 책의 북쪽 끝이에요.
    mesh.position.set(s.x0 + 0.014 + b.w / 2, cell(row, col).floor + b.h / 2, z + b.d / 2);
    mesh.updateMatrix();
    mesh.updateMatrixWorld();
    where.set(mesh.name, { row, col });
  };
  for (const spot of s.books) {
    let z = cell(spot.row, spot.col).zLo;
    for (const id of spot.ids) {
      const b = L.BOOKS[id];
      if (!b) continue;
      const mesh = new Mesh(new BoxGeometry(b.w, b.h, b.d), art.shelfMaterials(b));
      mesh.name = id;
      mesh.castShadow = mesh.receiveShadow = true;
      mesh.userData.static = true;
      put(mesh, b, spot.row, spot.col, z);
      shelf.add(mesh);
      slots.set(id, mesh);
      z += b.d + GAP;
    }
  }

  /**
   * 한 칸에서 z(북쪽 끝 기준)에 가장 가까운 빈 자리를 찾아요. 자리가 없으면 null.
   * skip은 자리를 잴 때 빼는 책(지금 옮기는 책)이에요.
   */
  function freeSpot(row, col, want, d, skip) {
    const c = cell(row, col);
    const taken = [];
    for (const [id, m] of slots) {
      const w = where.get(id);
      if (id === skip || !w || w.row !== row || w.col !== col) continue;
      const bd = L.BOOKS[id].d;
      taken.push([m.position.z - bd / 2 - GAP, m.position.z + bd / 2 + GAP]);
    }
    taken.sort((a, b) => a[0] - b[0]);
    let best = null, lo = c.zLo;
    for (const [a, b] of [...taken, [c.zHi, c.zHi]]) {
      if (a - lo >= d) {
        const z = Math.min(Math.max(want, lo), a - d);
        if (best === null || Math.abs(z - want) < Math.abs(best - want)) best = z;
      }
      lo = Math.max(lo, b);
    }
    return best;
  }

  // 이 기기에서 옮겨 둔 자리를 되살려요(자리가 맞지 않으면 원래 자리 그대로예요).
  try {
    const saved = JSON.parse(localStorage.getItem(PLACES_KEY) || '{}');
    for (const [id, p] of Object.entries(saved)) {
      const mesh = slots.get(id), b = L.BOOKS[id];
      if (!mesh || !p || !(p.row >= 0 && p.row < ROWS) || !(p.col === 0 || p.col === 1)) continue;
      const z = freeSpot(p.row, p.col, p.z, b.d, id);
      if (z !== null && Math.abs(z - p.z) < 0.002) put(mesh, b, p.row, p.col, z);
    }
  } catch { /* 저장소를 못 쓰면 원래 자리예요 */ }
  const savePlaces = () => {
    try {
      const out = {};
      for (const [id, m] of slots) {
        const w = where.get(id);
        out[id] = { row: w.row, col: w.col, z: Math.round((m.position.z - L.BOOKS[id].d / 2) * 10000) / 10000 };
      }
      localStorage.setItem(PLACES_KEY, JSON.stringify(out));
    } catch { /* 기억하지 못해도 꽂기는 돼요 */ }
  };

  const holder = createBookHolder(ctx, { art, books: L.BOOKS, slots });
  top.add(holder.root, ...holder.extras);
  // 든 책을 꽂을 수 있는지(필기 중이 아니고 손에 들었거나 펴 든 채)
  const canPlace = () => {
    const st = holder.api.state();
    return st.held && !st.onDesk && !st.writing && (st.mode === 'closed' || st.mode === 'open') ? st.held : null;
  };
  /** 든 책을 row, col 칸의 z 근처 빈 곳에 꽂아요. 빈 곳이 없으면 아무 일도 하지 않아요. */
  function placeHeld(row, col, pointZ) {
    const id = canPlace();
    if (!id) return false;
    const b = L.BOOKS[id], mesh = slots.get(id);
    const z = freeSpot(row, col, pointZ - b.d / 2, b.d, id);
    if (z === null) return false;
    put(mesh, b, row, col, z);
    savePlaces();
    ctx.invalidate?.('all');
    holder.shelfUse(id);
    return true;
  }

  // 책을 꺼내면 꽂혀 있던 책은 보이지 않게 되지만(재질만 숨김) 누를 수는 있어서, 그 자리를 눌러 다시 꽂아요.
  // 책을 든 채 다른 책을 누르면 그 옆 빈 곳에 꽂아요.
  for (const [id, mesh] of slots) {
    ctx.interact.add(mesh, {
      id: `book-${id}`,
      label: () => holder.shelfLabel(id) ?? (canPlace() && canPlace() !== id ? '여기에 꽂기' : null),
      onUse: ({ point } = {}) => {
        const held = canPlace();
        if (held && held !== id && point) {
          const w = where.get(id);
          placeHeld(w.row, w.col, point.z);
        } else holder.shelfUse(id);
      },
    });
  }
  // 칸마다 책 뒤쪽에 보이지 않는 판을 둬서, 빈 곳을 누르면 그 자리에 꽂혀요.
  const hitMat = new MeshBasicMaterial({ visible: false });
  for (let row = 0; row < ROWS; row++) {
    for (let col = 0; col < 2; col++) {
      const c = cell(row, col);
      const h = gap - t - 0.01;
      const board = new Mesh(new BoxGeometry(0.01, h, c.zHi - c.zLo), hitMat);
      board.name = `책장 칸 ${row}-${col}`;
      board.position.set(s.x0 + 0.26, c.floor + h / 2, (c.zLo + c.zHi) / 2);
      board.userData.noAO = true;
      board.userData.skipGI = true;
      shelf.add(board);
      ctx.interact.add(board, {
        id: `shelf-${row}-${col}`,
        label: ({ point } = {}) => {
          const id = canPlace();
          if (!id || !point) return null;
          return freeSpot(row, col, point.z - L.BOOKS[id].d / 2, L.BOOKS[id].d, id) === null ? null : '여기에 꽂기';
        },
        onUse: ({ point } = {}) => point && placeHeld(row, col, point.z),
      });
    }
  }
  ctx.books = holder.api;
  return { object3d: top };
}
