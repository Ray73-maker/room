// 책상 스탠드. 누르면 켜고 꺼요. (빛 자체는 src/lighting 에서 만들어요)
import { CatmullRomCurve3, Group, Mesh, TubeGeometry, Vector3 } from 'three';
import { box, cylinder } from '../world/util.js';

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
  // 불빛판은 갓 바닥 바로 아래에 붙여서, 낮은 자리에서 올려다봐도 켜진 빛이 보여요.
  cylinder(shade, 0.06, 0.06, 0.006, glow, 0, -0.053, 0, { ...o, cast: false });
  // 팔이 꺾이는 두 관절
  for (const [x, y] of [[0, 0.345], [-0.19, 0.435]]) cylinder(g, 0.012, 0.012, 0.02, body, x, y, 0, o).rotation.x = Math.PI / 2;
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
  // 전선: 받침 뒤에서 책상 위를 지나 벽 쪽 모서리로 내려가, 바닥을 따라 콘센트에 꽂혀요.
  const outer = new Group();
  outer.name = def.name;
  outer.add(g);
  const desk = L.FURNITURE.desk;
  const out = L.OUTLETS.find((x) => x.room === 'desk');
  if (out) {
    const wx = out.x + out.face[0] * 0.012, top = desk.h + 0.003, plugY = out.y - 0.026;
    const pts = [
      [def.x + 0.05, top, def.z + 0.04], [wx - 0.03, top, def.z + 0.12], [wx, top, desk.z1 - 0.12], [wx, top, desk.z1 - 0.01],
      [wx, desk.h - 0.05, desk.z1 + 0.03], [wx, 0.2, desk.z1 + 0.04], [wx, 0.004, desk.z1 + 0.09],
      [wx, 0.004, out.z - 0.12], [wx, plugY - 0.06, out.z - 0.01], [wx, plugY - 0.012, out.z],
    ].map(([x, y, z]) => new Vector3(x, y, z));
    const cable = new Mesh(new TubeGeometry(new CatmullRomCurve3(pts, false, 'centripetal'), 140, 0.002, 6), ctx.materials.get('plasticWhite'));
    cable.name = '스탠드 전선';
    cable.userData.static = true;
    outer.add(cable);
    // 플러그
    box(outer, Math.min(wx, out.x) - 0.004, Math.max(wx, out.x), plugY - 0.012, plugY + 0.012, out.z - 0.012, out.z + 0.012, ctx.materials.get('plasticWhite'), { cast: false, r: 0.003 });
  }
  return { object3d: outer };
}
