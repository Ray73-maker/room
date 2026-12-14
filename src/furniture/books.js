// 책장에 꽂힌 책. 사용자가 정한 책만 꽂아요(2026-12-14, CLAUDE.md 31번).
// 어느 칸에 어떤 책을 꽂을지와 책 크기는 src/layout.js(FURNITURE.bookshelf.books, BOOKS)에 있어요.
// 책등을 누르면 꺼내서 손에 들고, 펴서 넘기고 필기할 수 있어요(src/furniture/bookHold.js).
// 겉모습은 src/furniture/bookArt.js가 코드로 그려요.
import { BoxGeometry, Group, Mesh } from 'three';
import { createArt } from './bookArt.js';
import { createBookHolder } from './bookHold.js';

export function create(ctx) {
  const L = ctx.layout;
  const s = L.FURNITURE.bookshelf;
  if (!s.books?.length || !L.BOOKS) return null;
  const t = 0.018, mid = (s.z0 + s.z1) / 2, gap = (s.h - 0.06 - t) / 5;
  const art = createArt(ctx);
  const top = new Group();
  top.name = '책';
  const shelf = new Group();
  top.add(shelf);
  const slots = new Map();
  for (const spot of s.books) {
    const floor = 0.06 + spot.row * gap + t;
    let z = (spot.col === 0 ? s.z0 + t : mid + t / 2) + 0.006;
    for (const id of spot.ids) {
      const b = L.BOOKS[id];
      if (!b) continue;
      const mesh = new Mesh(new BoxGeometry(b.w, b.h, b.d), art.shelfMaterials(b));
      mesh.name = id;
      // 책등이 책장 앞(서쪽, -x)을 보고, 앞표지가 남쪽(+z)을 봐요.
      mesh.position.set(s.x0 + 0.014 + b.w / 2, floor + b.h / 2, z + b.d / 2);
      mesh.castShadow = mesh.receiveShadow = true;
      mesh.userData.static = true;
      shelf.add(mesh);
      slots.set(id, mesh);
      z += b.d + 0.0012;
    }
  }

  const holder = createBookHolder(ctx, { art, books: L.BOOKS, slots });
  top.add(holder.root);
  // 책을 꺼내면 꽂혀 있던 책은 보이지 않게 되지만(재질만 숨김) 누를 수는 있어서, 그 자리를 눌러 다시 꽂아요.
  for (const [id, mesh] of slots) {
    ctx.interact.add(mesh, { id: `book-${id}`, label: () => holder.shelfLabel(id), onUse: () => holder.shelfUse(id) });
  }
  ctx.books = holder.api;
  return { object3d: top };
}
