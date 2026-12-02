// 책장: 두 칸짜리 열린 책장. 지금은 비어 있어요.
import { Group } from 'three';
import { box } from '../world/util.js';

export function create(ctx) {
  const s = ctx.layout.FURNITURE.bookshelf;
  const m = ctx.materials.get('furnitureWhite');
  const t = 0.018, mid = (s.z0 + s.z1) / 2;
  const g = new Group();
  g.name = s.name;
  for (const z of [s.z0, mid - t / 2, s.z1 - t]) box(g, s.x0, s.x1, 0, s.h, z, z + t, m);
  box(g, s.x1 - 0.008, s.x1, 0, s.h, s.z0, s.z1, m);
  const gap = (s.h - 0.06 - t) / 5;
  for (let i = 0; i <= 5; i++) {
    const y = 0.06 + i * gap;
    box(g, s.x0 + 0.002, s.x1 - 0.008, y, y + t, s.z0 + t, mid - t / 2, m);
    box(g, s.x0 + 0.002, s.x1 - 0.008, y, y + t, mid + t / 2, s.z1 - t, m);
  }
  return { object3d: g };
}
