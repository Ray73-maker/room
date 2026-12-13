// 책상 스탠드. 누르면 켜고 꺼요. (빛 자체는 src/lighting 에서 만들어요)
import { Group } from 'three';
import { cylinder } from '../world/util.js';

export function create(ctx) {
  const L = ctx.layout;
  const def = L.LIGHTS.find((x) => x.id === 'desk-lamp');
  if (!def) return null;
  const body = ctx.materials.get('lampBody');
  const glow = ctx.materials.clone('ledDiffuser');
  const g = new Group();
  g.name = def.name;
  g.position.set(def.x, L.FURNITURE.desk.h, def.z);
  const o = { moving: true };
  cylinder(g, 0.075, 0.08, 0.016, body, 0, 0.008, 0, o);
  cylinder(g, 0.008, 0.008, 0.36, body, 0, 0.19, 0, o);
  cylinder(g, 0.007, 0.007, 0.22, body, -0.09, 0.39, 0, o).rotation.z = 1.15;
  const shade = cylinder(g, 0.03, 0.075, 0.1, body, -0.2, 0.39, 0, o);
  shade.rotation.z = -0.25;
  const bulb = cylinder(g, 0.06, 0.06, 0.006, glow, -0.2, 0.345, 0, { ...o, cast: false });
  bulb.rotation.z = -0.25;
  const key = `light.${def.id}.on`;
  const apply = (on) => { glow.emissiveIntensity = on ? 2.2 : 0; };
  apply(ctx.state.get(key));
  ctx.state.on(key, apply);
  ctx.interact.add(g, {
    id: def.id,
    label: () => (ctx.state.get(key) ? '스탠드 끄기' : '스탠드 켜기'),
    // 반사광은 basic.js가 등이 켜지고 꺼지는 것을 보고 처음부터 다시 계산해요.
    onUse: () => ctx.state.set(key, !ctx.state.get(key)),
  });
  return { object3d: g };
}
