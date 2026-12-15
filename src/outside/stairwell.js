// 계단실(2026-12-14, 사용자 요청 「계단은 실내에」): 현관문 밖(북쪽)에 벽으로 둘러싼 계단실이에요.
// 빌라 계단처럼 층마다 두 번 꺾여 내려가요: 현관문 앞 층 계단참(남쪽) → 동쪽 계단으로 북쪽 쉼참 → 서쪽 계단으로
// 아래층 계단참 → … → 1층 계단참. 1층 동쪽 벽의 유리문은 사람이 다가가면 저절로 열려요.
// 치수는 src/layout.js의 BUILDING.core예요. 같은 자리에 층이 겹치므로, 걷는 높이는 디딤면 목록으로 넘겨요
// (src/player/collision.js의 setOutside). 계단 위 걷는 높이는 디딤판 대신 매끈한 비탈이에요.
import { Box3, BoxGeometry, Group, Mesh, MeshBasicMaterial, Vector3 } from 'three';
import { createBlocks, look, MAT } from './blocks.js';

const CONCRETE = 0x8e8c87;
const PLASTER = 0xe4e1da;
const STONE = 0xb9b4aa;
const WOOD = 0x9a5f35;
const DARK = 0x2a2c2e;
const LAMP_COLOR = [1.5, 1.15, 0.75]; // 계단 등 빛깔·세기(따뜻한 빛)

/**
 * @param {object} ctx
 * @param {{ material: import('three').Material, terrainAt: (x: number, z: number) => number }} opts
 * @returns {{ object3d: Group, surfaces: object[], solid: object, lamps: object[], update: (dt: number) => void }}
 */
export function createStairwell(ctx, { material, terrainAt }) {
  const B = ctx.layout.BUILDING;
  const C = B.core;
  const levels = [0, B.second, B.ground]; // 3층(방), 2층, 1층 바닥
  const floorH = levels[0] - levels[1];
  const r = floorH / (2 * C.risers); // 한 단 높이
  const run = (C.risers - 1) * C.tread; // 계단 하나의 길이

  const ix0 = C.x0 + C.wall, ix1 = C.x1 - C.wall; // 안쪽 벽면
  const mid = (ix0 + ix1) / 2, mw0 = mid - C.midWall / 2, mw1 = mid + C.midWall / 2; // 가운데 벽
  const z1 = C.z1; // 남쪽: 방 북쪽 바깥벽
  const zL = z1 - C.landing; // 층 계단참 북쪽 끝 = 계단 남쪽 끝
  const zR = zL - run; // 계단 북쪽 끝 = 쉼참 남쪽 끝
  const zN = zR - C.rest; // 북쪽 벽 안쪽 면
  const z0 = zN - C.wall; // 북쪽 벽 바깥 면
  const top = B.roofTop + B.parapet;
  const ceil = 2.6; // 맨 위 계단참의 천장
  const foot = B.ground - 1.2; // 벽 밑동(땅속까지. 땅이 기울어도 뜨지 않게)
  const ex = C.exit;

  const concrete = look(MAT.concrete, CONCRETE);
  const plaster = look(MAT.plaster, PLASTER, true);
  const floor = look(MAT.floor, STONE, true);
  const wood = look(MAT.wood, WOOD, true);
  const dark = look(MAT.metal, DARK, true);
  const lampLook = look(MAT.lamp, 0xfff2da, true);
  // 바닥판·디딤판: 윗면은 돌, 나머지는 칠한 면
  const slabLook = (nx, ny) => (ny > 0.5 ? floor : plaster);
  // 바깥벽: 바깥을 보는 면은 노출 콘크리트, 안쪽(계단실)은 칠한 벽, 구멍 아래 윗면(문턱·창턱)은 돌
  const wallLook = (out) => (nx, ny, nz) => (nx * out[0] + nz * out[1] > 0.5 ? concrete : ny > 0.5 ? floor : plaster);
  // 모서리 기둥: 바깥을 보는 두 면(옆과 북쪽)이 콘크리트예요.
  const cornerLook = (sx) => (nx, ny, nz) => (nx * sx > 0.5 || nz < -0.5 ? concrete : plaster);

  const k = createBlocks();
  const surfaces = [];
  const lamps = [];

  // ── 벽(천장 높이까지는 안쪽이 칠한 벽, 그 위 난간벽은 모두 콘크리트)
  const winH = (y) => ({ y0: y + 0.9, y1: y + 2.1 });
  const restYs = [(levels[0] + levels[1]) / 2, (levels[1] + levels[2]) / 2];
  const northHoles = restYs.map((y) => ({ a0: 0.5, a1: C.x1 - 0.5, ...winH(y) }));
  const eastHoles = [{ a0: ex.z0, a1: ex.z1, y0: B.ground, y1: B.ground + ex.h }];
  // 벽끼리 끝이 겹치면 한쪽 벽의 끝면(칠한 면)이 다른 벽의 바깥면(콘크리트)과 같은 자리에 놓여
  // 아이패드에서 검은 빗금처럼 번갈아 보여요. 그래서 모서리는 기둥으로 따로 세우고, 벽은 그 사이만 채워요.
  k.box(C.x0, ix0, foot, ceil, z0, zN, cornerLook(-1)); // 북서 모서리
  k.box(ix1, C.x1, foot, ceil, z0, zN, cornerLook(1)); // 북동 모서리
  k.wall('z', C.x0, -1, zN, z1, foot, ceil, C.wall, [], wallLook([-1, 0])); // 서쪽 벽
  k.wall('x', z0, -1, ix0, ix1, foot, ceil, C.wall, northHoles, wallLook([0, -1])); // 북쪽 벽
  k.wall('z', C.x1, 1, zN, z1, foot, ceil, C.wall, eastHoles, wallLook([1, 0])); // 동쪽 벽
  // 천장 위 난간벽까지는 모두 콘크리트라 겹쳐도 같은 색이에요.
  k.wall('z', C.x0, -1, z0, z1, ceil, top, C.wall, [], concrete);
  k.wall('x', z0, -1, C.x0, C.x1, ceil, top, C.wall, [], concrete);
  k.wall('z', C.x1, 1, z0, z1, ceil, top, C.wall, [], concrete);
  // 지붕판과 맨 위 천장
  k.box(ix0, ix1, ceil, B.roofTop, zN, z1, (nx, ny) => (ny < -0.5 ? plaster : concrete));
  // 방 북쪽 바깥벽의 계단실 쪽 면: 칠한 벽을 덧대요(현관문 자리는 비워요).
  const door = ctx.layout.DOORS.find((d) => d.id === 'exit');
  const jamb = (ctx.layout.DOOR_SPEC?.jamb ?? 0.05) + 0.03;
  k.wall('x', z1 - 0.02, -1, ix0, ix1, B.ground, ceil, 0.02,
    door ? [{ a0: door.a0 - jamb, a1: door.a1 + jamb, y0: levels[0] - 0.01, y1: levels[0] + door.head + jamb }] : [], plaster);

  // ── 가운데 벽(두 계단 사이)과 그 위 손잡이
  k.box(mw0, mw1, B.ground, ceil, zR, zL, plaster);

  // ── 층마다: 층 계단참, 동쪽 계단(북쪽으로 내려감), 쉼참, 서쪽 계단(남쪽으로 내려감)
  const flat = (x0, x1, za, zb, y) => ({ x0, x1, z0: za, z1: zb, y });
  for (let i = 0; i < levels.length; i++) {
    const y = levels[i];
    const isGround = i === levels.length - 1;
    // 층 계단참(1층은 출입문 자리까지 걸을 수 있어요. 문턱은 동쪽 벽 아랫부분의 윗면이 맡아요.
    // 바닥판을 벽 바깥까지 뻗으면 그 옆면이 벽 바깥면과 겹쳐 빗금이 생겨요.)
    if (isGround) {
      k.box(ix0, ix1, y - 0.3, y, zN, z1, slabLook);
      surfaces.push(flat(ix0, ix1, zL, z1, y), flat(ix1 - 0.01, C.x1, ex.z0, ex.z1, y));
    } else {
      k.box(ix0, ix1, y - B.slab, y, zL, z1, slabLook);
      surfaces.push(flat(ix0, ix1, zL, z1, y));
    }
    if (isGround) break;
    const lower = levels[i + 1];
    const restY = (y + lower) / 2;
    // 동쪽 계단: 층 계단참에서 북쪽 쉼참으로
    for (let s = 1; s < C.risers; s++) {
      const t = y - r * s;
      k.box(mw1, ix1, t - r - 0.06, t, zL - C.tread * s, zL - C.tread * (s - 1), slabLook);
    }
    k.bar(new Vector3((mw1 + ix1) / 2, y - 0.2, zL), new Vector3((mw1 + ix1) / 2, restY - 0.2, zR), ix1 - mw1, 0.2, plaster);
    surfaces.push({ x0: mw1, x1: ix1, z0: zR, z1: zL, h: (x, z) => y - ((y - restY) * (zL - z)) / run });
    // 쉼참
    k.box(ix0, ix1, restY - B.slab, restY, zN, zR, slabLook);
    surfaces.push(flat(ix0, ix1, zN, zR, restY));
    // 서쪽 계단: 쉼참에서 남쪽 아래층 계단참으로
    for (let s = 1; s < C.risers; s++) {
      const t = restY - r * s;
      k.box(ix0, mw0, t - r - 0.06, t, zR + C.tread * (s - 1), zR + C.tread * s, slabLook);
    }
    k.bar(new Vector3((ix0 + mw0) / 2, restY - 0.2, zR), new Vector3((ix0 + mw0) / 2, lower - 0.2, zL), mw0 - ix0, 0.2, plaster);
    surfaces.push({ x0: ix0, x1: mw0, z0: zR, z1: zL, h: (x, z) => restY - ((restY - lower) * (z - zR)) / run });
    // 손잡이(가운데 벽 양쪽, 나무)와 받침
    const rail = C.rail;
    k.bar(new Vector3(mw1 + 0.045, y + rail, zL + 0.15), new Vector3(mw1 + 0.045, restY + rail, zR - 0.15), 0.05, 0.05, wood);
    k.bar(new Vector3(mw0 - 0.045, restY + rail, zR - 0.15), new Vector3(mw0 - 0.045, lower + rail, zL + 0.15), 0.05, 0.05, wood);
    // 등: 층 계단참 천장, 쉼참 북쪽 벽(창 위)
    const lampAt = (x, ly, z, flatLamp) => {
      if (flatLamp) k.box(x - 0.16, x + 0.16, ly - 0.05, ly, z - 0.16, z + 0.16, lampLook);
      else k.box(x - 0.2, x + 0.2, ly - 0.06, ly + 0.06, z, z + 0.07, lampLook);
      lamps.push({ x, y: ly - 0.1, z: flatLamp ? z : z + 0.25, radius: 7, color: LAMP_COLOR, inside: true });
    };
    lampAt(mid, i === 0 ? ceil : y - B.slab, (zL + z1) / 2, true);
    lampAt(mid, restY + 2.3, zN, false);
  }
  // 1층 계단참 천장 등(2층 계단참 밑)
  k.box(mid - 0.16, mid + 0.16, B.second - B.slab - 0.05, B.second - B.slab, (zL + z1) / 2 - 0.16, (zL + z1) / 2 + 0.16, lampLook);
  lamps.push({ x: mid, y: B.second - B.slab - 0.1, z: (zL + z1) / 2, radius: 7, color: LAMP_COLOR, inside: true });

  // 맨 위 계단참 서쪽: 아래 계단이 내려다보이는 곳에 난간(걸어서 넘지 못하는 것은 낭떠러지 막기가 맡아요)
  {
    const gy = levels[0];
    k.box(ix0, mw0, gy + C.rail - 0.05, gy + C.rail, zL - 0.03, zL + 0.03, wood);
    k.box(ix0, mw0, gy + 0.1, gy + 0.13, zL - 0.015, zL + 0.015, dark);
    for (let x = ix0 + 0.1; x < mw0 - 0.02; x += 0.11) k.box(x - 0.01, x + 0.01, gy, gy + C.rail - 0.05, zL - 0.01, zL + 0.01, dark);
  }
  // 1층 계단 밑 창고 벽(동쪽 계단 밑): 그 밑으로는 들어가지 못해요.
  k.box(mw1, ix1, B.ground, B.second - B.slab, zL - 0.08, zL, plaster);
  // 2층 집 현관문(장식, 열리지 않아요)과 1층 우편함
  {
    const d0 = door ? door.a0 : 0.56, d1 = door ? door.a1 : 1.46, y = B.second;
    k.box(d0 - 0.06, d1 + 0.06, y, y + 2.16, z1 - 0.07, z1 - 0.02, look(MAT.metal, 0x6d6f70, true));
    k.box(d0, d1, y, y + 2.1, z1 - 0.09, z1 - 0.07, look(MAT.metal, 0x4b4d4f, true));
    k.box(d1 - 0.16, d1 - 0.06, y + 0.98, y + 1.02, z1 - 0.13, z1 - 0.09, look(MAT.metal, 0xc9c9c6, true));
    const mx = ix0 + 0.03;
    for (let j = 0; j < 3; j++) {
      const zc = -0.75 - j * 0.3;
      k.box(ix0, mx + 0.1, B.ground + 1.2, B.ground + 1.55, zc - 0.13, zc + 0.13, look(MAT.metal, 0x7b7f82, true));
      k.box(mx + 0.1, mx + 0.11, B.ground + 1.45, B.ground + 1.47, zc - 0.08, zc + 0.08, dark);
    }
  }
  // 출입문 밖 계단 두 칸(땅 높이에 맞춰요)
  const stoopX = 0.9;
  const tz = (ex.z0 + ex.z1) / 2;
  const tY = Math.min(B.ground - 0.05, Number.isFinite(terrainAt(C.x1 + stoopX, tz)) ? terrainAt(C.x1 + stoopX, tz) : B.ground - 0.3);
  const drop = B.ground - tY;
  const stepTop = look(MAT.concrete, 0xa09d97);
  for (let s = 0; s < 2; s++) {
    const sy = B.ground - (drop * (s + 1)) / 3;
    const xa = C.x1 + (s * stoopX) / 2, xb = C.x1 + ((s + 1) * stoopX) / 2;
    k.box(xa, xb, tY - 0.4, sy, ex.z0 - 0.15, ex.z1 + 0.12, (nx, ny) => (ny > 0.5 ? stepTop : concrete));
  }
  surfaces.push({ x0: C.x1, x1: C.x1 + stoopX, z0: ex.z0 - 0.15, z1: ex.z1 + 0.12, h: (x) => B.ground - (drop * (x - C.x1)) / stoopX });
  // 출입문 위 바깥 등
  k.box(C.x1, C.x1 + 0.1, B.ground + 2.45, B.ground + 2.55, tz - 0.12, tz + 0.12, look(MAT.lamp, 0xfff2da));
  lamps.push({ x: C.x1 + 0.35, y: B.ground + 2.3, z: tz, radius: 6, color: [1.5, 1.15, 0.75], inside: false });

  // ── 창 유리(투명: 밖에서는 켜진 계단실이, 안에서는 바깥이 보여요)
  const glassMat = new MeshBasicMaterial({ color: 0xa8bcc6, transparent: true, opacity: 0.14, depthWrite: false });
  const group = new Group();
  group.name = 'stairwell';
  const body = new Mesh(k.build(), material);
  body.userData.static = true;
  group.add(body);
  for (const h of northHoles) {
    const g = new BoxGeometry(h.a1 - h.a0, h.y1 - h.y0, 0.012);
    g.translate((h.a0 + h.a1) / 2, (h.y0 + h.y1) / 2, (z0 + zN) / 2);
    const pane = new Mesh(g, glassMat);
    pane.renderOrder = 2;
    group.add(pane);
    // 창틀(짙은 쇠)
    const f = createBlocks();
    const fz0 = (z0 + zN) / 2 - 0.03, fz1 = fz0 + 0.06;
    f.box(h.a0, h.a1, h.y0, h.y0 + 0.05, fz0, fz1, dark);
    f.box(h.a0, h.a1, h.y1 - 0.05, h.y1, fz0, fz1, dark);
    f.box(h.a0, h.a0 + 0.05, h.y0, h.y1, fz0, fz1, dark);
    f.box(h.a1 - 0.05, h.a1, h.y0, h.y1, fz0, fz1, dark);
    f.box((h.a0 + h.a1) / 2 - 0.025, (h.a0 + h.a1) / 2 + 0.025, h.y0, h.y1, fz0, fz1, dark);
    group.add(new Mesh(f.build(), material));
  }

  // ── 현관문 바깥 면: 문짝은 방 재질이라 방 안 빛을 받아 계단실에서 하얗게 떠 보여요.
  // 계단실 빛을 받는 짙은 철판과 손잡이를 문짝 바깥에 덧대요(문짝과 함께 돌아요).
  const doorPivot = door && ctx.scene.getObjectByName(door.name);
  const leafMesh = doorPivot?.getObjectByName(`${door.name} 문짝`);
  if (leafMesh) {
    const rot = doorPivot.rotation.y;
    doorPivot.rotation.y = 0;
    doorPivot.updateMatrixWorld(true);
    const bb = new Box3().setFromObject(leafMesh);
    const p = doorPivot.getWorldPosition(new Vector3());
    doorPivot.rotation.y = rot;
    doorPivot.updateMatrixWorld(true);
    const f = createBlocks();
    const steel = look(MAT.metal, 0x5d5953, true), handle = look(MAT.metal, 0xb9b6b0, true);
    const zf = bb.min.z - p.z; // 계단실(북쪽) 쪽 면
    const xa = bb.min.x - p.x, xb = bb.max.x - p.x, ya = bb.min.y - p.y, yb = bb.max.y - p.y;
    f.box(xa + 0.002, xb - 0.002, ya + 0.002, yb - 0.002, zf - 0.006, zf - 0.001, steel);
    // 손잡이는 경첩 반대쪽 끝
    const hx = Math.abs(xb) > Math.abs(xa) ? xb - 0.09 : xa + 0.09;
    f.box(hx - 0.025, hx + 0.025, ya + 0.9, ya + 1.15, zf - 0.016, zf - 0.006, handle);
    f.box(hx - (hx > 0 ? 0.13 : -0.01), hx + (hx > 0 ? 0.01 : 0.13), ya + 1.0, ya + 1.03, zf - 0.07, zf - 0.04, handle);
    f.box(hx - 0.012, hx + 0.012, ya + 1.0, ya + 1.03, zf - 0.05, zf - 0.016, handle);
    const face = new Mesh(f.build(), material);
    face.name = '현관문 바깥 면';
    face.userData.skipGI = true; // 방 안 빛 계산에는 끼지 않아요
    face.userData.noAO = true;
    doorPivot.add(face);
  }

  // ── 1층 출입문: 유리 미닫이. 가까이 가면 벽 속으로 밀려 열려요.
  const leaf = new Group();
  {
    const w = ex.z1 - ex.z0, xm = (ix1 + C.x1) / 2;
    const f = createBlocks();
    const fl = look(MAT.metal, DARK);
    f.box(xm - 0.03, xm + 0.03, B.ground, B.ground + ex.h, ex.z0, ex.z0 + 0.05, fl);
    f.box(xm - 0.03, xm + 0.03, B.ground, B.ground + ex.h, ex.z1 - 0.05, ex.z1, fl);
    f.box(xm - 0.03, xm + 0.03, B.ground, B.ground + 0.1, ex.z0, ex.z1, fl);
    f.box(xm - 0.03, xm + 0.03, B.ground + ex.h - 0.06, B.ground + ex.h, ex.z0, ex.z1, fl);
    f.box(xm - 0.05, xm + 0.05, B.ground + 0.95, B.ground + 1.1, ex.z1 - 0.12, ex.z1 - 0.08, look(MAT.metal, 0xc9c9c6));
    leaf.add(new Mesh(f.build(), material));
    const g = new BoxGeometry(0.012, ex.h - 0.16, w - 0.1);
    g.translate(xm, B.ground + 0.1 + (ex.h - 0.16) / 2, (ex.z0 + ex.z1) / 2);
    const pane = new Mesh(g, glassMat);
    pane.renderOrder = 2;
    leaf.add(pane);
  }
  group.add(leaf);

  // ── 부딪힘: 바깥벽과 가운데 벽(층과 상관없이 막아요). 계단 난간 너머·창고 밑은 낭떠러지 막기가 맡아요.
  const col = ctx.collision;
  const boxShape = (x0, x1, za, zb) => ({ type: 'box', x0, x1, z0: za, z1: zb });
  col?.setDynamic?.('core:west', boxShape(C.x0, ix0, z0, z1));
  col?.setDynamic?.('core:north', boxShape(C.x0, C.x1, z0, zN));
  col?.setDynamic?.('core:east-n', boxShape(ix1, C.x1, z0, ex.z0));
  col?.setDynamic?.('core:east-s', boxShape(ix1, C.x1, ex.z1, z1));
  col?.setDynamic?.('core:mid', boxShape(mw0, mw1, zR, zL));
  // 맨 위 계단참 서쪽 난간(3층에서만 막아요. 아래층에서는 같은 자리로 계단이 올라와요)
  col?.setDynamic?.('core:rail', { type: 'segment', x0: ix0, z0: zL, x1: mw0, z1: zL, thickness: 0.05, above: levels[0] - 1 });
  const doorShape = { type: 'segment', x0: (ix1 + C.x1) / 2, z0: ex.z0, x1: (ix1 + C.x1) / 2, z1: ex.z1, thickness: 0.06 };

  let open = 0;
  let blocked = null;
  function update(dt) {
    const p = ctx.player?.getPose?.();
    const feet = ctx.player?.feet ?? 0;
    const near = p && Math.hypot(p.x - C.x1, p.z - tz) < 1.8 && feet < B.ground + 1.0;
    open += ((near ? 1 : 0) - open) * Math.min(1, dt * 3.5);
    leaf.position.z = -open * (ex.z1 - ex.z0 - 0.05);
    const shut = open < 0.8;
    if (shut !== blocked) {
      blocked = shut;
      col?.setDynamic?.('core:exit', shut ? doorShape : null);
    }
  }
  update(0);

  return {
    object3d: group,
    surfaces,
    solid: { x0: C.x0, x1: C.x1, z0: z0, z1 },
    lamps,
    // 하늘빛이 드는 창: 북쪽 창(바깥에 나무 살이 있어 조금 가려요)과 1층 유리 출입문
    windows: [
      ...northHoles.map((h) => ({ x: (h.a0 + h.a1) / 2, y: (h.y0 + h.y1) / 2, z: zN, area: (h.a1 - h.a0) * (h.y1 - h.y0), normal: [0, 0, 1], open: 0.6 })),
      { x: ix1, y: B.ground + ex.h / 2, z: (ex.z0 + ex.z1) / 2, area: (ex.z1 - ex.z0) * ex.h, normal: [-1, 0, 0], open: 1 },
    ],
    update,
    levels: { top: levels[0], ground: B.ground, riser: r },
  };
}
