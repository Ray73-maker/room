// 침대: 낮은 흰 틀, 매트리스, 이불, 베개. 머리맡은 layout의 head 쪽이에요.
import { Group } from 'three';
import { box } from '../world/util.js';

export function create(ctx) {
  const b = ctx.layout.FURNITURE.bed;
  const white = ctx.materials.get('furnitureWhite');
  const g = new Group();
  g.name = b.name;
  // 머리맡이 서쪽일 때 기준으로 만들고, 동쪽이면 좌우를 뒤집어요.
  const flip = b.head === 'east';
  const X = (a) => (flip ? b.x1 - a : b.x0 + a);
  const span = (a0, a1) => [Math.min(X(a0), X(a1)), Math.max(X(a0), X(a1))];
  const len = b.x1 - b.x0;
  box(g, ...span(0.04, len), 0.1, 0.27, b.z0 + 0.005, b.z1, white, { r: 0.006 });
  box(g, ...span(0, 0.04), 0, 0.92, b.z0 + 0.005, b.z1, white, { r: 0.006 });
  box(g, ...span(0.05, len - 0.012), 0.27, 0.48, b.z0 + 0.015, b.z1 - 0.012, ctx.materials.get('mattress'), { r: 0.05 });
  box(g, ...span(0.62, len + 0.005), 0.45, 0.545, b.z0 + 0.012, b.z1 + 0.02, ctx.materials.get('bedding'), { r: 0.04 });
  box(g, ...span(0.56, 0.7), 0.47, 0.565, b.z0 + 0.012, b.z1 + 0.02, ctx.materials.get('bedding'), { r: 0.045 });
  box(g, ...span(0.1, 0.5), 0.47, 0.6, b.z0 + 0.16, b.z1 - 0.16, ctx.materials.get('pillow'), { r: 0.06 });
  return { object3d: g };
}
