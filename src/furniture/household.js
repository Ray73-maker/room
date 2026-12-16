// 생활용품(2026-12-16, 3단계 4번). 자리와 크기는 src/layout.js의 FURNITURE(부딪히는 것)와 HOUSEHOLD(나머지)예요.
// - 현관: 현관문 안쪽 바닥에 짙은 돌판(신발 벗는 자리)과 그 끝의 나무 띠, 벗어 둔 신발 한 켤레, 문 서쪽의 얇은 흰 신발장.
// - 침대 방 남쪽 벽: 접어 세워 둔 빨래 건조대.
// - 주방 서쪽 끝: 페달 쓰레기통.
// - 책상 아래: 바닥의 멀티탭과 전선. 책장 위: 와이파이 공유기(안테나 둘, 초록 불).
import { Group, MeshStandardMaterial } from 'three';
import { box, cylinder } from '../world/util.js';

export function create(ctx) {
  const L = ctx.layout, F = L.FURNITURE, H = L.HOUSEHOLD;
  if (!H) return {};
  const mat = (n) => ctx.materials.get(n);
  const white = mat('furnitureWhite'), pw = mat('plasticWhite'), dark = mat('plasticDark'), frame = mat('lampFrame');
  const stone = new MeshStandardMaterial({ color: 0x77736d, roughness: 0.55 });
  const g = new Group();
  g.name = '생활용품';

  // ── 현관 바닥(신발 벗는 자리): 돌판과 방 쪽 끝의 나무 띠
  const E = H.entry;
  box(g, E.x0, E.x1, 0, E.y, E.z0, E.z1, stone, { cast: false });
  box(g, E.x0, E.x1, 0, E.y + 0.004, E.z1, E.z1 + 0.035, mat('doorFrame'), { cast: false });
  // 벗어 둔 신발 한 켤레(코를 방 쪽으로): 밑창, 몸통, 발목 입구
  const shoe = (x, z, turn) => {
    const s = new Group();
    box(s, -0.05, 0.05, 0, 0.022, -0.14, 0.14, pw, { r: 0.01 });
    box(s, -0.046, 0.046, 0.022, 0.085, -0.13, 0.05, dark, { r: 0.03 });
    box(s, -0.044, 0.044, 0.022, 0.06, 0.04, 0.13, dark, { r: 0.025 });
    box(s, -0.03, 0.03, 0.084, 0.087, -0.1, 0.0, mat('lampFrame'), { cast: false });
    s.position.set(x, E.y, z);
    s.rotation.y = turn;
    g.add(s);
  };
  for (const [x, z, t] of H.shoes) shoe(x, z, t);

  // ── 얇은 신발장: 흰 몸통, 문짝 두 짝, 손잡이 홈, 걸레받이 자리
  const S = F.shoeCabinet;
  box(g, S.x0, S.x1, 0, 0.06, S.z0, S.z1 - 0.03, dark, { cast: false });
  box(g, S.x0, S.x1, 0.06, S.h, S.z0, S.z1 - 0.018, white);
  const mid = (0.06 + S.h) / 2;
  for (const [y0, y1] of [[0.062, mid - 0.002], [mid + 0.002, S.h - 0.002]]) {
    box(g, S.x0 + 0.002, S.x1 - 0.002, y0, y1, S.z1 - 0.018, S.z1, white, { r: 0.002 });
  }
  box(g, S.x1 - 0.05, S.x1 - 0.01, mid - 0.03, mid + 0.03, S.z1, S.z1 + 0.004, dark, { cast: false });

  // ── 접어 세운 빨래 건조대(침대 방 남쪽 벽에 기대어): 두 다리 틀, 가로 살, 접힌 날개
  const R = F.dryingRack;
  const lean = Math.atan2(R.z1 - R.z0 - 0.03, R.h);
  const rack = new Group();
  rack.position.set(0, 0, R.z0 + 0.015);
  rack.rotation.x = lean;
  const tube = (x0, x1, y0, y1, z0, z1) => box(rack, x0, x1, y0, y1, z0, z1, frame, { r: 0.006 });
  for (const x of [R.x0, R.x1 - 0.016]) tube(x, x + 0.016, 0, R.h, -0.008, 0.008);
  for (let y = 0.35; y < R.h; y += 0.075) box(rack, R.x0 + 0.016, R.x1 - 0.016, y, y + 0.006, -0.003, 0.003, mat('chrome'));
  tube(R.x0, R.x1, R.h - 0.016, R.h, -0.008, 0.008);
  for (const x of [R.x0 + 0.04, R.x1 - 0.056]) box(rack, x, x + 0.016, 0, 0.03, -0.02, 0.02, dark, { r: 0.006 });
  // 접힌 날개(앞에 겹쳐 있어요)
  tube(R.x0 + 0.03, R.x1 - 0.03, 0.62, 0.635, -0.02, -0.006);
  tube(R.x0 + 0.03, R.x0 + 0.045, 0.3, 0.635, -0.02, -0.006);
  tube(R.x1 - 0.045, R.x1 - 0.03, 0.3, 0.635, -0.02, -0.006);
  g.add(rack);

  // ── 페달 쓰레기통(주방 서쪽 끝): 흰 몸통, 짙은 뚜껑, 발판
  const B = F.bin;
  const bx = (B.x0 + B.x1) / 2, bz = (B.z0 + B.z1) / 2, br = Math.min(B.x1 - B.x0, B.z1 - B.z0) / 2;
  cylinder(g, br * 0.96, br * 0.9, B.h - 0.03, pw, bx, (B.h - 0.03) / 2, bz, { segments: 28 });
  cylinder(g, br, br, 0.03, dark, bx, B.h - 0.015, bz, { segments: 28 });
  box(g, bx - 0.05, bx + 0.05, 0.005, 0.025, B.z1 - 0.01, B.z1 + 0.04, dark, { r: 0.006 });

  // ── 멀티탭(책상 아래 바닥)과 콘센트까지 가는 전선
  const T = H.powerStrip;
  box(g, T.x0, T.x1, 0, 0.04, T.z0, T.z1, pw, { r: 0.008 });
  for (let i = 0; i < 4; i++) {
    const x = T.x0 + 0.05 + i * ((T.x1 - T.x0 - 0.1) / 3);
    cylinder(g, 0.014, 0.014, 0.002, mat('switchPlate'), x, 0.041, (T.z0 + T.z1) / 2, { cast: false });
    box(g, x - 0.006, x - 0.002, 0.0405, 0.0425, (T.z0 + T.z1) / 2 - 0.006, (T.z0 + T.z1) / 2 + 0.006, dark, { cast: false });
    box(g, x + 0.002, x + 0.006, 0.0405, 0.0425, (T.z0 + T.z1) / 2 - 0.006, (T.z0 + T.z1) / 2 + 0.006, dark, { cast: false });
  }
  const sw = box(g, T.x1 - 0.035, T.x1 - 0.012, 0.04, 0.046, T.z0 + 0.012, T.z1 - 0.012, new MeshStandardMaterial({ color: 0xc8352c, emissive: 0x501010, roughness: 0.4 }), { cast: false });
  sw.name = '멀티탭 스위치';
  // 전선: 동쪽 벽까지, 벽을 따라 남쪽 콘센트 아래까지, 그리고 콘센트로 올라가요.
  // 걸레받이(두께 1.2 cm, 높이 7 cm) 속에 묻히지 않게 그 앞 바닥으로 가고, 걸레받이 위에서 벽에 붙어 올라가요.
  const cz = (T.z0 + T.z1) / 2, wx = T.wallX - 0.024, top = 0.079;
  box(g, T.x1, wx + 0.008, 0.0, 0.008, cz - 0.004, cz + 0.004, dark, { cast: false });
  box(g, wx, wx + 0.008, 0.0, 0.008, cz - 0.004, T.plugZ + 0.004, dark, { cast: false });
  box(g, wx, wx + 0.008, 0.0, top, T.plugZ - 0.004, T.plugZ + 0.004, dark, { cast: false });
  box(g, wx, T.wallX - 0.001, top - 0.008, top, T.plugZ - 0.004, T.plugZ + 0.004, dark, { cast: false });
  box(g, T.wallX - 0.009, T.wallX - 0.001, top, T.plugY - 0.02, T.plugZ - 0.004, T.plugZ + 0.004, dark, { cast: false });

  // ── 와이파이 공유기(책장 위): 몸통, 세운 안테나 둘, 초록 불
  const W = H.router;
  box(g, W.x - 0.11, W.x + 0.11, W.y, W.y + 0.035, W.z - 0.07, W.z + 0.07, dark, { r: 0.008 });
  for (const dz of [-0.06, 0.06]) cylinder(g, 0.006, 0.007, 0.17, dark, W.x - 0.1, W.y + 0.1, W.z + dz);
  const led = new MeshStandardMaterial({ color: 0x113311, emissive: 0x2bdc5a, emissiveIntensity: 1.4 });
  for (let i = 0; i < 3; i++) box(g, W.x + 0.112, W.x + 0.114, W.y + 0.015, W.y + 0.02, W.z - 0.03 + i * 0.02, W.z - 0.022 + i * 0.02, led, { cast: false });

  ctx.scene.add(g);
  return { object3d: g };
}
