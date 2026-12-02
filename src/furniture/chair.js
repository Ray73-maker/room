// 바퀴 달린 책상 의자. 책상(북쪽)을 보고 놓여 있어요.
import { Group, Mesh, SphereGeometry } from 'three';
import { box, cylinder } from '../world/util.js';

export function create(ctx) {
  const c = ctx.layout.FURNITURE.chair;
  const fabric = ctx.materials.clone('chairFabric');
  fabric.color.set(0xc4c7cc);
  const dark = ctx.materials.get('plasticDark');
  const g = new Group();
  g.name = c.name;
  g.position.set(c.x, 0, c.z);
  g.rotation.y = (c.yawDeg * Math.PI) / 180;
  const o = { moving: true };
  box(g, -0.23, 0.23, c.seatH - 0.07, c.seatH, -0.23, 0.23, fabric, { r: 0.03, ...o });
  box(g, -0.21, 0.21, c.seatH + 0.12, c.seatH + 0.62, 0.2, 0.25, fabric, { r: 0.022, ...o });
  box(g, -0.02, 0.02, c.seatH - 0.02, c.seatH + 0.2, 0.2, 0.235, dark, o);
  cylinder(g, 0.026, 0.026, c.seatH - 0.15, ctx.materials.get('chrome'), 0, (c.seatH - 0.07 + 0.08) / 2 + 0.01, 0, o);
  const wheel = new SphereGeometry(0.03, 12, 8);
  for (let i = 0; i < 5; i++) {
    const arm = new Group();
    arm.rotation.y = (i * Math.PI * 2) / 5;
    g.add(arm);
    box(arm, -0.022, 0.022, 0.065, 0.1, 0, 0.3, dark, o);
    const w = new Mesh(wheel, dark);
    w.position.set(0, 0.03, 0.29);
    w.castShadow = true;
    arm.add(w);
  }
  return { object3d: g };
}
