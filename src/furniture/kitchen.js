// 주방(2026-12-16, 3단계 2번): 책상 방 북쪽 벽, 현관문 동쪽. 앞면이 남쪽(방 안)을 봐요.
// 서쪽부터 드럼 세탁기(아래 수납장 자리)와 그 위 2구 인덕션, 스테인리스 개수대와 수도꼭지, 밥솥,
// 동쪽 끝 냉장고와 그 위 전자레인지. 위 수납장과 그 밑 얇은 후드, 상판과 위 수납장 사이 벽에는 타일 판이 있어요.
// 자리와 크기는 src/layout.js의 FURNITURE.kitchen·fridge예요.
//
// 눌러 쓰는 것(2026-12-16, 사용자 사진): 위·아래 수납장 문 두 짝씩, 전자레인지 문, 냉장고 위(냉동)·아래(냉장) 문,
// 세탁기 문과 세탁(조작판을 누르면 통이 돌아요), 밥솥 뚜껑, 수도꼭지(물이 흘러요). 개수대에는 배수구가 있어요.
// 문 안쪽의 것들은 문이 열렸을 때만 그려요. 색이 여러 가지인 작은 물건은 꼭짓점 색으로 한 번에 그려요.
import {
  BackSide, CanvasTexture, CylinderGeometry, Group, Mesh, MeshStandardMaterial, PlaneGeometry, RepeatWrapping, RingGeometry,
  SRGBColorSpace, SphereGeometry, TorusGeometry,
} from 'three';
import { bake, box, cylinder } from '../world/util.js';
import { openable } from './openable.js';

const PI = Math.PI;
const rad = (d) => (d * PI) / 180;

export function create(ctx) {
  const F = ctx.layout.FURNITURE;
  const STOCK = ctx.layout.HOUSEHOLD.stock; // 안을 채웠는지(지금은 먹을 것만 조금)
  const k = F.kitchen, f = F.fridge;
  if (!k || !f) return {};
  const U = k.use;
  const mat = (n) => ctx.materials.get(n);
  const white = mat('furnitureWhite'), top = mat('counterTop'), steel = mat('steel'), dark = mat('plasticDark');
  const handle = mat('metalHandle'), chrome = mat('chrome'), appliance = mat('appliance'), pw = mat('plasticWhite'), gasket = mat('gasket');
  const g = new Group();
  g.name = k.name;
  const fixed = new Group(); // 움직이지 않는 것: 끝에서 재질별로 합쳐요
  const parts = []; // 여닫는 것
  const ticks = []; // 매 프레임 움직이는 것

  // 색이 여러 가지인 작은 물건: 재질 하나에 꼭짓점 색으로 칠해요(bake가 tint를 읽어요).
  const paintOf = (o = {}) => new MeshStandardMaterial({ vertexColors: true, roughness: 0.55, ...o });
  const clearOf = (o = {}) => new MeshStandardMaterial({ vertexColors: true, transparent: true, opacity: 0.5, roughness: 0.12, depthWrite: false, ...o });
  const tint = (mesh, hex) => { mesh.userData.tint = hex; return mesh; };
  const B = (p, m, hex, x0, x1, y0, y1, z0, z1, o = {}) => tint(box(p, x0, x1, y0, y1, z0, z1, m, { cast: false, ...o }), hex);
  const C = (p, m, hex, r0, r1, h, x, y, z, o = {}) => tint(cylinder(p, r0, r1, h, m, x, y, z, { cast: false, segments: 16, ...o }), hex);
  const S = (p, m, hex, r, x, y, z, sx = 1, sy = 1, sz = 1) => {
    const mesh = new Mesh(new SphereGeometry(r, 14, 10), m);
    mesh.position.set(x, y, z);
    mesh.scale.set(sx, sy, sz);
    p.add(mesh);
    return tint(mesh, hex);
  };
  const lay = (mesh) => { mesh.rotation.x = PI / 2; return mesh; }; // 세운 원기둥을 남쪽(방 안)을 보게 눕혀요
  /** 안쪽 물건 묶음: 합쳐서 g에 넣고, 문이 열렸을 때만 보이게 해요. */
  const inside = (build) => {
    const tmp = new Group();
    build(tmp);
    const baked = bake(tmp);
    baked.visible = false;
    g.add(baked);
    return baked;
  };

  const front = k.z1; // 앞면(문짝 바깥면)
  const body = front - 0.02; // 몸통 앞(문짝 두께 2 cm)
  const toe = 0.1, topT = 0.03, topY = k.h, t = 0.018;
  const baseTop = topY - topT;
  const [wx0, wx1] = k.washer;
  const [sx0, sx1] = k.sink;
  const stuff = paintOf(), stuffClear = clearOf(); // 수납장 안 물건

  // ── 아래 수납장(개수대 밑): 걸레받이 자리, 속이 빈 몸통, 문짝 두 짝
  box(fixed, wx1, k.x1, 0, toe, k.z0, body - 0.06, white);
  // 짙은 걸레받이 판은 흰 받침보다 5 mm 앞으로 나와요(같은 면에 겹치면 빗금 무늬가 생겨요).
  box(fixed, wx1 + 0.002, k.x1 - 0.002, 0, toe - 0.002, body - 0.06, body - 0.055, dark, { cast: false });
  box(fixed, wx1, wx1 + t, toe, baseTop, k.z0, body, white);
  box(fixed, k.x1 - t, k.x1, toe, baseTop, k.z0, body, white);
  box(fixed, wx1 + t, k.x1 - t, toe, toe + t, k.z0, body, white);
  box(fixed, wx1 + t, k.x1 - t, toe + t, baseTop, k.z0, k.z0 + 0.008, white, { cast: false });
  box(fixed, wx1 + t, k.x1 - t, baseTop - 0.05, baseTop, body - t, body, white, { cast: false }); // 문 위 가로대
  const half = (wx1 + k.x1) / 2;
  const baseDoors = ['w', 'e'].map((side) => {
    const dir = side === 'w' ? 1 : -1; // 닫힌 문이 경첩에서 뻗는 방향(x)
    const hingeX = side === 'w' ? wx1 + 0.002 : k.x1 - 0.002, w = half - wx1 - 0.004;
    return openable(ctx, g, {
      id: `kitchen.base.${side}`, name: `주방 아래 수납장 문 (${side === 'w' ? '서쪽' : '동쪽'})`, key: `kitchen.base.${side}.open`,
      at: [hingeX, 0, body], angle: -dir * rad(side === 'w' ? U.base : U.baseEast), labels: ['수납장 열기', '수납장 닫기'],
      build: (p) => {
        box(p, Math.min(0, dir * w), Math.max(0, dir * w), toe + 0.003, baseTop - 0.004, 0, 0.02, white, { r: 0.002 });
        const hx = (dir * w) / 2;
        box(p, hx - 0.07, hx + 0.07, baseTop - 0.06, baseTop - 0.048, 0.02, 0.042, handle, { r: 0.004 });
      },
      block: (a) => ({ x0: hingeX, z0: body, x1: hingeX + dir * w * Math.cos(a), z1: body - dir * w * Math.sin(a) }),
    });
  });
  parts.push(...baseDoors);

  // ── 상판(개수대 자리는 비우고 네 조각으로)
  const sz0 = 0.1, sz1 = 0.5; // 개수대 구멍(z)
  box(fixed, k.x0, sx0, baseTop, topY, k.z0, front + 0.01, top);
  box(fixed, sx1, k.x1, baseTop, topY, k.z0, front + 0.01, top);
  box(fixed, sx0, sx1, baseTop, topY, k.z0, sz0, top);
  box(fixed, sx0, sx1, baseTop, topY, sz1, front + 0.01, top);
  // 개수대(스테인리스 그릇: 바닥과 네 벽)
  const depth = 0.19, st = 0.006, bowlY = topY - depth;
  box(fixed, sx0, sx1, bowlY - st, bowlY, sz0, sz1, steel, { cast: false });
  box(fixed, sx0, sx0 + st, bowlY, topY - 0.002, sz0, sz1, steel, { cast: false });
  box(fixed, sx1 - st, sx1, bowlY, topY - 0.002, sz0, sz1, steel, { cast: false });
  box(fixed, sx0, sx1, bowlY, topY - 0.002, sz0, sz0 + st, steel, { cast: false });
  box(fixed, sx0, sx1, bowlY, topY - 0.002, sz1 - st, sz1, steel, { cast: false });
  // 배수구: 반짝이는 테, 짙은 거름망 자리, 거름망의 살 여섯과 가운데 꼭지
  const dcx = (sx0 + sx1) / 2, dcz = (sz0 + sz1) / 2 + 0.05;
  cylinder(fixed, 0.045, 0.045, 0.003, chrome, dcx, bowlY + 0.0015, dcz, { cast: false, segments: 28 });
  cylinder(fixed, 0.035, 0.035, 0.002, dark, dcx, bowlY + 0.0034, dcz, { cast: false, segments: 24 });
  for (let i = 0; i < 3; i++) {
    const spoke = box(fixed, -0.033, 0.033, 0, 0.002, -0.0025, 0.0025, chrome, { cast: false });
    spoke.position.set(dcx, bowlY + 0.0052, dcz);
    spoke.rotation.y = (i * PI) / 3;
  }
  cylinder(fixed, 0.0055, 0.0075, 0.013, chrome, dcx, bowlY + 0.011, dcz, { cast: false, segments: 12 });
  // 개수대 밑(수납장 안에서 보여요): 배수관과 병 모양 트랩, 벽으로 가는 관, 물 호스 둘과 잠금 밸브
  cylinder(fixed, 0.02, 0.02, 0.1, pw, dcx, bowlY - st - 0.05, dcz, { cast: false });
  cylinder(fixed, 0.034, 0.03, 0.09, pw, dcx, bowlY - st - 0.145, dcz, { cast: false });
  lay(cylinder(fixed, 0.02, 0.02, dcz - 0.008, pw, dcx, bowlY - st - 0.145, (dcz + 0.008) / 2, { cast: false }));
  lay(cylinder(fixed, 0.036, 0.036, 0.01, pw, dcx, bowlY - st - 0.145, k.z0 + 0.013, { cast: false }));
  const fx = (sx0 + sx1) / 2, fz = sz0 - 0.045;
  for (const s of [-1, 1]) {
    cylinder(fixed, 0.006, 0.006, baseTop - 0.47, chrome, fx + s * 0.035, (baseTop + 0.47) / 2, fz - 0.01, { cast: false, segments: 10 });
    lay(cylinder(fixed, 0.012, 0.012, 0.05, chrome, fx + s * 0.035, 0.46, k.z0 + 0.033, { cast: false, segments: 12 }));
    B(fixed, stuff, s < 0 ? 0xc8453a : 0x3a6fc8, fx + s * 0.035 - 0.012, fx + s * 0.035 + 0.012, 0.47, 0.478, k.z0 + 0.04, k.z0 + 0.064);
  }
  // 수납장 바닥의 물건: 주방 세제, 뿌리는 세제, 양동이와 수세미, 냄비
  const by = toe + t;
  const baseIn = inside((p) => {
    if (!STOCK.kitchenBase) return;
    C(p, stuffClear, 0x6fcf8a, 0.04, 0.04, 0.2, wx1 + 0.1, by + 0.1, 0.45);
    C(p, stuff, 0xf4f4f0, 0.014, 0.018, 0.045, wx1 + 0.1, by + 0.222, 0.45);
    B(p, stuff, 0xbfd9ee, wx1 + 0.16, wx1 + 0.23, by, by + 0.19, 0.42, 0.48, { r: 0.012 });
    B(p, stuff, 0x2f3338, wx1 + 0.175, wx1 + 0.225, by + 0.19, by + 0.245, 0.435, 0.5, { r: 0.008 });
    C(p, stuff, 0x8fb8e8, 0.11, 0.09, 0.2, k.x1 - 0.18, by + 0.1, 0.42, { segments: 24 });
    B(p, stuff, 0xf0d24a, k.x1 - 0.23, k.x1 - 0.13, by + 0.2, by + 0.235, 0.38, 0.45, { r: 0.008 });
    C(p, stuff, 0xb9bcbe, 0.1, 0.1, 0.1, k.x1 - 0.2, by + 0.05, 0.15, { segments: 24 });
    C(p, stuff, 0xa9acae, 0.103, 0.103, 0.008, k.x1 - 0.2, by + 0.104, 0.15, { segments: 24 });
    C(p, stuff, 0x2a2c2f, 0.012, 0.012, 0.02, k.x1 - 0.2, by + 0.118, 0.15, { segments: 10 });
  });

  // ── 수도꼭지: 뒤쪽 받침, 세운 몸통, 앞으로 굽은 꼭지. 누르면 손잡이가 올라가고 물이 흘러요.
  const tapKey = 'kitchen.tap.on';
  const tapParts = new Group();
  cylinder(tapParts, 0.025, 0.028, 0.03, chrome, fx, topY + 0.015, fz);
  cylinder(tapParts, 0.014, 0.014, 0.3, chrome, fx, topY + 0.18, fz);
  box(tapParts, fx - 0.012, fx + 0.012, topY + 0.31, topY + 0.335, fz, fz + 0.2, chrome, { r: 0.01 });
  cylinder(tapParts, 0.011, 0.011, 0.05, chrome, fx, topY + 0.3, fz + 0.195);
  const tap = bake(tapParts);
  tap.name = '수도꼭지';
  g.add(tap);
  const lever = new Group();
  lever.name = '수도꼭지 손잡이';
  lever.position.set(fx + 0.012, topY + 0.2075, fz);
  box(lever, 0, 0.108, -0.0075, 0.0075, -0.008, 0.008, chrome, { r: 0.005, moving: true });
  g.add(lever);
  const streak = streakTexture();
  const waterMat = new MeshStandardMaterial({ color: 0xe4f3fb, map: streak, transparent: true, opacity: 0.6, roughness: 0.05, depthWrite: false });
  const wy0 = bowlY + 0.002, wy1 = topY + 0.277, wz = fz + 0.195;
  const stream = new Mesh(new CylinderGeometry(0.0062, 0.0085, wy1 - wy0, 12, 1, true), waterMat);
  stream.name = '물줄기';
  stream.position.set(fx, (wy0 + wy1) / 2, wz);
  stream.visible = false;
  g.add(stream);
  const ripples = [0, 0.5].map((phase) => {
    const m = new Mesh(new RingGeometry(0.012, 0.018, 24), new MeshStandardMaterial({ color: 0xf2fbff, transparent: true, opacity: 0.5, roughness: 0.05, depthWrite: false }));
    m.rotation.x = -PI / 2;
    m.position.set(fx, bowlY + 0.0015, wz);
    m.visible = false;
    m.userData.phase = phase;
    g.add(m);
    return m;
  });
  const tapUse = { label: () => (ctx.state.get(tapKey) ? '물 잠그기' : '물 틀기'), onUse: () => ctx.state.set(tapKey, !ctx.state.get(tapKey)) };
  ctx.interact.add(tap, { id: 'kitchen.tap', ...tapUse });
  ctx.interact.add(lever, { id: 'kitchen.tap.lever', ...tapUse });
  let flow = ctx.state.get(tapKey) ? 1 : 0, clock = 0;
  ticks.push((dt) => {
    const target = ctx.state.get(tapKey) ? 1 : 0;
    if (flow === target && !target) return;
    flow = flow < target ? Math.min(target, flow + dt / 0.25) : Math.max(target, flow - dt / 0.2);
    lever.rotation.z = 0.5 * flow;
    stream.visible = flow > 0;
    // 물줄기는 꼭지에서 아래로 자라요
    stream.scale.y = Math.max(0.001, flow);
    stream.position.y = wy1 - ((wy1 - wy0) * flow) / 2;
    clock += dt;
    streak.offset.y = (clock * 2.4) % 1;
    for (const r of ripples) {
      const u = (clock * 1.6 + r.userData.phase) % 1;
      r.visible = flow >= 1;
      r.scale.setScalar(1 + u * 3.2);
      r.material.opacity = 0.5 * (1 - u);
    }
  });

  // ── 세탁기(드럼): 흰 몸통과 둥근 구멍이 난 앞판, 고무 테, 구멍 뚫린 통, 둥근 유리 문, 위 조작판
  const wf = front - 0.005, wall = 0.03;
  const W = { x0: wx0 + 0.02, x1: wx1 - 0.004, y0: 0.02, y1: baseTop - 0.006, z0: k.z0 + 0.02 };
  const dx = (wx0 + wx1) / 2 + 0.01, dy = 0.4, hole = 0.17, drumR = 0.19, drumLen = 0.34, bootLen = 0.055;
  box(fixed, wx0, wx0 + 0.018, 0, baseTop, k.z0, front, white); // 세탁기 칸 서쪽 옆판
  box(fixed, W.x0, W.x0 + wall, W.y0, W.y1, W.z0, wf - wall, pw);
  box(fixed, W.x1 - wall, W.x1, W.y0, W.y1, W.z0, wf - wall, pw);
  box(fixed, W.x0 + wall, W.x1 - wall, W.y1 - wall, W.y1, W.z0, wf - wall, pw);
  box(fixed, W.x0 + wall, W.x1 - wall, W.y0, W.y0 + wall, W.z0, wf - wall, pw);
  box(fixed, W.x0 + wall, W.x1 - wall, W.y0 + wall, W.y1 - wall, W.z0, W.z0 + wall, pw, { cast: false });
  // 앞판: 네모 구멍을 남긴 네 조각과, 그 귀퉁이를 덮어 둥근 구멍으로 만드는 고리
  box(fixed, W.x0, W.x1, W.y0, dy - hole, wf - wall, wf, pw);
  box(fixed, W.x0, W.x1, dy + hole, W.y1, wf - wall, wf, pw);
  box(fixed, W.x0, dx - hole, dy - hole, dy + hole, wf - wall, wf, pw);
  box(fixed, dx + hole, W.x1, dy - hole, dy + hole, wf - wall, wf, pw);
  const ring = new Mesh(new RingGeometry(hole - 0.004, hole * 1.45, 48), pw);
  ring.position.set(dx, dy, wf + 0.0008);
  ring.receiveShadow = true;
  fixed.add(ring);
  // 고무 테(구멍 안쪽 면)와 통으로 이어지는 턱
  const bootMat = gasket.clone();
  bootMat.side = BackSide;
  const boot = lay(new Mesh(new CylinderGeometry(hole - 0.004, hole + 0.008, bootLen, 40, 1, true), bootMat));
  boot.position.set(dx, dy, wf - bootLen / 2);
  fixed.add(boot);
  const lip = new Mesh(new RingGeometry(hole + 0.008, drumR, 40), gasket);
  lip.position.set(dx, dy, wf - bootLen);
  fixed.add(lip);
  // 통(돌아요): 구멍 뚫린 스테인리스 안쪽 면, 뒤판, 빨래를 들어 올리는 턱 셋, 빨래 몇 점
  const drumMat = new MeshStandardMaterial({ color: 0xb8bbbd, roughness: 0.3, metalness: 1, side: BackSide, map: dotTexture() });
  drumMat.map.repeat.set(26, 7);
  const drum = new Group();
  drum.name = '세탁기 통';
  drum.position.set(dx, dy, wf - bootLen);
  const drumParts = new Group();
  const shell = lay(new Mesh(new CylinderGeometry(drumR, drumR, drumLen, 40, 1, true), drumMat));
  shell.position.z = -drumLen / 2;
  drumParts.add(shell);
  lay(cylinder(drumParts, drumR, drumR, 0.004, steel, 0, 0, -drumLen, { cast: false, segments: 40 }));
  for (let i = 0; i < 3; i++) {
    const a = (i * 2 * PI) / 3 + 0.4;
    const lifter = box(drumParts, -0.016, 0.016, -0.013, 0.013, -drumLen / 2 + 0.02, drumLen / 2 - 0.02, steel, { cast: false, r: 0.008 });
    lifter.position.set((drumR - 0.012) * Math.cos(a), (drumR - 0.012) * Math.sin(a), -drumLen / 2);
    lifter.rotation.z = a - PI / 2;
  }
  if (STOCK.washer) {
    const cloth = paintOf({ roughness: 0.95 });
    S(drumParts, cloth, 0xf2f1ec, 0.075, -0.03, -drumR + 0.055, -0.14, 1.3, 0.62, 1.1);
    S(drumParts, cloth, 0x9db7d6, 0.065, 0.07, -drumR + 0.06, -0.2, 1.2, 0.6, 1.0);
    S(drumParts, cloth, 0xcfc8ba, 0.06, 0.02, -drumR + 0.085, -0.24, 1.1, 0.55, 1.2);
    S(drumParts, cloth, 0x6f7c8c, 0.055, -0.09, -drumR + 0.075, -0.24, 1.0, 0.6, 1.0);
  }
  drum.add(bake(drumParts));
  g.add(drum);
  // 조작판: 글자 창과 다이얼. 누르면 세탁을 시작하거나 멈춰요.
  const runKey = 'kitchen.washer.on', washerDoorKey = 'kitchen.washer.open';
  const disp = makeDisplay();
  const panel = new Group();
  panel.name = '세탁기 조작판';
  box(panel, wx0 + 0.05, wx0 + 0.2, baseTop - 0.07, baseTop - 0.035, wf, wf + 0.004, dark, { cast: false, moving: true });
  const screen = new Mesh(new PlaneGeometry(0.14, 0.029), disp.material);
  screen.position.set(wx0 + 0.125, baseTop - 0.0525, wf + 0.0045);
  panel.add(screen);
  lay(cylinder(panel, 0.028, 0.028, 0.02, mat('lampFrame'), wx1 - 0.12, baseTop - 0.052, wf + 0.008, { moving: true }));
  lay(cylinder(panel, 0.006, 0.006, 0.003, pw, wx1 - 0.12, baseTop - 0.033, wf + 0.0185, { cast: false, moving: true }));
  g.add(panel);
  ctx.interact.add(panel, {
    id: 'kitchen.washer.run',
    label: () => (ctx.state.get(runKey) ? '세탁 멈추기' : '세탁 시작'),
    onUse: () => {
      const on = !ctx.state.get(runKey);
      if (on) ctx.state.set(washerDoorKey, false); // 문을 닫고 돌려요
      ctx.state.set(runKey, on);
    },
  });
  // 둥근 문: 서쪽에 경첩, 짙은 테와 속이 비치는 짙은 유리, 손잡이
  const doorR = 0.2, hingeWX = dx - doorR;
  const washerGlass = new MeshStandardMaterial({ color: 0x0b0d10, transparent: true, opacity: 0.74, roughness: 0.06, depthWrite: false });
  const washerDoor = openable(ctx, g, {
    id: 'kitchen.washer.door', name: '세탁기 문', key: washerDoorKey,
    at: [hingeWX, dy, wf + 0.004], angle: -rad(U.washer), labels: ['세탁기 문 열기', '세탁기 문 닫기'],
    canUse: () => !ctx.state.get(runKey), lockedLabel: '세탁 중이에요',
    build: (p) => {
      const rim = new Mesh(new TorusGeometry(0.178, 0.027, 12, 44), gasket);
      rim.scale.z = 0.6;
      rim.position.set(doorR, 0, 0.012);
      rim.castShadow = true;
      p.add(rim);
      lay(cylinder(p, 0.153, 0.153, 0.01, washerGlass, doorR, 0, 0.014, { cast: false, segments: 40 }));
      box(p, doorR + 0.165, doorR + 0.2, -0.04, 0.04, 0.018, 0.034, dark, { r: 0.006, cast: false });
      box(p, -0.012, 0.022, -0.05, 0.05, -0.004, 0.02, appliance, { r: 0.004, cast: false });
    },
    block: (a) => ({ x0: hingeWX, z0: wf, x1: hingeWX + 2 * doorR * Math.cos(a), z1: wf - 2 * doorR * Math.sin(a) }),
  });
  parts.push(washerDoor);
  // 세탁: 처음에는 방향을 바꿔 가며 천천히 구르고, 끝에는 빠르게 돌아 물을 짜요. 남은 시간이 글자 창에 나와요.
  let left = 0, doneFor = 0, spin = 0;
  ticks.push((dt) => {
    const on = !!ctx.state.get(runKey);
    if (!on) {
      left = 0;
      if (doneFor > 0) { doneFor -= dt; disp.show('끝'); } else disp.show('');
      if (Math.abs(spin) > 0.02) { spin *= Math.max(0, 1 - dt * 2.5); drum.rotation.z += spin * dt; }
      return;
    }
    if (left <= 0) left = U.washSeconds; // 방금 켰어요
    if (washerDoor.amount > 0) { disp.show('문 닫는 중'); return; }
    left -= dt;
    if (left <= 0) { ctx.state.set(runKey, false); doneFor = 8; return; }
    const gone = U.washSeconds - left, wringing = left < U.washSeconds * 0.3;
    const target = wringing ? 24 : (gone % 5 < 4 ? (Math.floor(gone / 5) % 2 ? -2.6 : 2.6) : 0);
    spin += (target - spin) * Math.min(1, dt * (wringing ? 0.7 : 3));
    drum.rotation.z += spin * dt;
    const s = Math.ceil(left);
    disp.show(`${wringing ? '탈수' : '세탁'} ${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`);
  });

  // ── 인덕션(세탁기 위 상판): 검은 유리판과 두 화구 테
  const ix0 = wx0 + 0.06, ix1 = wx1 - 0.04, iz0 = 0.06, iz1 = 0.54;
  box(fixed, ix0, ix1, topY, topY + 0.006, iz0, iz1, dark, { cast: false });
  for (const zc of [iz0 + 0.13, iz1 - 0.13]) {
    cylinder(fixed, 0.095, 0.095, 0.001, mat('laptopKeys'), (ix0 + ix1) / 2, topY + 0.0065, zc, { cast: false, segments: 36 });
    cylinder(fixed, 0.085, 0.085, 0.0012, dark, (ix0 + ix1) / 2, topY + 0.007, zc, { cast: false, segments: 36 });
  }

  // ── 밥솥(개수대와 냉장고 사이 상판): 몸통, 안솥과 밥, 뒤에 경첩이 달린 뚜껑
  const rx = (sx1 + k.x1) / 2 + 0.02, rz = 0.3, ry = topY + 0.2;
  const potOut = new Mesh(new CylinderGeometry(0.125, 0.12, 0.2, 32, 1, true), pw);
  potOut.position.set(rx, topY + 0.1, rz);
  potOut.castShadow = true;
  fixed.add(potOut);
  const potRim = new Mesh(new RingGeometry(0.098, 0.125, 32), pw);
  potRim.rotation.x = -PI / 2;
  potRim.position.set(rx, ry, rz);
  fixed.add(potRim);
  box(fixed, rx - 0.04, rx + 0.04, topY + 0.13, topY + 0.17, rz + 0.12, rz + 0.127, dark, { cast: false });
  const potMat = new MeshStandardMaterial({ color: 0x1d1e21, roughness: 0.45, metalness: 0.4, side: BackSide });
  const rice = paintOf({ roughness: 1 });
  const cookerIn = inside((p) => {
    const pot = new Mesh(new CylinderGeometry(0.098, 0.092, 0.13, 28, 1, true), potMat);
    pot.position.set(rx, ry - 0.065, rz);
    p.add(pot);
    C(p, rice, 0xfbfaf4, 0.093, 0.093, 0.012, rx, ry - 0.05, rz, { segments: 24 });
    // 밥알 덩이: 고르지 않게 살짝 솟은 자리
    for (const [ox, oz, r] of [[0, 0, 0.05], [0.04, 0.03, 0.035], [-0.045, 0.02, 0.03], [0.01, -0.05, 0.034], [-0.03, -0.035, 0.03], [0.05, -0.03, 0.026]]) {
      S(p, rice, 0xfdfcf7, r, rx + ox, ry - 0.046, rz + oz, 1, 0.28, 1);
    }
  });
  // 뚜껑을 열고 밥을 누르면 먹어요(생활 수치의 배고픔이 줄어요).
  ctx.interact.add(cookerIn, { id: 'kitchen.cooker.eat', label: '밥 먹기', onUse: () => ctx.life?.eat('rice') });
  // 뚜껑 안쪽 쇠판: 거울 같은 쇠 재질은 방 안에서 검게 보여서, 밝은 회색의 무딘 쇠로 그려요.
  const lidPlate = new MeshStandardMaterial({ color: 0xc4c7c9, roughness: 0.42, metalness: 0.25 });
  const lid = openable(ctx, g, {
    id: 'kitchen.cooker', name: '밥솥 뚜껑', key: 'kitchen.cooker.open',
    at: [rx, ry, rz - 0.116], axis: 'x', angle: -rad(U.cooker), labels: ['밥솥 열기', '밥솥 닫기'], seconds: 0.5, redraw: 'shadows',
    build: (p) => {
      cylinder(p, 0.118, 0.125, 0.04, pw, 0, 0.02, 0.116, { segments: 32 });
      box(p, -0.05, 0.05, 0.035, 0.055, 0.101, 0.131, dark, { r: 0.008 });
      cylinder(p, 0.092, 0.092, 0.003, lidPlate, 0, -0.0015, 0.116, { cast: false, segments: 28 }); // 뚜껑 안쪽 쇠판
      cylinder(p, 0.008, 0.008, 0.006, dark, 0.06, 0.043, 0.06, { cast: false, segments: 10 }); // 김 빼는 구멍
    },
  });
  parts.push(lid);

  // ── 뒷벽 타일 판(상판과 위 수납장 사이)
  const up = k.upper;
  box(fixed, k.x0, k.x1, topY, up.y0, k.z0, k.z0 + 0.006, mat('backsplash'), { cast: false });

  // ── 위 수납장: 속이 빈 몸통과 선반, 문짝 두 짝, 아래 얇은 후드(인덕션 위)
  const ud = k.z0 + up.depth, uf = ud - 0.02, xm = (k.x0 + k.x1) / 2, ym = (up.y0 + up.y1) / 2;
  box(fixed, k.x0, k.x0 + t, up.y0, up.y1, k.z0, uf, white);
  box(fixed, k.x1 - t, k.x1, up.y0, up.y1, k.z0, uf, white);
  box(fixed, xm - t / 2, xm + t / 2, up.y0 + t, up.y1 - t, k.z0, uf - 0.002, white, { cast: false });
  box(fixed, k.x0 + t, k.x1 - t, up.y1 - t, up.y1, k.z0, uf, white);
  box(fixed, k.x0 + t, k.x1 - t, up.y0, up.y0 + t, k.z0, uf, white);
  box(fixed, k.x0 + t, k.x1 - t, up.y0 + t, up.y1 - t, k.z0, k.z0 + 0.008, white, { cast: false });
  box(fixed, k.x0 + t, k.x1 - t, ym - t / 2, ym + t / 2, k.z0 + 0.008, uf - 0.02, white, { cast: false });
  box(fixed, wx0, wx1, up.y0 - 0.06, up.y0, k.z0, ud + 0.02, appliance, { r: 0.006 });
  box(fixed, wx0 + 0.04, wx1 - 0.04, up.y0 - 0.062, up.y0 - 0.06, k.z0 + 0.08, ud - 0.02, dark, { cast: false });
  const upperDoors = ['w', 'e'].map((side) => {
    const dir = side === 'w' ? 1 : -1;
    const hingeX = side === 'w' ? k.x0 + 0.002 : k.x1 - 0.002, w = xm - k.x0 - 0.004;
    return openable(ctx, g, {
      id: `kitchen.upper.${side}`, name: `주방 위 수납장 문 (${side === 'w' ? '서쪽' : '동쪽'})`, key: `kitchen.upper.${side}.open`,
      at: [hingeX, 0, uf], angle: -dir * rad(side === 'w' ? U.upper : U.upperEast), labels: ['수납장 열기', '수납장 닫기'],
      build: (p) => {
        box(p, Math.min(0, dir * w), Math.max(0, dir * w), up.y0 + 0.003, up.y1 - 0.003, 0, 0.02, white, { r: 0.002 });
        // 손잡이는 두 문이 만나는 쪽 아래에 달아요
        const h0 = dir * (w - 0.24), h1 = dir * (w - 0.1);
        box(p, Math.min(h0, h1), Math.max(h0, h1), up.y0 + 0.035, up.y0 + 0.047, 0.02, 0.042, handle, { r: 0.004 });
      },
    });
  });
  parts.push(...upperDoors);
  // 안의 그릇들: 아래 칸에 밥그릇·컵·접시·유리잔·냄비, 위 칸에 양념 통과 마른 먹거리 상자
  const s0 = up.y0 + t, s1 = ym + t / 2;
  const upperIn = inside((p) => {
    if (!STOCK.kitchenUpper) return;
    for (const cx of [k.x0 + 0.14, k.x0 + 0.31]) {
      for (let i = 0; i < 4; i++) C(p, stuff, i % 2 ? 0xf6f5f0 : 0xeceae2, 0.068, 0.042, 0.034, cx, s0 + 0.017 + i * 0.014, 0.17, { segments: 20 });
    }
    for (const [i, hex] of [0xf3f2ec, 0xbcd0e0, 0xf3f2ec, 0xe7c9b0].entries()) C(p, stuff, hex, 0.036, 0.03, 0.085, k.x0 + 0.46 + (i % 2) * 0.09, s0 + 0.0425, 0.1 + Math.floor(i / 2) * 0.1);
    for (let i = 0; i < 6; i++) C(p, stuff, 0xf7f6f1, 0.11, 0.07, 0.01, xm + 0.16, s0 + 0.005 + i * 0.011, 0.17, { segments: 28 });
    for (let i = 0; i < 4; i++) C(p, stuffClear, 0xdcecf2, 0.032, 0.027, 0.11, xm + 0.33 + (i % 2) * 0.08, s0 + 0.055, 0.1 + Math.floor(i / 2) * 0.09);
    C(p, stuff, 0xb9bcbe, 0.09, 0.09, 0.12, k.x1 - 0.14, s0 + 0.06, 0.16, { segments: 24 });
    // 위 칸
    for (const [i, hex] of [0xd9b56a, 0x9a5a3a, 0xe8e0c8].entries()) {
      C(p, stuffClear, hex, 0.045, 0.045, 0.15, k.x0 + 0.1 + i * 0.12, s1 + 0.075, 0.14);
      C(p, stuff, 0xb7b9bb, 0.047, 0.047, 0.018, k.x0 + 0.1 + i * 0.12, s1 + 0.159, 0.14);
    }
    B(p, stuff, 0xe3c7a0, k.x0 + 0.46, k.x0 + 0.6, s1, s1 + 0.24, 0.07, 0.14, { r: 0.004 });
    B(p, stuff, 0xa9c6a0, xm + 0.06, xm + 0.14, s1, s1 + 0.2, 0.06, 0.22, { r: 0.004 });
    B(p, stuff, 0xd8a0a0, xm + 0.16, xm + 0.24, s1, s1 + 0.17, 0.06, 0.2, { r: 0.004 });
    B(p, stuff, 0xf0ece0, xm + 0.3, xm + 0.52, s1, s1 + 0.09, 0.06, 0.24, { r: 0.006 });
    B(p, stuff, 0xf0ece0, xm + 0.31, xm + 0.51, s1 + 0.09, s1 + 0.17, 0.07, 0.23, { r: 0.006 });
  });

  // ── 냉장고(동쪽 끝): 은회색 몸통, 위 냉동칸·아래 냉장칸. 문은 동쪽(벽 쪽)에 경첩이 있어요.
  // 벽·수납장과는 1~2 cm 띄워요(틈이 너무 얇으면 그림자가 점선처럼 깨져 보여요).
  const fz1 = f.z1, fx0 = f.x0 + 0.012, fx1 = f.x1 - 0.02, fzb = f.z0 + 0.02, fzf = fz1 - 0.04, fw = 0.03;
  const split = f.body * 0.68;
  box(fixed, fx0, fx0 + fw, 0, f.body, fzb, fzf, appliance);
  box(fixed, fx1 - fw, fx1, 0, f.body, fzb, fzf, appliance);
  box(fixed, fx0 + fw, fx1 - fw, f.body - 0.04, f.body, fzb, fzf, appliance);
  box(fixed, fx0 + fw, fx1 - fw, 0, 0.07, fzb, fzf, appliance);
  box(fixed, fx0 + fw, fx1 - fw, 0.07, f.body - 0.04, fzb, fzb + fw, appliance, { cast: false });
  box(fixed, fx0 + fw, fx1 - fw, split - 0.02, split + 0.02, fzb + fw, fzf, appliance, { cast: false });
  box(fixed, f.x0 + 0.04, f.x1 - 0.05, 0.005, 0.055, fz1 - 0.045, fz1 - 0.034, dark, { cast: false });
  const ix0f = fx0 + fw, ix1f = fx1 - fw, izb = fzb + fw, shelfZ = fzf - 0.15; // 안쪽 면과 선반 앞 끝(문 선반 자리를 비워요)
  /** 한 칸: 불빛처럼 밝아지는 흰 안쪽 면과 그 칸의 물건 재질을 만들어요. */
  const compartment = (ya, yb) => {
    const liner = new MeshStandardMaterial({ color: 0xf2f5f6, roughness: 0.5, emissive: 0xeef6ff, emissiveIntensity: 0 });
    const paint = paintOf({ emissive: 0xffffff, emissiveIntensity: 0 }), clear = clearOf({ emissive: 0xffffff, emissiveIntensity: 0 });
    const glow = (level) => { liner.emissiveIntensity = 0.42 * level; paint.emissiveIntensity = 0.1 * level; clear.emissiveIntensity = 0.08 * level; };
    const walls = (p) => {
      box(p, ix0f, ix0f + 0.003, ya, yb, izb, fzf, liner, { cast: false });
      box(p, ix1f - 0.003, ix1f, ya, yb, izb, fzf, liner, { cast: false });
      box(p, ix0f, ix1f, ya, yb, izb, izb + 0.003, liner, { cast: false });
      box(p, ix0f, ix1f, yb - 0.003, yb, izb, fzf, liner, { cast: false });
      box(p, ix0f, ix1f, ya, ya + 0.003, izb, fzf, liner, { cast: false });
      // 천장의 등
      box(p, (ix0f + ix1f) / 2 - 0.06, (ix0f + ix1f) / 2 + 0.06, yb - 0.012, yb - 0.003, izb + 0.1, izb + 0.16, liner, { cast: false, r: 0.004 });
    };
    const shelf = (p, y) => {
      box(p, ix0f + 0.003, ix1f - 0.003, y - 0.008, y, izb + 0.003, shelfZ, liner, { cast: false });
      B(p, paint, 0xdfe6ea, ix0f + 0.003, ix1f - 0.003, y - 0.012, y + 0.004, shelfZ, shelfZ + 0.008);
    };
    return { liner, paint, clear, glow, walls, shelf, ya, yb };
  };
  const lo = compartment(0.07, split - 0.02), hi = compartment(split + 0.02, f.body - 0.04);
  const X = (u) => ix0f + 0.01 + u * (ix1f - ix0f - 0.02); // 칸 안 가로 자리(0~1)
  const FULL = STOCK.fridge === 'full'; // 'few'면 첫째 선반의 김치 통과 달걀만 둬요
  const fridgeIn = inside((p) => {
    lo.walls(p);
    // 맨 아래 채소 칸: 반투명 서랍 앞판과 배추, 당근, 무, 풋고추
    B(p, lo.clear, 0xeef4f6, ix0f + 0.01, ix1f - 0.01, 0.085, 0.3, shelfZ - 0.006, shelfZ + 0.004, { r: 0.003 });
    if (FULL) {
      S(p, lo.paint, 0xa9cf7a, 0.085, X(0.22), 0.175, izb + 0.2, 1, 0.9, 1.1);
      S(p, lo.paint, 0xd8ecb0, 0.05, X(0.22), 0.2, izb + 0.26, 1, 0.9, 1);
      for (let i = 0; i < 3; i++) lay(C(p, lo.paint, 0xe8832c, 0.008, 0.02, 0.16, X(0.6) + i * 0.035, 0.105, izb + 0.2));
      lay(C(p, lo.paint, 0xf4f2ea, 0.034, 0.03, 0.24, X(0.9), 0.12, izb + 0.2, { segments: 14 }));
      for (let i = 0; i < 4; i++) lay(C(p, lo.paint, 0x4f9a48, 0.006, 0.011, 0.09, X(0.55) + i * 0.022, 0.16, izb + 0.3 + (i % 2) * 0.02));
    }
    lo.shelf(p, 0.33);
    if (STOCK.fridge) {
      // 첫째 선반: 김치 통과 달걀
      B(p, lo.clear, 0xc8372b, X(0.02), X(0.46), 0.33, 0.45, izb + 0.06, izb + 0.26, { r: 0.012 });
      B(p, lo.paint, 0xb02a22, X(0.035), X(0.445), 0.335, 0.43, izb + 0.07, izb + 0.25, { r: 0.01 });
      B(p, lo.paint, 0xf3f1ea, X(0.01), X(0.47), 0.45, 0.468, izb + 0.05, izb + 0.27, { r: 0.006 });
      B(p, lo.paint, 0xc9c6bd, X(0.56), X(0.98), 0.33, 0.352, izb + 0.1, izb + 0.2);
      for (let i = 0; i < 10; i++) S(p, lo.paint, i % 3 ? 0xf1dcc0 : 0xf7f3ea, 0.02, X(0.6) + (i % 5) * 0.045, 0.372, izb + 0.125 + Math.floor(i / 5) * 0.05, 1, 1.28, 1);
    }
    lo.shelf(p, 0.6);
    if (FULL) {
      // 둘째 선반: 반찬 통 세 줄과 뚜껑 덮은 냄비
      for (const [i, lidHex, foodHex] of [[0, 0x5aa56a, 0x6b4a2c], [1, 0x4f7fc8, 0x3f6a34], [2, 0xe59a3a, 0xc9a56a]]) {
        for (let s = 0; s < 2; s++) {
          const y = 0.6 + s * 0.062;
          B(p, lo.clear, 0xf2f2ee, X(0.02) + i * 0.105, X(0.02) + i * 0.105 + 0.095, y, y + 0.05, izb + 0.05, izb + 0.17, { r: 0.006 });
          B(p, lo.paint, foodHex, X(0.02) + i * 0.105 + 0.008, X(0.02) + i * 0.105 + 0.087, y + 0.004, y + 0.036, izb + 0.058, izb + 0.162);
          B(p, lo.paint, lidHex, X(0.02) + i * 0.105 - 0.002, X(0.02) + i * 0.105 + 0.097, y + 0.05, y + 0.06, izb + 0.048, izb + 0.172, { r: 0.004 });
        }
      }
      C(p, lo.paint, 0xb9bcbe, 0.085, 0.085, 0.1, X(0.82), 0.65, izb + 0.14, { segments: 24 });
      C(p, lo.paint, 0xa9acae, 0.088, 0.088, 0.008, X(0.82), 0.704, izb + 0.14, { segments: 24 });
      C(p, lo.paint, 0x2a2c2f, 0.012, 0.012, 0.02, X(0.82), 0.718, izb + 0.14, { segments: 10 });
    }
    lo.shelf(p, 0.86);
    if (FULL) {
      // 셋째 선반: 우유, 주스, 요구르트, 사과, 버터
      B(p, lo.paint, 0xf8f8f4, X(0.02), X(0.02) + 0.07, 0.86, 1.03, izb + 0.05, izb + 0.12);
      B(p, lo.paint, 0x4f7fc8, X(0.02) - 0.001, X(0.02) + 0.071, 0.9, 0.95, izb + 0.049, izb + 0.121);
      B(p, lo.paint, 0xf8f8f4, X(0.02) + 0.03, X(0.02) + 0.04, 1.03, 1.06, izb + 0.05, izb + 0.12);
      C(p, lo.clear, 0xf0962a, 0.038, 0.038, 0.2, X(0.3), 0.96, izb + 0.09);
      C(p, lo.paint, 0xf4f4f0, 0.02, 0.02, 0.03, X(0.3), 1.075, izb + 0.09);
      for (let i = 0; i < 4; i++) {
        C(p, lo.paint, 0xfbfaf6, 0.026, 0.022, 0.06, X(0.5) + (i % 2) * 0.06, 0.89, izb + 0.07 + Math.floor(i / 2) * 0.06);
        C(p, lo.paint, [0xf2b8c6, 0xbfe0c2, 0xf5dc9a, 0xbcd4f0][i], 0.027, 0.027, 0.004, X(0.5) + (i % 2) * 0.06, 0.922, izb + 0.07 + Math.floor(i / 2) * 0.06);
      }
      S(p, lo.paint, 0xc83a32, 0.04, X(0.86), 0.9, izb + 0.1, 1, 0.92, 1);
      S(p, lo.paint, 0xd9552f, 0.038, X(0.93), 0.898, izb + 0.19, 1, 0.92, 1);
      B(p, lo.paint, 0xf2d76a, X(0.48), X(0.48) + 0.11, 0.86, 0.9, izb + 0.2, izb + 0.26, { r: 0.004 });
    }
  });
  // 냉장실 문을 열고 안의 먹을 것을 누르면 꺼내 먹어요(생활 수치의 배고픔이 줄어요). 깊숙한 곳이라 손이 조금 더 닿아요.
  if (STOCK.fridge) ctx.interact.add(fridgeIn, { id: 'kitchen.fridge.eat', label: '꺼내 먹기', reach: 1.0, onUse: () => ctx.life?.eat('fridge') });
  const freezerIn = inside((p) => {
    hi.walls(p);
    const sy = hi.ya + (hi.yb - hi.ya) * 0.48;
    hi.shelf(p, sy);
    if (STOCK.freezer) {
      // 아래: 얼음 틀과 얼린 밥, 위: 냉동 만두 봉지와 아이스크림 통, 얼린 생선
      B(p, hi.paint, 0xf4f6f7, X(0.02), X(0.02) + 0.26, hi.ya + 0.003, hi.ya + 0.035, izb + 0.05, izb + 0.16, { r: 0.004 });
      for (let i = 0; i < 12; i++) B(p, hi.clear, 0xcfe8f6, X(0.02) + 0.012 + (i % 6) * 0.04, X(0.02) + 0.044 + (i % 6) * 0.04, hi.ya + 0.03, hi.ya + 0.045, izb + 0.06 + Math.floor(i / 6) * 0.05, izb + 0.1 + Math.floor(i / 6) * 0.05);
      for (let i = 0; i < 3; i++) B(p, hi.clear, 0xf7f5ee, X(0.66), X(0.66) + 0.13, hi.ya + 0.003 + i * 0.045, hi.ya + 0.043 + i * 0.045, izb + 0.06, izb + 0.18, { r: 0.006 });
      B(p, hi.paint, 0xeef0f2, X(0.02), X(0.02) + 0.22, sy, sy + 0.055, izb + 0.05, izb + 0.21, { r: 0.02 });
      B(p, hi.paint, 0x7fb0dc, X(0.02) - 0.001, X(0.02) + 0.221, sy + 0.012, sy + 0.04, izb + 0.1, izb + 0.16, { r: 0.004 });
      C(p, hi.paint, 0xf5ead2, 0.06, 0.055, 0.085, X(0.66), sy + 0.0425, izb + 0.12, { segments: 20 });
      C(p, hi.paint, 0x6b4a34, 0.062, 0.062, 0.012, X(0.66), sy + 0.091, izb + 0.12, { segments: 20 });
      B(p, hi.clear, 0x9fb6c8, X(0.82), X(0.82) + 0.08, sy, sy + 0.03, izb + 0.05, izb + 0.27, { r: 0.012 });
    }
  });
  const fw2 = fx1 - fx0 - 0.004, hingeFX = fx1 - 0.002;
  const fridgeDoor = (which, y0, y1, comp, binsAt, fill) => openable(ctx, g, {
    id: `kitchen.fridge.${which}`, name: `냉장고 ${which === 'lower' ? '아래' : '위'} 문`, key: `kitchen.fridge.${which}.open`,
    at: [hingeFX, 0, fz1], angle: rad(U.fridge), seconds: 0.7,
    labels: which === 'lower' ? ['냉장고 열기', '냉장고 닫기'] : ['냉동실 열기', '냉동실 닫기'],
    // 닫힌 자리에서 문은 x -폭..0, z -0.04..0(바깥 면이 z 0). 안쪽 면에는 흰 안판과 선반이 있어요.
    build: (p) => {
      box(p, -fw2, 0, y0, y1, -0.04, 0, appliance, { r: 0.01 });
      const hy = which === 'lower' ? [y1 - 0.446, y1 - 0.046] : [y0 + 0.046, y0 + 0.326];
      box(p, -fw2 + 0.031, -fw2 + 0.051, hy[0], hy[1], 0, 0.03, steel, { r: 0.008 });
      box(p, -fw2 + 0.03, -0.03, y0 + 0.03, y1 - 0.03, -0.052, -0.04, comp.liner, { cast: false, r: 0.004 });
      for (const by2 of binsAt) {
        B(p, comp.clear, 0xf4f8fa, -fw2 + 0.05, -0.05, by2, by2 + 0.075, -0.15, -0.144);
        B(p, comp.paint, 0xf1f4f5, -fw2 + 0.05, -0.05, by2 - 0.006, by2, -0.15, -0.052);
        for (const ex of [-fw2 + 0.044, -0.05]) B(p, comp.paint, 0xf1f4f5, ex, ex + 0.006, by2 - 0.006, by2 + 0.075, -0.15, -0.052);
      }
      if (which === 'lower' ? FULL : STOCK.freezer) fill(p, comp);
    },
    onMove: (a) => comp.glow(a),
    block: () => ({ x0: hingeFX, z0: fz1, x1: hingeFX, z1: fz1 + fw2 }),
  });
  const bx = (u) => -fw2 + 0.075 + u * (fw2 - 0.15); // 문 선반 위 가로 자리(0~1)
  const lowerDoor = fridgeDoor('lower', 0.06, split - 0.004, lo, [0.2, 0.52, 0.84], (p, c) => {
    // 맨 아래: 물병 둘과 보리차, 가운데: 간장·식용유·케첩·마요네즈, 위: 잼과 작은 병
    for (const [u, hex] of [[0.05, 0xbfe0f4], [0.3, 0xbfe0f4], [0.58, 0xa8743a]]) {
      C(p, c.clear, hex, 0.036, 0.036, 0.25, bx(u), 0.325, -0.1);
      C(p, c.paint, u > 0.5 ? 0xe9e6dc : 0x3f7fd0, 0.016, 0.016, 0.025, bx(u), 0.462, -0.1);
    }
    C(p, c.clear, 0xcfe8c0, 0.036, 0.036, 0.22, bx(0.88), 0.31, -0.1);
    C(p, c.paint, 0x2b1b14, 0.03, 0.03, 0.2, bx(0.05), 0.62, -0.1);
    C(p, c.paint, 0xc8372b, 0.012, 0.012, 0.03, bx(0.05), 0.735, -0.1);
    C(p, c.clear, 0xf0d46a, 0.034, 0.034, 0.22, bx(0.33), 0.63, -0.1);
    C(p, c.paint, 0xf2c230, 0.014, 0.014, 0.025, bx(0.33), 0.752, -0.1);
    C(p, c.paint, 0xc8372b, 0.028, 0.024, 0.17, bx(0.6), 0.605, -0.1);
    C(p, c.paint, 0xf4f4f0, 0.012, 0.008, 0.03, bx(0.6), 0.705, -0.1);
    C(p, c.paint, 0xf3e7b8, 0.03, 0.026, 0.15, bx(0.88), 0.595, -0.1);
    C(p, c.paint, 0x4f7fc8, 0.014, 0.014, 0.022, bx(0.88), 0.681, -0.1);
    for (const [u, hex, lidHex] of [[0.06, 0xa8243a, 0xd8c060], [0.34, 0xe0a030, 0xf4f4f0], [0.62, 0x5a3a24, 0x2f3338], [0.9, 0xd9d2b8, 0x5aa56a]]) {
      C(p, c.clear, hex, 0.03, 0.03, 0.085, bx(u), 0.8825, -0.1);
      C(p, c.paint, lidHex, 0.031, 0.031, 0.014, bx(u), 0.932, -0.1);
    }
  });
  const upperDoor = fridgeDoor('upper', split + 0.004, f.body - 0.006, hi, [split + 0.12], (p, c) => {
    B(p, c.paint, 0xe8eef2, bx(0) - 0.02, bx(0) + 0.1, split + 0.12, split + 0.18, -0.14, -0.07, { r: 0.006 });
    B(p, c.paint, 0x5f9fd8, bx(0.45), bx(0.45) + 0.12, split + 0.12, split + 0.15, -0.14, -0.06, { r: 0.01 });
    B(p, c.paint, 0xf3d9a8, bx(0.45) + 0.005, bx(0.45) + 0.1, split + 0.15, split + 0.2, -0.135, -0.07, { r: 0.006 });
  });
  parts.push(lowerDoor, upperDoor);

  // ── 전자레인지(냉장고 위): 속이 빈 몸통과 오른쪽 조작판, 유리 접시, 서쪽에 경첩이 달린 문
  const mx0 = f.x0 + 0.06, mx1 = f.x1 - 0.06, my0 = f.body, my1 = f.body + 0.28, mz0 = f.z0 + 0.12, mz1 = f.z0 + 0.5, mw = 0.025;
  const cav1 = mx1 - 0.13; // 조리실 오른쪽 끝(그 오른쪽은 조작판)
  box(fixed, mx0, mx1, my0, my0 + mw, mz0, mz1, pw);
  box(fixed, mx0, mx1, my1 - mw, my1, mz0, mz1, pw);
  box(fixed, mx0, mx0 + 0.02, my0 + mw, my1 - mw, mz0, mz1, pw);
  box(fixed, mx0 + 0.02, cav1, my0 + mw, my1 - mw, mz0, mz0 + mw, pw, { cast: false });
  box(fixed, cav1, mx1, my0 + mw, my1 - mw, mz0, mz1, pw);
  box(fixed, mx1 - 0.11, mx1 - 0.03, my1 - 0.08, my1 - 0.05, mz1, mz1 + 0.004, mat('laptopKeys'), { cast: false });
  lay(cylinder(fixed, 0.022, 0.022, 0.015, mat('lampFrame'), mx1 - 0.07, my0 + 0.09, mz1 + 0.007));
  const cavMat = new MeshStandardMaterial({ color: 0xf1eee6, roughness: 0.6, emissive: 0xffe6b8, emissiveIntensity: 0 });
  const mcx = (mx0 + 0.02 + cav1) / 2, mcz = (mz0 + mw + mz1) / 2;
  const ovenIn = inside((p) => {
    box(p, mx0 + 0.02, cav1, my0 + mw, my1 - mw, mz0 + mw, mz0 + mw + 0.003, cavMat, { cast: false });
    box(p, mx0 + 0.02, mx0 + 0.023, my0 + mw, my1 - mw, mz0 + mw, mz1, cavMat, { cast: false });
    box(p, cav1 - 0.003, cav1, my0 + mw, my1 - mw, mz0 + mw, mz1, cavMat, { cast: false });
    box(p, mx0 + 0.02, cav1, my1 - mw - 0.003, my1 - mw, mz0 + mw, mz1, cavMat, { cast: false });
    box(p, mx0 + 0.02, cav1, my0 + mw, my0 + mw + 0.003, mz0 + mw, mz1, cavMat, { cast: false });
    C(p, stuff, 0x2a2c2f, 0.075, 0.075, 0.004, mcx, my0 + mw + 0.006, mcz, { segments: 24 });
    C(p, stuffClear, 0xe6f0f2, 0.125, 0.125, 0.006, mcx, my0 + mw + 0.012, mcz, { segments: 32 });
  });
  const ovenW = cav1 - mx0 - 0.002, hingeMX = mx0 + 0.002;
  const ovenDoor = openable(ctx, g, {
    id: 'kitchen.microwave', name: '전자레인지 문', key: 'kitchen.microwave.open',
    at: [hingeMX, 0, mz1], angle: -rad(U.microwave), labels: ['전자레인지 열기', '전자레인지 닫기'], redraw: 'shadows',
    build: (p) => {
      box(p, 0, ovenW, my0 + 0.008, my1 - 0.008, 0, 0.016, pw, { r: 0.004 });
      box(p, 0.028, ovenW - 0.05, my0 + 0.04, my1 - 0.04, 0.016, 0.0195, dark, { cast: false });
      box(p, ovenW - 0.036, ovenW - 0.018, my0 + 0.05, my1 - 0.05, 0.016, 0.04, handle, { r: 0.006 });
    },
    onMove: (a) => { cavMat.emissiveIntensity = 0.5 * a; },
  });
  parts.push(ovenDoor);

  g.add(bake(fixed));
  ctx.scene.add(g);
  const seen = (group, doors) => { group.visible = doors.some((d) => d.amount > 0); };
  const refresh = () => {
    seen(baseIn, baseDoors);
    seen(upperIn, upperDoors);
    seen(fridgeIn, [lowerDoor]);
    seen(freezerIn, [upperDoor]);
    seen(cookerIn, [lid]);
    seen(ovenIn, [ovenDoor]);
  };
  refresh();
  return {
    object3d: g,
    update: (dt) => {
      let moved = false;
      for (const p of parts) moved = p.update(dt) || moved;
      if (moved) refresh();
      for (const fn of ticks) fn(dt);
    },
  };
}

/** 물줄기에 흐르는 세로 줄무늬(위아래로 이어져요). */
function streakTexture() {
  const c = document.createElement('canvas');
  c.width = 32;
  c.height = 128;
  const x = c.getContext('2d');
  x.fillStyle = '#cfe6f2';
  x.fillRect(0, 0, 32, 128);
  for (let i = 0; i < 26; i++) {
    const px = (i * 37) % 32, py = (i * 53) % 128, len = 18 + ((i * 29) % 40);
    x.fillStyle = `rgba(255,255,255,${0.35 + ((i * 17) % 50) / 100})`;
    x.fillRect(px, py, 2, len);
    if (py + len > 128) x.fillRect(px, 0, 2, py + len - 128);
  }
  const tex = new CanvasTexture(c);
  tex.colorSpace = SRGBColorSpace;
  tex.wrapS = tex.wrapT = RepeatWrapping;
  tex.repeat.set(1, 3);
  return tex;
}

/** 세탁기 통의 구멍 무늬. */
function dotTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 32;
  const x = c.getContext('2d');
  x.fillStyle = '#ffffff';
  x.fillRect(0, 0, 32, 32);
  x.fillStyle = '#3a3d40';
  for (const [px, py] of [[8, 8], [24, 24]]) {
    x.beginPath();
    x.arc(px, py, 3.2, 0, PI * 2);
    x.fill();
  }
  const tex = new CanvasTexture(c);
  tex.colorSpace = SRGBColorSpace;
  tex.wrapS = tex.wrapT = RepeatWrapping;
  return tex;
}

/** 세탁기 글자 창: 글이 바뀔 때만 다시 그려요. */
function makeDisplay() {
  const c = document.createElement('canvas');
  c.width = 224;
  c.height = 46;
  const x = c.getContext('2d');
  const tex = new CanvasTexture(c);
  tex.colorSpace = SRGBColorSpace;
  const material = new MeshStandardMaterial({ color: 0x050607, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0.9, roughness: 0.3 });
  let shown = null;
  const show = (text) => {
    if (text === shown) return;
    shown = text;
    x.fillStyle = '#04070a';
    x.fillRect(0, 0, c.width, c.height);
    if (text) {
      x.fillStyle = '#8fe4ff';
      x.font = '600 30px system-ui, -apple-system, "Apple SD Gothic Neo", "Noto Sans KR", sans-serif';
      x.textAlign = 'center';
      x.textBaseline = 'middle';
      x.fillText(text, c.width / 2, c.height / 2 + 1);
    }
    tex.needsUpdate = true;
  };
  show('');
  return { material, show };
}
