// 창밖 구역: 도시가 되기 전의 서울 땅(산, 강, 모래섬, 들판, 숲)과 방이 든 건물의 아래층이에요.
// 방 안의 빛 계산(반사광, 누르기 광선)에는 끼지 않아요. 햇빛과 하늘빛은 직접 계산하는 가벼운 재질로 그려요(shading.js).
// 먼 곳은 공기 때문에 지평선 하늘색으로 푸르스름하게 흐려지고, 하늘은 위로 갈수록 파래요.
import { BufferAttribute, BufferGeometry, Color, Group, Mesh, SphereGeometry } from 'three';
import { SITE, kstParts } from '../sun.js';
import { createTerrainModel, polarGrid, curvatureDrop, fbm, shoreShift, shiftedModel, toLocal } from './terrain.js';
import { dayOfYear, seasonPalette } from './season.js';
import { createTrees } from './trees.js';
import { createOutsideShading } from './shading.js';
import { roadLines, createRoadMask } from './roads.js';
import { createMap } from '../ui/map.js';
import { createMart } from './mart.js';
import { planPorts } from './ports.js';
import { createFlag } from './flag.js';
import { createStairwell } from './stairwell.js';
import { createBuilding } from './building.js';
import { createUnits } from './units.js';
import { createBath } from './bath.js';
import { createFerry, gridReader } from './ferry.js';
import { createLighthouse, placeLighthouse } from './lighthouse.js';
import { createVeranda } from './veranda.js';
import { createLanes } from './lanes.js';
import { createLamps, lampSpots } from './lamps.js';
import { FACADE_LAMPS, FACADE_WINDOWS } from './shading.js';

/**
 * 방이 든 건물을 물가에 세워요: 정한 창(OUTSIDE.riverInFront.window) 바깥벽에서 물까지 gap(m)이 되게 땅을 옮겨요.
 * 옮기는 거리는 수백 m라 해 위치와 날씨(SITE, 소수 둘째 자리)는 그대로예요.
 */
export function placeByRiver(model, O, L) {
  const want = O.riverInFront;
  const w = want && L.WINDOWS.find((x) => x.id === want.window);
  const wall = w && L.WALLS.find((x) => x.id === w.wall);
  if (!wall) return model;
  const u = (w.a0 + w.a1) / 2, [fx, , fz] = w.facing;
  const x = wall.along === 'x' ? u : fx > 0 ? wall.x1 : wall.x0;
  const z = wall.along === 'x' ? (fz > 0 ? wall.z1 : wall.z0) : u;
  return shiftedModel(model, shoreShift(model, x, z, fx, fz, want.gap));
}

export function create(ctx) {
  const O = ctx.layout.OUTSIDE;
  const group = new Group();
  group.name = 'outside';
  group.userData.skipGI = true; // 방 안 반사광 계산에서는 빼요(전처럼 하늘색만 봐요)
  group.userData.noRaycast = true; // 누르기 광선이 큰 땅을 뒤지지 않게 해요
  group.userData.noAO = true; // 구석 그늘 계산에서 빼요(잎 판의 빈 곳까지 막힌 것으로 여겨 나무가 새까매져요)

  const model = placeByRiver(createTerrainModel(O, SITE), O, ctx.layout);
  const groundY = -O.floorAboveGround; // 방 바로 아래 땅의 높이(장면 좌표)
  const siteH = model.sample(0, 0).h;

  // ── 땅
  const grid = polarGrid(O.rings, O.segments, 6, O.radius);
  const count = grid.xs.length;
  const pos = new Float32Array(count * 3);
  const info = new Float32Array(count * 6); // 물, 물가 들판, 바위, 숲 무늬, 소나무 비율, 모래톱
  const flow = new Float32Array(count * 2); // 물살(초속 m)
  const shading = createOutsideShading(O.hazeDistance);
  for (let i = 0; i < count; i++) {
    const x = grid.xs[i], z = grid.zs[i];
    const s = model.sample(x, z);
    const d = Math.hypot(x, z);
    pos[i * 3] = x;
    pos[i * 3 + 1] = groundY + (s.surface - siteH) - curvatureDrop(d);
    pos[i * 3 + 2] = z;
    info[i * 6] = Math.max(-5, Math.min(5, s.depth));
    info[i * 6 + 1] = s.sand;
    info[i * 6 + 2] = s.rock;
    info[i * 6 + 5] = s.beach || 0;
    flow[i * 2] = s.flowX || 0;
    flow[i * 2 + 1] = s.flowZ || 0;
    info[i * 6 + 3] = fbm(x / 160, z / 160, 3);
    info[i * 6 + 4] = fbm(x / 260 + 31, z / 260, 3) * 0.7 + fbm(x / 900, z / 900 + 7, 2) * 0.3; // 나무 놓는 쪽과 같은 소나무 무리
  }
  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new BufferAttribute(pos, 3));
  geometry.setIndex(grid.index);
  geometry.computeVertexNormals();
  const colors = new Float32Array(count * 3);
  geometry.setAttribute('color', new BufferAttribute(colors, 3));
  // 셰이더에 넘길 값: 물낯에서 잰 높이, 숲, 풀밭(풀결 무늬를 넣을 곳)
  const normals = geometry.getAttribute('normal').array;
  const surf = new Float32Array(count * 3);
  const forestA = new Float32Array(count), pineA = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    const sand = info[i * 6 + 1], rock = info[i * 6 + 2], mottle = info[i * 6 + 3], pineK = info[i * 6 + 4], beach = info[i * 6 + 5];
    const y = pos[i * 3 + 1] - groundY + siteH + curvatureDrop(Math.hypot(pos[i * 3], pos[i * 3 + 2])); // 해발
    const slope = 1 - normals[i * 3 + 1];
    // 높거나 비탈진 곳은 숲, 낮고 평평한 곳은 풀밭이에요.
    const forest = Math.min(1, Math.max(0, (y - 18) / 25 + slope * 6 + (mottle - 0.5) * 0.8)) * (1 - sand * 0.9);
    forestA[i] = forest;
    pineA[i] = Math.min(1, Math.max(0, (pineK - 0.4) * 4 + 0.3 + slope * 1.5));
    surf[i * 3] = info[i * 6];
    surf[i * 3 + 1] = forest * (1 - rock);
    // 풀결 무늬는 물가 들판(갈대·마른 풀)까지 그리고, 맨 모래톱에만 모래 무늬를 그려요.
    surf[i * 3 + 2] = (1 - forest) * (1 - rock) * (1 - beach * 0.9);
  }
  geometry.setAttribute('aInfo', new BufferAttribute(surf, 3));
  geometry.setAttribute('aFlow', new BufferAttribute(flow, 2));

  // ── 흙길(OUTSIDE.roads)을 땅 색에 칠해요.
  const roads = roadLines(O, SITE, model.shift);
  const mask = O.roads && createRoadMask(roads, O.roads.width);
  if (mask) {
    const ru = shading.terrain.uniforms;
    ru.uRoadMap.value = mask.texture;
    ru.uRoadMin.value.copy(mask.min);
    ru.uRoadSize.value.copy(mask.size);
    ru.uRoadReach.value = mask.reach;
    ru.uRoadHalf.value = mask.half;
    ru.uRoadOn.value = 1;
  }

  const ground = new Mesh(geometry, shading.terrain);
  ground.name = 'outside-ground';
  ground.frustumCulled = false;
  group.add(ground);

  // ── 계절 색 칠하기: 물, 모래톱, 풀밭, 숲(활엽수와 소나무), 바위
  const c = new Color(), t = new Color();
  function paint(pal) {
    for (let i = 0; i < count; i++) {
      const sand = info[i * 6 + 1], rock = info[i * 6 + 2], mottle = info[i * 6 + 3], beach = info[i * 6 + 5];
      const forest = forestA[i];
      {
        t.copy(pal.decid).lerp(pal.pine, pineA[i]);
        c.copy(pal.grass).lerp(t, forest);
        c.lerp(pal.reed, sand * 0.6);
        c.lerp(pal.sand, beach * 0.85 * (1 - forest));
        c.lerp(pal.rock, rock);
        c.multiplyScalar(0.86 + 0.28 * mottle);
      }
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }
    geometry.getAttribute('color').needsUpdate = true;
  }

  // ── 방이 든 건물(콘크리트와 나무, 사용자가 고른 참고 사진 4번)과 현관문 밖 계단실, 걸어 다니는 땅 높이(물에는 들어가지 못해요)
  // 방 안 반사광 격자는 방 바닥 아래에 닿지 않아서, 건물 겉과 계단실은 바깥 물체처럼 해와 하늘빛, 등 불빛으로 그려요.
  const terrainAt = (x, z) => {
    const s = model.sample(x, z);
    return groundY + (s.surface - siteH) - curvatureDrop(Math.hypot(x, z));
  };
  const dryAt = (x, z) => model.sample(x, z).water < 0.5;
  let stairwell = null;
  try {
    stairwell = createStairwell(ctx, { material: shading.facade, terrainAt: (x, z) => (dryAt(x, z) ? terrainAt(x, z) : NaN) });
    group.add(stairwell.object3d);
  } catch (e) {
    console.warn('계단실을 만들지 못했어요:', e);
  }
  // ── 건물 앞 한강의 잔교와 나룻배(배 타기). 배는 누를 수 있어야 해서 바깥 묶음(누르기 광선 제외) 밖에 둬요.
  // 화면에 그려진 땅 그물눈에서 높이와 물 깊이를 읽어요(배, 흙길, 가로등이 그려진 땅에 맞춰 놓여요).
  const read = gridReader({
    xs: grid.xs, zs: grid.zs, index: grid.index, rings: O.rings, segments: O.segments, r0: 6, radius: O.radius,
    y: (i) => pos[i * 3 + 1], depth: (i) => info[i * 6],
  });
  // 그려진 땅에서 물인지, 배가 뜰 수 있는 물인지(지형 모형과 그려진 땅 모두 물이고 배 밑이 걸리지 않게 깊은 곳)
  const drawnWet = (x, z) => (read(x, z)?.depth ?? 1) < 0;
  const floats = (x, z) => {
    if (dryAt(x, z)) return false;
    const r = read(x, z);
    return !!r && r.depth < -(O.ferry?.minDepth ?? 0.12);
  };
  // ── 이니티움의 터와 항구들의 자리(2026-12-16): 그려진 물가에 맞춰 정해요(src/outside/ports.js).
  let martAt = null, sites = [];
  try {
    const local = (lat, lon) => {
      const q = toLocal(SITE, lat, lon);
      return [q.x - (model.shift?.x ?? 0), q.z - (model.shift?.z ?? 0)];
    };
    const plan = planPorts(O, { wet: drawnWet, floats, dryAt, local });
    martAt = plan.martAt;
    sites = plan.sites;
    if (plan.missing.length) console.warn('항구 자리를 찾지 못했어요:', plan.missing.join(', '));
  } catch (e) {
    console.warn('항구 자리를 정하지 못했어요:', e);
  }
  const waterAt = (x, z) => groundY + (model.sample(x, z).surface - siteH) - curvatureDrop(Math.hypot(x, z));
  // ── 등대(2026-12-16): 강 한가운데의 돌섬과 120 m 탑. 배가 섬에 막히고 선창에 대야 해서 배보다 먼저 만들어요.
  let lighthouse = null;
  try {
    const at = O.lighthouse ? placeLighthouse(O, (x, z) => !dryAt(x, z)) : null;
    if (at) {
      const water = waterAt(at.x, at.z);
      lighthouse = createLighthouse(ctx, { O, site: at, water, shading });
      group.add(lighthouse.object3d);
      shading.facade.uniforms.uTower.value.set(at.x, water, at.z, O.lighthouse.height);
      ctx.lighthouse = lighthouse.api;
    } else if (O.lighthouse) console.warn('등대 자리를 찾지 못했어요');
  } catch (e) {
    console.warn('등대를 만들지 못했어요:', e);
  }
  let ferry = null;
  try {
    // 물살의 방향: 물가 바로 옆은 물살이 0이라서(기슭에서 잦아들어요), 그럴 때는 둘레의 더 깊은 물에서 읽어요.
    const flowAt = (x, z) => {
      let q = model.sample(x, z);
      if (Math.hypot(q.flowX || 0, q.flowZ || 0) > 0.02) return [q.flowX, q.flowZ];
      for (const r of [6, 12, 25, 50]) {
        for (let k = 0; k < 8; k++) {
          q = model.sample(x + Math.cos((k * Math.PI) / 4) * r, z + Math.sin((k * Math.PI) / 4) * r);
          if (Math.hypot(q.flowX || 0, q.flowZ || 0) > 0.05) return [q.flowX, q.flowZ];
        }
      }
      return [0, 0];
    };
    ferry = createFerry(ctx, {
      material: shading.facade, foam: shading.foam, terrainAt, waterAt, wetAt: (x, z) => !dryAt(x, z), read, sites, flowAt,
      blocked: lighthouse ? lighthouse.blocks : null, moorings: lighthouse ? [lighthouse.mooring] : [],
    });
    if (ferry) {
      group.add(...ferry.piers);
      ferry.boats.forEach((b) => ctx.scene.add(b));
      if (ferry.wake) ctx.scene.add(ferry.wake);
      ctx.boat = ferry.api;
    }
  } catch (e) {
    console.warn('잔교와 배를 만들지 못했어요:', e);
  }
  // 걸어 다니는 땅: 건물 둘레(walkRadius)는 지형 모형의 땅이고, 그 밖(항구 둘레와 배를 대고 내린 자리 둘레)은
  // 화면에 그려진 땅이에요(멀리서는 그려진 땅이 성겨서 모형과 달라요. 발은 눈에 보이는 땅을 디뎌요).
  let mart = null;
  const farGround = (x, z) => Math.max(read(x, z)?.y ?? -Infinity, mart?.standAt(x, z) ?? -Infinity);
  const footing = {
    terrain: (x, z) => {
      if (lighthouse?.near(x, z)) return lighthouse.standAt(x, z); // 등대 섬: 돌 마당, 선창, 기단 위
      return Math.hypot(x, z) <= O.walkRadius ? terrainAt(x, z) : farGround(x, z);
    },
    dry: (x, z) => {
      if (lighthouse?.near(x, z)) return lighthouse.onIsland(x, z);
      if (Math.hypot(x, z) <= O.walkRadius) return dryAt(x, z);
      if (!ferry?.zoneAt(x, z) || ferry.onFarPier(x, z)) return false;
      return (read(x, z)?.depth ?? -1) >= 0;
    },
    surfaces: [...(stairwell?.surfaces ?? []), ...(ferry?.surfaces ?? []), ...(lighthouse?.surfaces ?? [])],
    solids: [...(stairwell ? [stairwell.solid] : []), ...(ferry?.solids ?? [])],
  };
  ctx.collision?.setOutside?.(footing);
  let building = null;
  try {
    building = createBuilding(ctx, { material: shading.facade, glass: shading.glass });
    group.add(building.object3d);
  } catch (e) {
    console.warn('건물 겉을 만들지 못했어요:', e);
  }
  // ── 1·2층 빈 집(2026-12-16). 문과 스위치를 누를 수 있어야 해서 바깥 묶음(누르기 광선 제외) 밖에 둬요.
  let units = null;
  try {
    units = createUnits(ctx, { room: shading.room, facade: shading.facade });
    units.object3d.userData.skipGI = true; // 방(3층) 안 빛 계산에는 끼지 않아요
    units.object3d.userData.noAO = true;
    ctx.scene.add(units.object3d);
    footing.surfaces.push(...units.surfaces);
    ctx.collision?.setOutside?.(footing);
    ctx.units = units.api;
  } catch (e) {
    console.warn('빈 집을 만들지 못했어요:', e);
  }
  // ── 화장실(2026-12-16): 침대 방 서쪽 바깥 남쪽 구석의 1~3층 화장실. 문과 스위치를 눌러야 해서 바깥 묶음 밖에 둬요.
  let bath = null;
  try {
    bath = createBath(ctx, {
      room: shading.room,
      facade: shading.facade,
      sides: { '2f': units?.api.floors['2f']?.material, '1f': units?.api.floors['1f']?.material },
    });
    bath.object3d.userData.skipGI = true;
    bath.object3d.userData.noAO = true;
    ctx.scene.add(bath.object3d);
    footing.surfaces.push(...bath.surfaces);
    footing.solids.push(bath.solid);
    ctx.collision?.setOutside?.(footing);
    ctx.bath = bath.api;
  } catch (e) {
    console.warn('화장실을 만들지 못했어요:', e);
  }
  // ── 베란다(2026-12-16, 사용자: 「3면이 모두 유리인 베란다를 전 층에 설치」): 침대 방 남쪽의 유리 상자와 미닫이 유리문.
  // 문을 눌러야 해서 바깥 묶음 밖에 둬요.
  let veranda = null;
  try {
    veranda = createVeranda(ctx, { facade: shading.facade, glass: shading.glass });
    veranda.object3d.userData.skipGI = true;
    veranda.object3d.userData.noAO = true;
    ctx.scene.add(veranda.object3d);
    footing.surfaces.push(...veranda.surfaces);
    footing.solids.push(veranda.solid);
    ctx.collision?.setOutside?.(footing);
    ctx.veranda = veranda.api;
  } catch (e) {
    console.warn('베란다를 만들지 못했어요:', e);
  }
  // ── 흙길과 가로등(2026-12-16): 사용자가 지도에 그린 길을 그려진 땅 위에 띠로 얹고, 약 9 m마다 등을 세워요.
  let lanes = null, lamps = null;
  try {
    lanes = createLanes(ctx, { O, read, material: shading.lane });
    if (lanes) {
      group.add(lanes.object3d);
      const inPoly = (poly, x, z) => {
        let inside = false;
        for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
          const [xi, zi] = poly[i], [xj, zj] = poly[j];
          if (zi > z !== zj > z && x < ((xj - xi) * (z - zi)) / (zj - zi) + xi) inside = !inside;
        }
        return inside;
      };
      const rects = [...(stairwell ? [stairwell.solid] : []), ...(ferry?.solids ?? []), ...(veranda ? [veranda.solid] : [])];
      const pad = 0.35;
      const blocked = (x, z) =>
        rects.some((r) => x > r.x0 - pad && x < r.x1 + pad && z > r.z0 - pad && z < r.z1 + pad) ||
        (building?.footprint && [[0, 0], [pad, 0], [-pad, 0], [0, pad], [0, -pad]].some(([dx, dz]) => inPoly(building.footprint, x + dx, z + dz)));
      const LL = O.lanes.lamps;
      const spots = lampSpots(lanes.lines, read, LL, { blocked, onLane: lanes.index.edge });
      shading.pool.uniforms.uPoolColor.value.setRGB(LL.light[0] * LL.strength, LL.light[1] * LL.strength, LL.light[2] * LL.strength);
      lamps = createLamps(ctx, { spots, L: LL, material: shading.facade, glow: shading.pool, shade: shading.shade, read, lift: O.lanes.lift });
      // 시험과 진단에서 길과 등의 자리를 볼 수 있게 내놓아요.
      ctx.lanes = { lines: lanes.lines, lamps: lamps?.spots ?? [], edge: lanes.index.edge, read }; // read: 화면에 그려진 땅 높이(확인·시험용)
      if (lamps) {
        group.add(lamps.object3d);
        // 걸어 다닐 수 있는 곳의 기둥에는 부딪혀요.
        lamps.solids.forEach((s, i) => {
          if (Math.hypot(s.x, s.z) < O.walkRadius + 5) ctx.collision?.setDynamic?.(`lamp:${i}`, { type: 'circle', x: s.x, z: s.z, radius: s.radius });
        });
      }
    }
  } catch (e) {
    console.warn('흙길과 가로등을 만들지 못했어요:', e);
  }
  // ── 대형마트 이니티움(겉모습만). 한강 북쪽 기슭에, 화면에 그려진 땅 그물눈 위에 앉혀요.
  const meshInfo = { xs: grid.xs, zs: grid.zs, index: grid.index, y: (i) => pos[i * 3 + 1], depth: (i) => info[i * 6] };
  try {
    mart = createMart(ctx, { site: martAt, groundAt: (x, z) => read(x, z)?.y ?? terrainAt(x, z), material: shading.facade, uniforms: shading.facade.uniforms });
    if (mart) {
      group.add(mart.object3d);
      mart.walls.forEach((w, i) => ctx.collision?.setDynamic?.(`mart:${i}`, w)); // 벽과 바깥 매대에는 부딪혀요
    }
  } catch (e) {
    console.warn('대형마트를 만들지 못했어요:', e);
  }
  // ── 남산 꼭대기의 초거대 태극기(2026-12-15)
  let flag = null;
  try {
    flag = createFlag(ctx, { model, groundY, siteH, shading, mesh: meshInfo });
    if (flag) group.add(flag.object3d);
  } catch (e) {
    console.warn('태극기를 만들지 못했어요:', e);
  }
  // ── 화면 오른쪽 위 지도 버튼과 큰 지도(2026-12-15). 같은 지형 모형으로 코드로 그려요.
  try {
    const places = mart ? [{ name: O.mart.name ?? O.mart.sign, footprint: mart.footprint, center: mart.center }] : [];
    if (flag) places.push({ name: '태극기', kind: 'flag', center: flag.at });
    if (lighthouse) places.push({ name: O.lighthouse.name, kind: 'lighthouse', footprint: lighthouse.footprint, center: lighthouse.center });
    ctx.map = createMap(ctx, {
      model, O, site: SITE, footprint: building?.footprint ?? null, stairwell: stairwell?.solid ?? null, places,
      lanes: lanes?.lines ?? [], lamps: lamps?.spots ?? [],
    });
  } catch (e) {
    console.warn('지도를 만들지 못했어요:', e);
  }
  // 잔교 끝 등과 뱃머리 횃불은 여러 항구에 흩어져 있어요. 맨 앞 ROAM 자리에는 보는 사람에게 가까운 것만 매 장면 골라 넣어요.
  const ROAM = 4;
  {
    const lamps = [...(stairwell?.lamps ?? []), ...(building?.lamps ?? [])].slice(0, FACADE_LAMPS - ROAM);
    const u = shading.facade.uniforms;
    lamps.forEach((l, i) => {
      u.uLampPos.value[ROAM + i].set(l.x, l.y, l.z, l.radius);
      u.uLampCol.value[ROAM + i].set(l.color[0], l.color[1], l.color[2], l.inside ? 1 : 0);
    });
    [...(stairwell?.windows ?? []), ...(lighthouse?.windows ?? [])].slice(0, FACADE_WINDOWS).forEach((w, i) => {
      u.uWinPos.value[i].set(w.x, w.y, w.z, w.area);
      u.uWinNrm.value[i].set(w.normal[0], w.normal[1], w.normal[2], w.open);
    });
  }

  // ── 가까운 나무
  let trees = null;
  try {
    const keepTrees = O.lanes?.keepTrees ?? 1.2;
    trees = createTrees(ctx, {
      model, groundY, siteH, shading,
      // 흙길 위와 길섶에는 나무가 서지 않아요(덤불은 길 위에만 없어요). 이니티움의 터와 앞마당에도요.
      keepOff: (x, z, bush) => (lanes ? lanes.index.edge(x, z) < (bush ? 0.3 : keepTrees) : false) || (mart ? mart.inYard(x, z, 2) : false) ||
        (veranda ? x > veranda.solid.x0 - 1.5 && x < veranda.solid.x1 + 1.5 && z > veranda.solid.z0 - 1.5 && z < veranda.solid.z1 + 1.5 : false),
    });
    if (trees) group.add(trees.object3d);
  } catch (e) {
    console.warn('나무를 만들지 못했어요:', e);
  }

  // ── 하늘: 위로 갈수록 파래지는 둥근 지붕. 늘 보는 사람을 감싸고, 가장 먼 곳에 그려요.
  const sky = new Mesh(new SphereGeometry(1000, 32, 16), shading.sky);
  sky.name = 'outside-sky';
  sky.frustumCulled = false;
  sky.renderOrder = -1;
  group.add(sky);

  let paintedDay = -1;
  function checkSeason() {
    const p = kstParts(ctx.time.now());
    const doy = dayOfYear(p.year, p.month, p.day);
    if (doy === paintedDay) return;
    paintedDay = doy;
    const pal = seasonPalette(doy);
    paint(pal);
    shading.terrain.uniforms.uWater.value.copy(pal.water);
    trees?.paint(pal, doy);
  }
  checkSeason();

  let since = 0;
  function update(dt) {
    shading.update(ctx, dt);
    mart?.update(dt);
    flag?.update(dt);
    stairwell?.update(dt);
    units?.update(dt);
    bath?.update(dt);
    veranda?.update(dt);
    lighthouse?.update(dt);
    ferry?.update(dt);
    if (ferry || veranda || lighthouse) {
      // 잔교 끝 등과 뱃머리 횃불, 베란다 유리문으로 새는 방 불빛 가운데 보는 사람에게 가까운 것부터 ROAM개만 빛을 비춰요
      // (횃불은 배를 따라 움직이고 일렁여요. 베란다 불빛은 그 방의 등이 켜져 있을 때만 있어요).
      const u = shading.facade.uniforms, c = ctx.camera.position;
      const all = [...(ferry?.lamps() ?? []), ...(veranda?.lamps.filter((l) => l.color[0] + l.color[1] + l.color[2] > 1e-3) ?? []), ...(lighthouse?.lamps ?? [])];
      for (const l of all) l.d2 = (l.x - c.x) ** 2 + (l.z - c.z) ** 2 + (l.inside ? (l.y - c.y) ** 2 : 0); // 탑 안 횃불은 층이 겹쳐서 높이까지 따져요
      all.sort((a, b) => a.d2 - b.d2);
      for (let i = 0; i < ROAM; i++) {
        const l = all[i];
        if (l && l.d2 < 250 * 250) {
          u.uLampPos.value[i].set(l.x, l.y, l.z, l.radius);
          u.uLampCol.value[i].set(l.color[0], l.color[1], l.color[2], l.inside ? 1 : 0);
        } else u.uLampCol.value[i].set(0, 0, 0, 0);
      }
    }
    sky.position.copy(ctx.camera.position);
    since += dt;
    if (since > 2) {
      since = 0;
      checkSeason();
    }
  }

  return { object3d: group, update };
}
