// 주방(2026-12-16, 3단계 2번): 책상 방 북쪽 벽, 현관문 동쪽. 앞면이 남쪽(방 안)을 봐요.
// 서쪽부터 드럼 세탁기(아래 수납장 자리)와 그 위 2구 인덕션, 스테인리스 개수대와 수도꼭지, 밥솥,
// 동쪽 끝 냉장고와 그 위 전자레인지. 위 수납장과 그 밑 얇은 후드, 상판과 위 수납장 사이 벽에는 타일 판이 있어요.
// 자리와 크기는 src/layout.js의 FURNITURE.kitchen·fridge예요. (아직 눌러 쓰는 것은 없어요.)
import { Group } from 'three';
import { box, cylinder } from '../world/util.js';

export function create(ctx) {
  const F = ctx.layout.FURNITURE;
  const k = F.kitchen, f = F.fridge;
  if (!k || !f) return {};
  const mat = (n) => ctx.materials.get(n);
  const white = mat('furnitureWhite'), top = mat('counterTop'), steel = mat('steel'), dark = mat('plasticDark');
  const handle = mat('metalHandle'), chrome = mat('chrome'), appliance = mat('appliance'), pw = mat('plasticWhite');
  const g = new Group();
  g.name = k.name;

  const front = k.z1; // 앞면(문짝 바깥면)
  const body = front - 0.02; // 몸통 앞(문짝 두께 2 cm)
  const toe = 0.1, topT = 0.03, topY = k.h;
  const baseTop = topY - topT;

  // ── 아래 몸통: 걸레받이 자리(들어간 짙은 판)와 몸통, 개수대 쪽 문짝 두 짝
  const [wx0, wx1] = k.washer;
  box(g, wx1, k.x1, 0, toe, k.z0, body - 0.06, white);
  // 짙은 걸레받이 판은 흰 받침보다 5 mm 앞으로 나와요(같은 면에 겹치면 빗금 무늬가 생겨요).
  box(g, wx1 + 0.002, k.x1 - 0.002, 0, toe - 0.002, body - 0.06, body - 0.055, dark, { cast: false });
  box(g, wx1, k.x1, toe, baseTop, k.z0, body, white);
  const doors = [[wx1, (wx1 + k.x1) / 2], [(wx1 + k.x1) / 2, k.x1]];
  for (const [a, b] of doors) {
    box(g, a + 0.002, b - 0.002, toe + 0.003, baseTop - 0.004, body, front, white, { r: 0.002 });
    const hx = a + (b - a) / 2;
    box(g, hx - 0.07, hx + 0.07, baseTop - 0.06, baseTop - 0.048, front, front + 0.022, handle, { r: 0.004 });
  }
  // 세탁기 칸 옆판(세탁기와 냉장고 사이를 막는 판은 냉장고가 맡아요)
  box(g, wx0, wx0 + 0.018, 0, baseTop, k.z0, front, white);

  // ── 상판(개수대 자리는 비우고 네 조각으로)
  const [sx0, sx1] = k.sink;
  const sz0 = 0.1, sz1 = 0.5; // 개수대 구멍(z)
  box(g, k.x0, sx0, baseTop, topY, k.z0, front + 0.01, top);
  box(g, sx1, k.x1, baseTop, topY, k.z0, front + 0.01, top);
  box(g, sx0, sx1, baseTop, topY, k.z0, sz0, top);
  box(g, sx0, sx1, baseTop, topY, sz1, front + 0.01, top);
  // 개수대(스테인리스 그릇: 바닥과 네 벽)와 배수구
  const depth = 0.19, t = 0.006;
  box(g, sx0, sx1, topY - depth - t, topY - depth, sz0, sz1, steel, { cast: false });
  box(g, sx0, sx0 + t, topY - depth, topY - 0.002, sz0, sz1, steel, { cast: false });
  box(g, sx1 - t, sx1, topY - depth, topY - 0.002, sz0, sz1, steel, { cast: false });
  box(g, sx0, sx1, topY - depth, topY - 0.002, sz0, sz0 + t, steel, { cast: false });
  box(g, sx0, sx1, topY - depth, topY - 0.002, sz1 - t, sz1, steel, { cast: false });
  cylinder(g, 0.035, 0.035, 0.002, dark, (sx0 + sx1) / 2, topY - depth + 0.001, (sz0 + sz1) / 2 + 0.05, { cast: false });
  // 수도꼭지: 뒤쪽 받침, 세운 몸통, 앞으로 굽은 꼭지, 손잡이
  const fx = (sx0 + sx1) / 2, fz = sz0 - 0.045;
  cylinder(g, 0.025, 0.028, 0.03, chrome, fx, topY + 0.015, fz);
  cylinder(g, 0.014, 0.014, 0.3, chrome, fx, topY + 0.18, fz);
  box(g, fx - 0.012, fx + 0.012, topY + 0.31, topY + 0.335, fz, fz + 0.2, chrome, { r: 0.01 });
  cylinder(g, 0.011, 0.011, 0.05, chrome, fx, topY + 0.3, fz + 0.195);
  box(g, fx + 0.012, fx + 0.12, topY + 0.2, topY + 0.215, fz - 0.008, fz + 0.008, chrome, { r: 0.005 });

  // ── 세탁기(드럼): 흰 앞판, 위 조작판, 둥근 문(짙은 테와 유리)
  const wf = front - 0.005;
  box(g, wx0 + 0.02, wx1 - 0.004, 0.02, baseTop - 0.006, k.z0 + 0.02, wf, pw, { r: 0.012 });
  box(g, wx0 + 0.05, wx0 + 0.2, baseTop - 0.07, baseTop - 0.035, wf, wf + 0.004, dark, { cast: false });
  cylinder(g, 0.028, 0.028, 0.02, mat('lampFrame'), wx1 - 0.12, baseTop - 0.052, wf + 0.008).rotation.x = Math.PI / 2;
  const dx = (wx0 + wx1) / 2 + 0.01, dy = 0.4;
  cylinder(g, 0.205, 0.205, 0.03, mat('gasket'), dx, dy, wf + 0.012, { segments: 40 }).rotation.x = Math.PI / 2;
  cylinder(g, 0.155, 0.155, 0.034, dark, dx, dy, wf + 0.014, { segments: 40 }).rotation.x = Math.PI / 2;

  // ── 인덕션(세탁기 위 상판): 검은 유리판과 두 화구 테
  const ix0 = wx0 + 0.06, ix1 = wx1 - 0.04, iz0 = 0.06, iz1 = 0.54;
  box(g, ix0, ix1, topY, topY + 0.006, iz0, iz1, dark, { cast: false });
  for (const zc of [iz0 + 0.13, iz1 - 0.13]) {
    cylinder(g, 0.095, 0.095, 0.001, mat('laptopKeys'), (ix0 + ix1) / 2, topY + 0.0065, zc, { cast: false, segments: 36 });
    cylinder(g, 0.085, 0.085, 0.0012, dark, (ix0 + ix1) / 2, topY + 0.007, zc, { cast: false, segments: 36 });
  }

  // ── 밥솥(개수대와 냉장고 사이 상판)
  const rx = (sx1 + k.x1) / 2 + 0.02, rz = 0.3;
  cylinder(g, 0.125, 0.12, 0.2, pw, rx, topY + 0.1, rz, { segments: 32 });
  cylinder(g, 0.118, 0.125, 0.04, pw, rx, topY + 0.22, rz, { segments: 32 });
  box(g, rx - 0.05, rx + 0.05, topY + 0.235, topY + 0.255, rz - 0.015, rz + 0.015, dark, { r: 0.008 });
  box(g, rx - 0.04, rx + 0.04, topY + 0.13, topY + 0.17, rz + 0.12, rz + 0.127, dark, { cast: false });

  // ── 뒷벽 타일 판(상판과 위 수납장 사이)
  const up = k.upper;
  box(g, k.x0, k.x1, topY, up.y0, k.z0, k.z0 + 0.006, mat('backsplash'), { cast: false });

  // ── 위 수납장: 몸통과 문짝 두 짝, 아래 얇은 후드(인덕션 위)
  const ud = k.z0 + up.depth;
  box(g, k.x0, k.x1, up.y0, up.y1, k.z0, ud - 0.02, white);
  const uh = [[k.x0, (k.x0 + k.x1) / 2], [(k.x0 + k.x1) / 2, k.x1]];
  for (const [a, b] of uh) {
    box(g, a + 0.002, b - 0.002, up.y0 + 0.003, up.y1 - 0.003, ud - 0.02, ud, white, { r: 0.002 });
    box(g, a + 0.1, a + 0.24, up.y0 + 0.035, up.y0 + 0.047, ud, ud + 0.022, handle, { r: 0.004 });
  }
  box(g, wx0, wx1, up.y0 - 0.06, up.y0, k.z0, ud + 0.02, appliance, { r: 0.006 });
  box(g, wx0 + 0.04, wx1 - 0.04, up.y0 - 0.062, up.y0 - 0.06, k.z0 + 0.08, ud - 0.02, dark, { cast: false });

  // ── 냉장고(동쪽 끝): 은회색 몸통, 위 냉동칸·아래 냉장칸 문과 세로 손잡이
  const fz1 = f.z1;
  // 벽·수납장과는 1~2 cm 띄워요(틈이 너무 얇으면 그림자가 점선처럼 깨져 보여요).
  box(g, f.x0 + 0.012, f.x1 - 0.02, 0, f.body, f.z0 + 0.02, fz1 - 0.04, appliance, { r: 0.01 });
  const split = f.body * 0.68;
  box(g, f.x0 + 0.014, f.x1 - 0.022, 0.06, split - 0.004, fz1 - 0.04, fz1, appliance, { r: 0.01 });
  box(g, f.x0 + 0.014, f.x1 - 0.022, split + 0.004, f.body - 0.006, fz1 - 0.04, fz1, appliance, { r: 0.01 });
  box(g, f.x0 + 0.04, f.x1 - 0.05, 0.005, 0.055, fz1 - 0.045, fz1 - 0.034, dark, { cast: false });
  for (const [y0, y1] of [[split - 0.45, split - 0.05], [split + 0.05, split + 0.33]]) {
    box(g, f.x0 + 0.045, f.x0 + 0.065, y0, y1, fz1, fz1 + 0.03, steel, { r: 0.008 });
  }

  // ── 전자레인지(냉장고 위): 몸통, 짙은 문 유리, 오른쪽 조작판
  const mx0 = f.x0 + 0.06, mx1 = f.x1 - 0.06, my0 = f.body, my1 = f.body + 0.28, mz0 = f.z0 + 0.12, mz1 = f.z0 + 0.5;
  box(g, mx0, mx1, my0, my1, mz0, mz1, pw, { r: 0.008 });
  box(g, mx0 + 0.03, mx1 - 0.13, my0 + 0.04, my1 - 0.04, mz1, mz1 + 0.004, dark, { cast: false });
  box(g, mx1 - 0.11, mx1 - 0.03, my1 - 0.08, my1 - 0.05, mz1, mz1 + 0.004, mat('laptopKeys'), { cast: false });
  cylinder(g, 0.022, 0.022, 0.015, mat('lampFrame'), mx1 - 0.07, my0 + 0.09, mz1 + 0.007).rotation.x = Math.PI / 2;

  ctx.scene.add(g);
  return { object3d: g };
}
