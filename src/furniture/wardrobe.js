// 옷장: 흰 두 짝 문. 앞면이 서쪽(방 안)을 봐요.
import { Group } from 'three';
import { box } from '../world/util.js';

export function create(ctx) {
  const w = ctx.layout.FURNITURE.wardrobe;
  const m = ctx.materials.get('furnitureWhite');
  const metal = ctx.materials.get('metalHandle');
  const zm = (w.z0 + w.z1) / 2;
  const g = new Group();
  g.name = w.name;
  box(g, w.x0 + 0.02, w.x1, 0.07, w.h, w.z0, w.z1, m);
  box(g, w.x0 + 0.05, w.x1, 0, 0.07, w.z0 + 0.01, w.z1 - 0.01, m);
  box(g, w.x0, w.x0 + 0.02, 0.08, w.h - 0.004, w.z0 + 0.003, zm - 0.0015, m);
  box(g, w.x0, w.x0 + 0.02, 0.08, w.h - 0.004, zm + 0.0015, w.z1 - 0.003, m);
  box(g, w.x0 - 0.02, w.x0, 0.95, 1.2, zm - 0.045, zm - 0.03, metal);
  box(g, w.x0 - 0.02, w.x0, 0.95, 1.2, zm + 0.03, zm + 0.045, metal);
  return { object3d: g };
}
