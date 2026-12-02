// 책상: 흰 상판과 양쪽 다리판.
import { Group } from 'three';
import { box } from '../world/util.js';

export function create(ctx) {
  const k = ctx.layout.FURNITURE.desk;
  const m = ctx.materials.get('furnitureWhite');
  const g = new Group();
  g.name = k.name;
  box(g, k.x0, k.x1, k.h - 0.028, k.h, k.z0, k.z1, m, { r: 0.004 });
  box(g, k.x0 + 0.04, k.x0 + 0.065, 0, k.h - 0.028, k.z0 + 0.04, k.z1 - 0.04, m);
  box(g, k.x1 - 0.065, k.x1 - 0.04, 0, k.h - 0.028, k.z0 + 0.04, k.z1 - 0.04, m);
  box(g, k.x0 + 0.065, k.x1 - 0.065, k.h - 0.33, k.h - 0.028, k.z0 + 0.06, k.z0 + 0.078, m);
  return { object3d: g };
}
