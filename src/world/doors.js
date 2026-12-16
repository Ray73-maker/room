// 문: 현관문(철문, 잠겨 있어요)과 방 사이 문(눌러서 여닫아요).
import { CylinderGeometry, Group, Mesh } from 'three';
import { box, cylinder, wallMapper, wallsById } from './util.js';

const OPEN_SECONDS = 0.85;
const ease = (t) => t * t * (3 - 2 * t);

export function create(ctx) {
  const L = ctx.layout;
  const walls = wallsById(L);
  const group = new Group();
  group.name = '문';
  const updaters = [];
  const FLOOR_BAND = (L.BUILDING?.second ?? -2.66) / 2; // 발이 이보다 높을 때(3층)만 문짝이 막아요

  for (const d of L.DOORS) {
    const wall = walls[d.wall];
    const entrance = d.kind === 'entrance';
    const spec = entrance ? L.ENTRANCE_DOOR_SPEC : L.DOOR_SPEC;
    const j = spec.jamb, t = spec.leafThickness, T = wall.along === 'x' ? wall.z1 - wall.z0 : wall.x1 - wall.x0;
    const m = wallMapper(wall, [-d.swing[0], 0, -d.swing[2]]); // 문이 열리는 쪽을 방 안으로 봐요
    const frameMat = ctx.materials.get('doorFrame');
    let leafMat = ctx.materials.get('doorLeaf');
    let steelFrame = frameMat;
    if (entrance) {
      leafMat = ctx.materials.clone('doorLeaf');
      leafMat.color.set(0xdcd8ce);
      leafMat.roughness = 0.42;
      steelFrame = ctx.materials.clone('doorFrame');
      steelFrame.color.set(0x8f9295);
      steelFrame.roughness = 0.45;
    }
    // 화장실 문틀은 그림자를 받지 않아요: 벽 두께만큼 들어간 좁은 면이라, 천장 등의 그림자 가장자리가 거칠게 얼룩졌어요
    // (2026-12-16 사용자 사진 「여기 이상」). 등을 향한 면은 밝고 등진 면은 어둡게만 보여요.
    const frameOpt = d.kind === 'bath' ? { recv: false } : {};
    // 베란다 문(2026-12-16)은 바깥벽에 났어요. 이 벽에서는 n = 0이 바깥 면, n = T가 방 쪽 면이라 문틀은 방 쪽으로만 내밀어요.
    const veranda = d.kind === 'veranda';
    const nOut = veranda ? 0 : -0.012;
    const f = (u0, u1, v0, v1, n0, n1, material, o) => box(group, ...m(u0, u1, v0, v1, n0, n1), material, { name: `${d.name} 틀`, ...frameOpt, ...o });
    f(d.a0, d.a0 + j, 0, d.head, nOut, T + (entrance ? 0 : 0.012), steelFrame);
    f(d.a1 - j, d.a1, 0, d.head, nOut, T + (entrance ? 0 : 0.012), steelFrame);
    f(d.a0, d.a1, d.head - j, d.head, nOut, T + (entrance ? 0 : 0.012), steelFrame);
    if (entrance) f(d.a0, d.a1, 0, spec.threshold, -0.012, T, steelFrame);
    if (spec.casing) {
      // 문선: 문틀 둘레 양쪽 벽 면에 붙는 넓은 테. 벽 모서리가 가까우면 그만큼 좁혀요.
      const faces = wall.faces ?? [];
      const roomA0 = Math.max(...faces.map((x) => x.a0)), roomA1 = Math.min(...faces.map((x) => x.a1));
      const c0 = Math.min(spec.casing, d.a0 - roomA0 - 0.005), c1 = Math.min(spec.casing, roomA1 - d.a1 - 0.005);
      const ct = spec.casingThickness, top = d.head + spec.casing;
      for (const [n0, n1] of veranda ? [[T, T + ct]] : [[-ct, 0], [T, T + ct]]) {
        if (c0 > 0.01) f(d.a0 - c0, d.a0, 0, top, n0, n1, frameMat, { name: `${d.name} 문선` });
        if (c1 > 0.01) f(d.a1, d.a1 + c1, 0, top, n0, n1, frameMat, { name: `${d.name} 문선` });
        f(d.a0 - Math.max(c0, 0), d.a1 + Math.max(c1, 0), d.head, top, n0, n1, frameMat, { name: `${d.name} 문선` });
      }
    }

    // 화장실 문은 방 쪽 문틀까지만 여기서 만들어요. 문짝과 화장실 쪽은 src/outside/bath.js가 화장실 빛으로 그려요.
    // 베란다 문도 문틀까지만이에요. 유리 미닫이 문짝은 src/outside/veranda.js가 만들어요.
    if (d.kind === 'bath' || veranda) continue;

    // 문짝은 경첩을 축으로 도는 묶음 안에 만들어요. 닫힌 문짝은 묶음의 +u 쪽으로 뻗어요.
    const hingeU = d.hingeAt === 'a0' ? d.a0 + j : d.a1 - j;
    const dirU = d.hingeAt === 'a0' ? 1 : -1;
    const width = d.a1 - d.a0 - 2 * j;
    const [hx0, hx1, , , hz0, hz1] = m(hingeU, hingeU, 0, 0, 0, 0);
    const pivot = new Group();
    pivot.name = d.name;
    pivot.position.set((hx0 + hx1) / 2, 0, (hz0 + hz1) / 2);
    group.add(pivot);
    // 경첩: 문이 도는 축 위에 세 개. 축 위에 있어서 문이 돌아도 제자리에 있어요.
    for (const y of spec.hingeHeights ?? []) {
      cylinder(group, spec.hingeRadius, spec.hingeRadius, 0.1, ctx.materials.get('latch'), pivot.position.x, y, pivot.position.z, { cast: false, segments: 16, name: `${d.name} 경첩` });
    }
    const alongX = wall.along === 'x';
    const sx = d.swing[0], sz = d.swing[2];
    // 문짝 상자: 벽을 따라 width만큼. 두께는 열리는 쪽의 반대편(벽 속)으로 둬서 문틀 안에 들어가게 해요.
    const lo = Math.min(0, dirU * width), hi = Math.max(0, dirU * width);
    const leaf = alongX
      ? box(pivot, lo, hi, entrance ? 0.02 : spec.floorGap, d.head - j - 0.003, Math.min(0, -sz * t), Math.max(0, -sz * t), leafMat, { moving: true, name: `${d.name} 문짝` })
      : box(pivot, Math.min(0, -sx * t), Math.max(0, -sx * t), spec.floorGap ?? 0.02, d.head - j - 0.003, lo, hi, leafMat, { moving: true, name: `${d.name} 문짝` });
    // 손잡이와 현관문에 붙는 것들 (문짝 기준 좌표: a는 경첩에서 떨어진 거리, 양쪽 면에)
    const metal = ctx.materials.get('metalHandle');
    const dark = ctx.materials.get('plasticDark');
    const part = (a0, a1, y0, y1, n0, n1, material, opts = {}) => {
      const u0 = Math.min(dirU * a0, dirU * a1), u1 = Math.max(dirU * a0, dirU * a1);
      for (const side of entrance ? [1] : [1, -1]) {
        // side 1은 열리는 쪽 면, -1은 반대쪽 면
        const s = alongX ? sz : sx;
        const p0 = side > 0 ? s * n0 : -s * t - s * n0;
        const p1 = side > 0 ? s * n1 : -s * t - s * n1;
        if (alongX) box(pivot, u0, u1, y0, y1, Math.min(p0, p1), Math.max(p0, p1), material, { moving: true, cast: false, ...opts });
        else box(pivot, Math.min(p0, p1), Math.max(p0, p1), y0, y1, u0, u1, material, { moving: true, cast: false, ...opts });
      }
    };
    const hh = spec.handleHeight;
    part(width - 0.2, width - 0.06, hh - 0.012, hh + 0.008, 0.04, 0.058, metal);
    part(width - 0.085, width - 0.06, hh - 0.014, hh + 0.01, 0, 0.045, metal);
    if (entrance) {
      // 도어락 안쪽 몸체: 실제 디지털 도어락처럼 폭 7.5 cm, 높이 22 cm에 모서리가 둥글어요.
      part(width - 0.135, width - 0.06, spec.lockHeight - 0.08, spec.lockHeight + 0.14, 0, 0.042, dark, { r: 0.01 });
      part(0.04, 0.3, d.head - j - 0.1, d.head - j - 0.04, 0, 0.06, metal); // 도어 클로저
      part(0.28, 0.6, d.head - j - 0.047, d.head - j - 0.032, 0.03, 0.045, metal);
      // 내다보는 구멍: 둥근 쇠 테와 그 가운데의 짙은 렌즈
      const s = alongX ? sz : sx;
      for (const [r, n0, n1, mat] of [[0.0175, 0, 0.008, ctx.materials.get('latch')], [0.0075, 0.008, 0.011, dark]]) {
        const lens = new Mesh(new CylinderGeometry(r, r, n1 - n0, 24), mat);
        const n = s * (n0 + n1) / 2, u = (dirU * width) / 2;
        if (alongX) { lens.position.set(u, spec.peepholeHeight, n); lens.rotation.x = Math.PI / 2; }
        else { lens.position.set(n, spec.peepholeHeight, u); lens.rotation.z = Math.PI / 2; }
        pivot.add(lens);
      }
      part(width - 0.14, width - 0.05, spec.latchHeight - 0.02, spec.latchHeight + 0.02, 0, 0.03, metal); // 걸쇠
      part(width - 0.122, width - 0.088, spec.lockHeight - 0.065, spec.lockHeight - 0.031, 0.042, 0.058, metal); // 도어락의 잠금 손잡이
      part(width - 0.146, width - 0.064, spec.lockHeight + 0.028, spec.lockHeight + 0.031, 0.042, 0.0435, metal); // 건전지 덮개 줄
      part(width - 0.118, width - 0.092, spec.lockHeight + 0.062, spec.lockHeight + 0.074, 0.042, 0.046, metal); // 열림 단추
      part(width - 0.105, width - 0.04, hh - 0.04, hh + 0.036, 0, 0.006, metal); // 손잡이 받침
      part(0.01, width - 0.01, 0.02, 0.035, 0, 0.004, dark); // 문 아래 고무 띠
    }

    // 여닫기
    const sign = alongX ? Math.sign(-sz * dirU) : Math.sign(sx * dirU);
    const openAngle = ((d.openDeg ?? 90) * Math.PI) / 180;
    let tNow = ctx.state.get(`door.${d.id}.open`) ? 1 : 0;
    let rattle = 0;
    let swung = false; // 이번 움직임에서 문짝이 실제로 돌았는지
    let frame = 0;
    // 문이 움직이는 동안에는 사람을 밀어내지 않아요(문 뒤에 갇히지 않게). 멈추면 다시 막아요.
    const place = (atRest = true) => {
      const angle = sign * openAngle * ease(tNow) + (rattle > 0 ? Math.sin(rattle * 40) * 0.012 * rattle : 0);
      pivot.rotation.y = angle;
      const cos = Math.cos(pivot.rotation.y), sin = Math.sin(pivot.rotation.y);
      // 닫힌 방향 벡터를 돌려 문짝 끝 자리를 구해요 (y축 회전: x' = x cos + z sin, z' = -x sin + z cos)
      const cx = alongX ? dirU * width : 0, cz = alongX ? 0 : dirU * width;
      if (!atRest) {
        ctx.collision.setDynamic(d.id, null);
        return;
      }
      ctx.collision.setDynamic(d.id, {
        type: 'segment',
        x0: pivot.position.x, z0: pivot.position.z,
        x1: pivot.position.x + cx * cos + cz * sin, z1: pivot.position.z - cx * sin + cz * cos,
        thickness: t,
        // 방(3층)의 문이에요. 같은 자리의 아래층에서는 막지 않아요(벽·가구와 같은 기준, src/player/collision.js).
        above: FLOOR_BAND,
      });
    };
    place();
    ctx.state.set(`door.${d.id}.t`, tNow);

    ctx.interact.add(pivot, {
      id: `door.${d.id}`,
      label: () => (ctx.state.get(`door.${d.id}.locked`) ? '잠긴 문' : ctx.state.get(`door.${d.id}.open`) ? '문 닫기' : '문 열기'),
      onUse: () => {
        if (ctx.state.get(`door.${d.id}.locked`)) {
          rattle = 1;
          ctx.hud.toast('문이 잠겨 있어요');
          return;
        }
        ctx.state.set(`door.${d.id}.open`, !ctx.state.get(`door.${d.id}.open`));
      },
    });

    updaters.push((dt) => {
      const target = ctx.state.get(`door.${d.id}.open`) && !ctx.state.get(`door.${d.id}.locked`) ? 1 : 0;
      const moving = tNow !== target || rattle > 0;
      if (!moving) return;
      if (tNow < target) tNow = Math.min(target, tNow + dt / OPEN_SECONDS);
      else if (tNow > target) tNow = Math.max(target, tNow - dt / OPEN_SECONDS);
      if (rattle > 0) rattle = Math.max(0, rattle - dt / 0.4);
      place(tNow === target);
      ctx.state.set(`door.${d.id}.t`, tNow);
      const done = tNow === target && rattle === 0;
      // 잠긴 현관문은 제자리에서 덜컹거리기만 해요. 그림자가 거의 그대로라 반사광은 다시 계산하지 않아요.
      if (done) {
        ctx.invalidate(swung ? 'all' : 'shadows');
        swung = false;
      } else if (tNow !== target) {
        swung = true;
        if (frame++ % 3 === 0) ctx.invalidate('shadows');
      }
    });
  }

  return { object3d: group, update: (dt) => updaters.forEach((fn) => fn(dt)) };
}
