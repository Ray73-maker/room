// 책상 위 노트북. 사용자가 고름(2026-12-13). 반쯤 연 채 꺼져 있어요. 자판이 의자(남쪽) 쪽이에요.
import { Group, MathUtils } from 'three';
import { box } from '../world/util.js';

export function create(ctx) {
  const L = ctx.layout;
  const p = L.FURNITURE.laptop;
  if (!p) return null;
  const shell = ctx.materials.get('laptopBody');
  const dark = ctx.materials.get('laptopKeys');
  const pad = ctx.materials.clone('laptopBody');
  pad.color.multiplyScalar(0.9);
  const g = new Group();
  g.name = p.name;
  g.position.set(p.x, L.FURNITURE.desk.h, p.z);
  const hw = p.w / 2, hd = p.d / 2, base = 0.015;
  // 몸체, 자판(경첩 쪽), 터치패드(앞쪽)
  box(g, -hw, hw, 0, base, -hd, hd, shell, { r: 0.004 });
  box(g, -hw + 0.02, hw - 0.02, base, base + 0.0012, -hd + 0.015, -hd + 0.115, dark, { cast: false });
  box(g, -0.055, 0.055, base, base + 0.0006, -hd + 0.13, hd - 0.012, pad, { cast: false });
  // 화면: 뒤쪽 끝의 경첩에서 열려요. 안쪽 면이 검은 테두리와 꺼진 화면이에요.
  const lid = new Group();
  lid.position.set(0, base, -hd);
  lid.rotation.x = -MathUtils.degToRad(p.openDeg);
  g.add(lid);
  box(lid, -hw, hw, 0.001, 0.006, 0, p.d, shell, { r: 0.003 });
  box(lid, -hw + 0.002, hw - 0.002, 0, 0.001, 0.002, p.d - 0.002, dark, { cast: false });
  box(lid, -hw + 0.012, hw - 0.012, -0.0004, 0, 0.014, p.d - 0.01, ctx.materials.get('laptopScreen'), { cast: false });
  return { object3d: g };
}
