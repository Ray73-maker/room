// 생활용품(2026-12-16, 3단계 4번). 자리와 크기는 src/layout.js의 FURNITURE(부딪히는 것)와 HOUSEHOLD(나머지)예요.
// - 현관: 현관문 안쪽 바닥에 짙은 돌판(신발 벗는 자리)과 그 끝의 나무 띠, 벗어 둔 신발 한 켤레, 문 서쪽의 얇은 흰 신발장.
// - 빨래 건조대는 들어 옮길 수 있어서 따로 있어요(src/furniture/dryingRack.js).
// - 주방 서쪽 끝: 페달 쓰레기통.
// - 책상 아래: 바닥의 멀티탭과 전선. 책장 위: 와이파이 공유기(안테나 둘, 초록 불).
import { BackSide, CatmullRomCurve3, CylinderGeometry, Group, IcosahedronGeometry, Matrix4, Mesh, MeshStandardMaterial, SphereGeometry, TorusGeometry, TubeGeometry, Vector3 } from 'three';
import { bake, box, cylinder } from '../world/util.js';
import { openable } from './openable.js';

export function create(ctx) {
  const L = ctx.layout, F = L.FURNITURE, H = L.HOUSEHOLD;
  if (!H) return {};
  const mat = (n) => ctx.materials.get(n);
  const white = mat('furnitureWhite'), pw = mat('plasticWhite'), dark = mat('plasticDark'), frame = mat('lampFrame');
  const stone = new MeshStandardMaterial({ color: 0x77736d, roughness: 0.55 });
  const g = new Group();
  g.name = '생활용품';
  const parts = []; // 눌러 여닫는 것(신발장 문, 쓰레기통 뚜껑)
  const rad = (deg) => (deg * Math.PI) / 180;
  const O = H.open ?? {};
  // 색이 여러 가지인 작은 물건: 재질 하나에 꼭짓점 색으로 칠해요(bake가 tint를 읽어요).
  const paint = new MeshStandardMaterial({ vertexColors: true, roughness: 0.8 });
  const tint = (mesh, hex) => { mesh.userData.tint = hex; return mesh; };

  // ── 현관 바닥(신발 벗는 자리): 돌판과 방 쪽 끝의 나무 띠
  const E = H.entry;
  box(g, E.x0, E.x1, 0, E.y, E.z0, E.z1, stone, { cast: false });
  box(g, E.x0, E.x1, 0, E.y + 0.004, E.z1, E.z1 + 0.035, mat('doorFrame'), { cast: false });
  // 벗어 둔 신발 한 켤레(코를 방 쪽으로): 상표 없는 천 운동화예요(2026-12-16, 사용자 사진 「디테일 부족」).
  // 짙은 밑창, 흰 고무 중창과 앞코, 남색 천 몸통, 혀와 끈 구멍 띠, 엇갈려 맨 흰 끈과 매듭, 발목 둘레와 뒤꿈치 고리.
  // 부품이 많아 재질별로 합쳐서 그려요(bake).
  const canvas = new MeshStandardMaterial({ color: 0x2a3850, roughness: 0.96 });
  const lining = new MeshStandardMaterial({ color: 0x15161a, roughness: 1 });
  const metal = new MeshStandardMaterial({ color: 0xb9b3a4, roughness: 0.35, metalness: 0.9 });
  const dome = (parent, rx, ry, rz, x, y, z, material) => {
    // 위쪽 반만 있는 둥근 덩어리(발등, 앞코)
    const m = new Mesh(new SphereGeometry(1, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), material);
    m.scale.set(rx, ry, rz);
    m.position.set(x, y, z);
    m.castShadow = true;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  };
  const shoe = (x, z, turn) => {
    const s = new Group();
    const hl = H.shoe.len / 2, hw = H.shoe.w / 2;
    // 밑창과 중창
    box(s, -hw + 0.001, hw - 0.001, 0, 0.007, -hl + 0.002, hl - 0.002, dark, { r: 0.003 });
    box(s, -hw, hw, 0.005, 0.027, -hl, hl, pw, { r: 0.011 });
    // 몸통: 뒤꿈치에서 발 가운데까지 높고, 발등으로 내려가요
    box(s, -hw + 0.004, hw - 0.004, 0.022, 0.088, -hl + 0.007, 0.018, canvas, { r: 0.03 });
    box(s, -hw + 0.005, hw - 0.005, 0.022, 0.074, -0.03, 0.05, canvas, { r: 0.03 });
    dome(s, hw - 0.004, 0.04, 0.078, 0, 0.024, 0.055, canvas);
    // 흰 고무 앞코
    dome(s, hw - 0.0025, 0.036, 0.04, 0, 0.024, hl - 0.039, pw);
    // 발등의 혀, 끈 구멍 띠, 끈: 발목 쪽이 높게 기울어 있어요
    const throat = new Group();
    throat.position.set(0, 0.0745, 0.03);
    throat.rotation.x = 0.39;
    box(throat, -0.019, 0.019, -0.003, 0.003, -0.052, 0.046, canvas, { r: 0.003, cast: false });
    for (const sx of [-1, 1]) {
      box(throat, sx * 0.03 - 0.008, sx * 0.03 + 0.008, 0.0, 0.005, -0.046, 0.044, canvas, { r: 0.002, cast: false });
      for (let i = 0; i < 5; i++) {
        cylinder(throat, 0.0032, 0.0032, 0.0012, metal, sx * 0.028, 0.0056, -0.038 + i * 0.019, { cast: false, segments: 10 });
      }
    }
    // 엇갈려 맨 끈(구멍 사이를 X로 건너요)
    for (let i = 0; i < 4; i++) {
      for (const d of [-1, 1]) {
        const lace = box(throat, -0.03, 0.03, 0, 0.0028, -0.0022, 0.0022, pw, { r: 0.001, cast: false });
        lace.position.set(0, 0.0072 + (d > 0 ? 0.0012 : 0), -0.0285 + i * 0.019);
        lace.rotation.y = d * Math.atan2(0.019, 0.056);
      }
    }
    // 매듭: 맨 위 구멍에서 묶은 고리 둘과 늘어진 끈 끝
    for (const sx of [-1, 1]) {
      const loop = new Mesh(new TorusGeometry(0.012, 0.0017, 6, 16), pw);
      loop.scale.set(1.25, 0.8, 1);
      loop.rotation.set(Math.PI / 2 - 0.25, 0, sx * 0.5);
      loop.position.set(sx * 0.014, 0.0105, -0.043);
      loop.receiveShadow = true;
      throat.add(loop);
      const end = box(throat, -0.0017, 0.0017, 0, 0.0026, 0, 0.034, pw, { r: 0.001, cast: false });
      end.position.set(sx * 0.0105, 0.0125, -0.0265); // 매듭에서 앞·바깥쪽으로 늘어져요
      end.rotation.y = sx * 0.55;
    }
    cylinder(throat, 0.0042, 0.0042, 0.005, pw, 0, 0.0095, -0.043, { cast: false, segments: 10 });
    s.add(throat);
    // 발목 입구(짙은 안감)와 도톰한 둘레, 뒤꿈치 고리
    const hole = cylinder(s, 1, 1, 0.002, lining, 0, 0.0885, -0.058, { cast: false, segments: 24 });
    hole.scale.set(0.031, 1, 0.05);
    const collar = new Mesh(new TorusGeometry(1, 0.13, 8, 28), canvas);
    collar.rotation.x = Math.PI / 2;
    collar.scale.set(0.033, 0.052, 0.035);
    collar.position.set(0, 0.0872, -0.058);
    collar.receiveShadow = true;
    s.add(collar);
    box(s, -0.007, 0.007, 0.066, 0.101, -hl + 0.004, -hl + 0.009, canvas, { r: 0.002, cast: false });
    s.position.set(x, E.y, z);
    s.rotation.y = turn;
    const baked = bake(s);
    baked.name = '신발';
    g.add(baked);
  };
  for (const [x, z, t] of H.shoes) shoe(x, z, t);

  // ── 얇은 신발장(2026-12-16, 사용자 사진 「open」): 속이 빈 흰 몸통, 가운데 칸막이와 선반, 위아래 문짝 두 짝.
  // 문짝은 서쪽 벽 쪽 앞 모서리를 축으로 열려 벽에 붙어요(현관문과 소화기 쪽을 막지 않아요). 안에는 신발이 칸마다 있어요.
  const S = F.shoeCabinet;
  const pt = 0.016, doorT = 0.018, bodyZ = S.z1 - doorT, base = 0.06, mid = (base + S.h) / 2;
  box(g, S.x0, S.x1, 0, base, S.z0, S.z1 - 0.03, dark, { cast: false });
  const carcass = new Group();
  carcass.name = '신발장 몸통';
  box(carcass, S.x0, S.x0 + pt, base, S.h, S.z0, bodyZ, white);
  box(carcass, S.x1 - pt, S.x1, base, S.h, S.z0, bodyZ, white);
  box(carcass, S.x0 + pt, S.x1 - pt, S.h - pt, S.h, S.z0, bodyZ, white);
  box(carcass, S.x0 + pt, S.x1 - pt, base, base + pt, S.z0, bodyZ, white, { cast: false });
  box(carcass, S.x0 + pt, S.x1 - pt, base + pt, S.h - pt, S.z0, S.z0 + 0.008, white, { cast: false });
  box(carcass, S.x0 + pt, S.x1 - pt, mid - pt / 2, mid + pt / 2, S.z0 + 0.008, bodyZ - 0.004, white, { cast: false });
  // 칸마다 선반 둘(세 단)
  const bays = [[base + pt, mid - pt / 2], [mid + pt / 2, S.h - pt]];
  const tiers = [];
  bays.forEach(([y0, y1], bay) => {
    const step = (y1 - y0) / 3;
    for (let i = 0; i < 3; i++) {
      if (i > 0) box(carcass, S.x0 + pt, S.x1 - pt, y0 + i * step - 0.01, y0 + i * step, S.z0 + 0.008, bodyZ - 0.02, white, { cast: false });
      tiers.push({ bay, y: y0 + i * step });
    }
  });
  g.add(bake(carcass));
  // 안의 신발: 단순한 모양으로, 단마다 한 켤레(코가 문 쪽). 맨 위 단에는 신발 상자가 있어요.
  const cx = (S.x0 + S.x1) / 2, cz = (S.z0 + 0.008 + bodyZ) / 2;
  const innerShoe = (parent, x, y, st) => {
    const sh = new Group();
    const hl = 0.122, hw = 0.044;
    tint(box(sh, -hw, hw, 0, st.sole, -hl, hl, paint, { r: 0.009, cast: false }), st.soleColor);
    if (st.heel) tint(box(sh, -hw + 0.003, hw - 0.003, -0.0, st.sole + 0.012, -hl, -hl + 0.06, paint, { cast: false }), st.soleColor);
    if (st.kind === 'slipper') {
      const strap = dome(sh, hw + 0.001, 0.04, 0.055, 0, st.sole - 0.004, 0.035, paint);
      strap.castShadow = false;
      tint(strap, st.color);
    } else {
      tint(box(sh, -hw + 0.004, hw - 0.004, st.sole - 0.004, st.h, -hl + 0.005, 0.015, paint, { r: 0.02, cast: false }), st.color);
      const front = dome(sh, hw - 0.004, st.toe, 0.09, 0, st.sole - 0.002, 0.03, paint);
      front.castShadow = false;
      tint(front, st.color);
      const topY = st.shaft ? st.h + st.shaft - 0.012 : st.h;
      if (st.shaft) tint(cylinder(sh, 0.038, 0.041, st.shaft, paint, 0, st.h + st.shaft / 2 - 0.012, -0.068, { cast: false, segments: 16 }), st.color);
      const mouth = tint(cylinder(sh, 1, 1, 0.002, paint, 0, topY + 0.0006, -0.068, { cast: false, segments: 16 }), 0x17181b);
      mouth.scale.set(0.029, 1, st.shaft ? 0.031 : 0.04);
      if (st.stripe) tint(box(sh, -hw + 0.002, hw - 0.002, st.sole + 0.012, st.sole + 0.022, -0.03, 0.0, paint, { cast: false }), st.stripe);
    }
    sh.position.set(x, y, cz);
    parent.add(sh);
  };
  const STYLES = [
    { kind: 'boot', sole: 0.016, soleColor: 0x2a2623, color: 0x6b4a33, h: 0.07, toe: 0.05, shaft: 0.07 }, // 갈색 목 긴 신
    { kind: 'dress', sole: 0.008, soleColor: 0x151414, color: 0x1d1c1e, h: 0.052, toe: 0.036, heel: true }, // 검은 구두
    { kind: 'sneaker', sole: 0.02, soleColor: 0xeeeeea, color: 0xf2f1ec, h: 0.07, toe: 0.045, stripe: 0x8a8f98 }, // 흰 운동화
    { kind: 'sneaker', sole: 0.022, soleColor: 0xdedcd6, color: 0x6f757c, h: 0.068, toe: 0.044, stripe: 0xc9412f }, // 회색 운동화
    { kind: 'slipper', sole: 0.014, soleColor: 0x8f9aa3, color: 0x7d8992 }, // 실내 슬리퍼
  ];
  const inside = [new Group(), new Group()];
  tiers.forEach((t, i) => {
    if (!H.stock.shoeCabinet) return; // 안은 아직 비워 둬요(HOUSEHOLD.stock)
    const st = STYLES[i];
    if (st) {
      innerShoe(inside[t.bay], cx - 0.055, t.y, st);
      innerShoe(inside[t.bay], cx + 0.055, t.y, st);
    } else {
      // 신발 상자(상표 없는 누런 종이 상자)와 그 위의 구둣솔
      tint(box(inside[t.bay], cx - 0.1, cx + 0.085, t.y, t.y + 0.095, cz - 0.13, cz + 0.115, paint, { cast: false }), 0xb89a6e);
      tint(box(inside[t.bay], cx - 0.102, cx + 0.087, t.y + 0.07, t.y + 0.098, cz - 0.132, cz + 0.117, paint, { cast: false }), 0xc2a478);
    }
  });
  const insideBaked = inside.map((grp, i) => {
    const b = bake(grp);
    b.name = `신발장 안 (${i ? '위' : '아래'})`;
    b.visible = false;
    g.add(b);
    return b;
  });
  const doorW = S.x1 - S.x0 - 0.004, hingeX = S.x0 + 0.002;
  [[base + 0.002, mid - 0.002, '아래'], [mid + 0.002, S.h - 0.002, '위']].forEach(([y0, y1, name], i) => {
    const key = `shoeCabinet.${i ? 'upper' : 'lower'}.open`;
    parts.push(openable(ctx, g, {
      id: `shoeCabinet.${i ? 'upper' : 'lower'}`, name: `신발장 문 (${name})`, key,
      at: [hingeX, 0, S.z1], angle: -rad(O.shoeCabinet ?? 86), labels: ['신발장 열기', '신발장 닫기'],
      build: (p) => {
        box(p, 0, doorW, y0, y1, -doorT, 0, white, { r: 0.002 });
        // 손잡이: 두 문이 만나는 쪽, 벽 반대쪽 끝에 세로로
        const hy = i ? y0 + 0.03 : y1 - 0.13;
        box(p, doorW - 0.04, doorW - 0.028, hy, hy + 0.1, 0, 0.02, mat('metalHandle'), { r: 0.004 });
      },
      onMove: (k) => { insideBaked[i].visible = k > 0.001; },
      block: (a) => ({ x0: hingeX, z0: S.z1, x1: hingeX + doorW * Math.cos(a), z1: S.z1 - doorW * Math.sin(a) }),
    }));
  });

  // ── 페달 쓰레기통(주방 서쪽 끝, 2026-12-16 사용자 사진 「열어라」): 속이 빈 흰 몸통, 안통과 비닐봉지, 버린 종이,
  // 뒤쪽 경첩으로 열리는 짙은 뚜껑, 뚜껑이 열리면 눌리는 발판. 뚜껑·몸통·발판 어디를 눌러도 여닫혀요.
  const B = F.bin;
  const bx = (B.x0 + B.x1) / 2, bz = (B.z0 + B.z1) / 2, br = Math.min(B.x1 - B.x0, B.z1 - B.z0) / 2;
  const bodyH = B.h - 0.03;
  const binBody = new Group();
  binBody.name = '쓰레기통';
  const shell = new Mesh(new CylinderGeometry(br * 0.96, br * 0.9, bodyH, 28, 1, true), pw);
  shell.position.set(bx, bodyH / 2, bz);
  shell.castShadow = true;
  shell.receiveShadow = true;
  binBody.add(shell);
  cylinder(binBody, br * 0.9, br * 0.9, 0.012, pw, bx, 0.006, bz, { segments: 28, cast: false });
  // 안통(안쪽 면)과 비닐봉지: 위 테두리 밖으로 접어 넘긴 흰 봉지
  const liner = new MeshStandardMaterial({ color: 0xdcdedd, roughness: 0.6, side: BackSide });
  const inner = new Mesh(new CylinderGeometry(br * 0.93, br * 0.87, bodyH - 0.014, 28, 1, true), liner);
  inner.position.set(bx, bodyH / 2 + 0.007, bz);
  inner.receiveShadow = true;
  binBody.add(inner);
  const cuff = new Mesh(new TorusGeometry(br * 0.955, 0.006, 8, 32), pw);
  cuff.rotation.x = Math.PI / 2;
  cuff.position.set(bx, bodyH - 0.004, bz);
  binBody.add(cuff);
  // 버린 것: 구긴 종이 몇 덩이와 납작한 상자 조각
  const trash = new Group();
  for (const [dx, dz, y, r, hex] of !H.stock.bin ? [] : [[-0.03, 0.01, 0.2, 0.034, 0xf1efe8], [0.035, -0.025, 0.19, 0.03, 0xe9e6dc], [0.01, 0.04, 0.215, 0.026, 0xf6f4ee], [-0.02, -0.04, 0.17, 0.036, 0xded9cc]]) {
    const ball = new Mesh(new IcosahedronGeometry(r, 0), paint);
    ball.position.set(bx + dx, y, bz + dz);
    ball.rotation.set(dx * 30, dz * 40, y * 9);
    tint(ball, hex);
    trash.add(ball);
  }
  if (H.stock.bin) {
    const card = tint(box(trash, bx - 0.06, bx + 0.05, 0.14, 0.146, bz - 0.05, bz + 0.03, paint, { cast: false }), 0xb89a6e);
    card.rotation.set(0.5, 0.3, -0.35);
    cylinder(trash, br * 0.86, br * 0.84, 0.13, paint, bx, 0.085, bz, { segments: 20, cast: false }).userData.tint = 0xcfd0cc; // 아래에 찬 봉지 속
  }
  const trashBaked = bake(trash);
  trashBaked.visible = false;
  g.add(trashBaked);
  g.add(binBody);
  // 발판: 앞쪽 아래. 뚜껑이 열리면 앞이 내려가요.
  const pedal = new Group();
  pedal.position.set(bx, 0.022, B.z1 - 0.012);
  box(pedal, -0.05, 0.05, -0.01, 0.01, 0, 0.052, dark, { r: 0.006, moving: true });
  g.add(pedal);
  const binKey = 'bin.open';
  const hingeIn = 0.012; // 경첩을 벽에서 조금 띄워, 젖혀진 뚜껑이 북쪽 벽을 파고들지 않게 해요
  const binLid = openable(ctx, g, {
    id: 'bin.lid', name: '쓰레기통 뚜껑', key: binKey,
    at: [bx, bodyH, bz - br + hingeIn], axis: 'x', angle: -rad(O.binLid ?? 68), labels: ['쓰레기통 열기', '쓰레기통 닫기'], seconds: 0.35, redraw: 'shadows',
    build: (p) => {
      cylinder(p, br, br, 0.03, dark, 0, 0.015, br - hingeIn, { segments: 28 });
      cylinder(p, br * 0.9, br * 0.9, 0.004, dark, 0, -0.002, br - hingeIn, { segments: 28, cast: false }); // 뚜껑 안쪽 면
      box(p, -0.03, 0.03, 0.004, 0.026, -0.012, 0.004, dark, { r: 0.004, cast: false }); // 경첩
    },
    onMove: (k) => {
      trashBaked.visible = k > 0.001;
      pedal.rotation.x = 0.28 * k;
    },
  });
  parts.push(binLid);
  const binUse = { label: () => (ctx.state.get(binKey) ? '쓰레기통 닫기' : '쓰레기통 열기'), onUse: () => ctx.state.set(binKey, !ctx.state.get(binKey)) };
  ctx.interact.add(binBody, { id: 'bin.body', ...binUse });
  ctx.interact.add(pedal, { id: 'bin.pedal', ...binUse });

  // ── 멀티탭(책상 동쪽 옆판 안쪽 면)과 콘센트까지 가는 전선, 꽂혀 있는 노트북 충전 플러그
  // 2026-12-16 사용자 사진: 의자 쪽 발밑에 있던 것을 「걸어 다닐 때 안 보이게」 옮기고 자세히 만들었어요.
  // 옆판에 눕혀 붙여서 긴 쪽이 남북, 구멍이 서쪽(책상 밑 안쪽)을 봐요. 전선은 남쪽 끝에서 나와 옆판 앞 모서리를 돌아
  // 옆판과 벽 사이 틈으로 내려가요.
  const T = H.powerStrip, desk = F.desk;
  const panelX = desk.x1 - 0.065, panelFront = desk.z1 - 0.04; // 옆판의 안쪽 면과 앞(남쪽) 모서리
  const strip = new Group();
  const hl = T.len / 2, hw = T.w / 2, top = T.h;
  const amber = new MeshStandardMaterial({ color: 0xd8552a, emissive: 0xff5a1e, emissiveIntensity: 0.9, roughness: 0.4 });
  box(strip, -hl, hl, 0, top, -hw, hw, pw, { r: 0.007 });
  box(strip, -hl + 0.007, hl - 0.007, top - 0.001, top + 0.0012, -hw + 0.006, hw - 0.006, mat('switchPlate'), { cast: false, r: 0.0005 });
  // 불 들어오는 전원 스위치(북쪽 끝)
  box(strip, -hl + 0.016, -hl + 0.04, top, top + 0.003, -0.012, 0.012, dark, { cast: false, r: 0.001 });
  const rocker = box(strip, -hl + 0.018, -hl + 0.038, top + 0.002, top + 0.0062, -0.0095, 0.0095, amber, { cast: false, r: 0.0012 });
  rocker.rotation.z = -0.12;
  // 한국 콘센트 구멍: 오목한 둥근 자리의 짙은 고리, 핀 구멍 둘, 위아래 접지 쇠
  const pitch = (T.len - 0.125) / (T.sockets - 1), first = -hl + 0.075;
  const socketX = (i) => first + i * pitch;
  for (let i = 0; i < T.sockets; i++) {
    const x = socketX(i);
    cylinder(strip, 0.0195, 0.0195, 0.0012, mat('gasket'), x, top + 0.0016, 0, { cast: false, segments: 28 });
    cylinder(strip, 0.0168, 0.0168, 0.0012, pw, x, top + 0.0019, 0, { cast: false, segments: 28 });
    if (i === 1) continue; // 충전 플러그가 꽂힌 자리
    for (const dx of [-0.0095, 0.0095]) cylinder(strip, 0.0026, 0.0026, 0.001, dark, x + dx, top + 0.0024, 0, { cast: false, segments: 10 });
    for (const dz of [-0.0152, 0.0152]) box(strip, x - 0.003, x + 0.003, top + 0.0022, top + 0.0034, dz - 0.0012, dz + 0.0012, metal, { cast: false });
  }
  // 꽂힌 충전 플러그(둥근 흰 플러그)
  const px = socketX(1);
  cylinder(strip, 0.0172, 0.018, 0.022, pw, px, top + 0.0125, 0, { segments: 24 });
  cylinder(strip, 0.006, 0.0085, 0.009, pw, px, top + 0.028, 0, { cast: false, segments: 14 });
  // 전선이 나가는 목(남쪽 끝)
  const neck = cylinder(strip, 0.0052, 0.0068, 0.026, pw, hl + 0.011, top * 0.52, 0, { cast: false, segments: 14 });
  neck.rotation.z = Math.PI / 2;
  // 옆판에 눕혀 붙여요: 멀티탭의 긴 쪽(+x)이 남쪽(+Z), 구멍 쪽(+y)이 서쪽(-X)을 봐요.
  strip.quaternion.setFromRotationMatrix(new Matrix4().makeBasis(new Vector3(0, 0, 1), new Vector3(-1, 0, 0), new Vector3(0, -1, 0)));
  strip.position.set(panelX, T.y, T.z);
  const stripBaked = bake(strip);
  stripBaked.name = '멀티탭';
  g.add(stripBaked);

  const cord = (pts, r, material, name) => {
    const curve = new CatmullRomCurve3(pts.map(([x, y, z]) => new Vector3(x, y, z)), false, 'centripetal');
    const m = new Mesh(new TubeGeometry(curve, Math.max(24, pts.length * 14), r, 7), material);
    m.name = name;
    m.receiveShadow = true;
    m.userData.static = true;
    g.add(m);
    return m;
  };
  // 멀티탭 전선: 옆판 안쪽 면을 따라 남쪽으로, 옆판 앞 모서리를 돌아 벽과의 틈으로 내려가서, 걸레받이 앞 바닥을 따라
  // 콘센트를 지나 판 남쪽 옆으로 올라가 위 구멍에 꽂혀요(아래 구멍에는 스탠드 플러그가 꽂혀 있어요).
  const cr = 0.0034, wx = T.wallX - 0.021, sx = panelX - top * 0.52, zs = T.z + hl + 0.02;
  const gapX = (desk.x1 - 0.04 + T.wallX) / 2; // 옆판 바깥 면과 벽 사이 틈의 가운데
  const riseZ = T.plugZ + 0.05; // 콘센트 판(반 너비 3.5 cm)을 지나 남쪽 옆으로 올라가요(북쪽에서 오는 스탠드 전선과 엇갈리지 않게)
  cord([
    [sx, T.y, zs], [sx + 0.004, T.y - 0.008, zs + 0.05], [panelX - cr - 0.0005, T.y - 0.03, panelFront - 0.012],
    [panelX + 0.012, T.y - 0.045, panelFront + 0.011], [gapX - 0.004, T.y - 0.07, panelFront + 0.006], [gapX, T.y - 0.13, panelFront - 0.012],
    [gapX, 0.16, panelFront - 0.012], [gapX - 0.001, 0.03, panelFront + 0.005], [wx, cr, panelFront + 0.06], [wx, cr, panelFront + 0.13],
    [wx, cr, riseZ - 0.12], [wx, cr, riseZ - 0.025], [wx + 0.001, 0.04, riseZ], [wx + 0.004, 0.078, riseZ], [T.wallX - 0.0045, 0.115, riseZ],
    [T.wallX - 0.0045, T.plugY - 0.07, riseZ], [T.wallX - 0.009, T.plugY - 0.026, riseZ - 0.012], [T.wallX - 0.016, T.plugY - 0.008, T.plugZ + 0.012],
  ], cr, pw, '멀티탭 전선');
  // 위 구멍에 꽂힌 플러그(벽에서 튀어나온 둥근 몸통)
  const plug = cylinder(g, 0.018, 0.0172, 0.022, pw, T.wallX - 0.019, T.plugY, T.plugZ, { cast: false, segments: 24 });
  plug.rotation.z = Math.PI / 2;
  plug.name = '멀티탭 플러그';
  // 노트북 충전 줄: 플러그에서 나와 옆판을 타고 상판 밑으로 올라가요(상판 밑에서 끝나요).
  const plugZ = T.z + px, tipX = panelX - top - 0.033;
  cord([
    [tipX + 0.004, T.y, plugZ], [tipX - 0.008, T.y + 0.012, plugZ], [tipX - 0.004, T.y + 0.07, plugZ - 0.012],
    [panelX - 0.02, desk.h - 0.07, plugZ - 0.03], [panelX - 0.006, desk.h - 0.031, plugZ - 0.04],
  ], 0.0022, dark, '충전 줄');

  // ── 와이파이 공유기(책장 위): 몸통, 세운 안테나 둘, 초록 불
  const W = H.router;
  box(g, W.x - 0.11, W.x + 0.11, W.y, W.y + 0.035, W.z - 0.07, W.z + 0.07, dark, { r: 0.008 });
  for (const dz of [-0.06, 0.06]) cylinder(g, 0.006, 0.007, 0.17, dark, W.x - 0.1, W.y + 0.1, W.z + dz);
  const led = new MeshStandardMaterial({ color: 0x113311, emissive: 0x2bdc5a, emissiveIntensity: 1.4 });
  for (let i = 0; i < 3; i++) box(g, W.x + 0.112, W.x + 0.114, W.y + 0.015, W.y + 0.02, W.z - 0.03 + i * 0.02, W.z - 0.022 + i * 0.02, led, { cast: false });

  ctx.scene.add(g);
  return {
    object3d: g,
    update(dt) {
      for (const part of parts) part.update(dt);
    },
  };
}
