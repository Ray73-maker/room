// 옷장: 흰 두 짝 문. 앞면이 서쪽(방 안)을 봐요. 문을 누르면 한 짝씩 열리고 닫혀요.
// 안에는 선반과 옷걸이 봉이 있어요. (옷은 아직 없어요.)
import { Group } from 'three';
import { box, cylinder } from '../world/util.js';

const OPEN_DEG = 95;
const SECONDS = 0.7;
const ease = (t) => t * t * (3 - 2 * t);

export function create(ctx) {
  const w = ctx.layout.FURNITURE.wardrobe;
  const m = ctx.materials.get('furnitureWhite');
  const metal = ctx.materials.get('metalHandle');
  const t = 0.018, plinth = 0.07, doorT = 0.02;
  const body = w.x0 + doorT; // 몸통의 앞 끝. 그 앞쪽 2 cm가 문 두께예요.
  const g = new Group();
  g.name = w.name;

  // 몸통: 속이 빈 상자. 문과 따로 누를 수 있게 묶음을 나눠요.
  const shell = new Group();
  shell.name = '옷장 몸통';
  g.add(shell);
  box(shell, body, w.x1, plinth, w.h, w.z0, w.z0 + t, m);
  box(shell, body, w.x1, plinth, w.h, w.z1 - t, w.z1, m);
  box(shell, body, w.x1, w.h - t, w.h, w.z0 + t, w.z1 - t, m);
  box(shell, body, w.x1, plinth, plinth + t, w.z0 + t, w.z1 - t, m);
  box(shell, w.x1 - 0.008, w.x1, plinth + t, w.h - t, w.z0 + t, w.z1 - t, m);
  box(shell, body + 0.03, w.x1, 0, plinth, w.z0 + 0.01, w.z1 - 0.01, m);
  // 안: 위쪽 선반과 옷걸이 봉
  box(shell, body + 0.01, w.x1 - 0.008, 1.74, 1.74 + t, w.z0 + t, w.z1 - t, m);
  cylinder(shell, 0.012, 0.012, w.z1 - w.z0 - 2 * t, metal, (body + w.x1) / 2, 1.64, (w.z0 + w.z1) / 2).rotation.x = Math.PI / 2;

  // 문 두 짝: 바깥쪽 모서리에 경첩이 있고 방 쪽(서쪽)으로 열려요.
  const width = (w.z1 - w.z0) / 2 - 0.0035;
  const doors = ['north', 'south'].map((side) => {
    const dir = side === 'north' ? 1 : -1; // 닫힌 문이 경첩에서 뻗는 방향(z)
    const hingeZ = side === 'north' ? w.z0 + 0.002 : w.z1 - 0.002;
    const pivot = new Group();
    pivot.name = `옷장 문 (${side === 'north' ? '북쪽' : '남쪽'})`;
    pivot.position.set(body, 0, hingeZ);
    g.add(pivot);
    const o = { moving: true };
    // 모서리를 살짝 둥글려서, 문 사이 3 mm 틈이 끊긴 점선이 아니라 이어진 홈으로 보여요.
    box(pivot, -doorT, 0, plinth + 0.01, w.h - 0.004, Math.min(0, dir * width), Math.max(0, dir * width), m, { ...o, r: 0.003 });
    // 문 안쪽의 컵 경첩 두 개와, 옆판에서 그리로 이어지는 짧은 팔
    const hingeMat = ctx.materials.get('latch');
    for (const y of [0.25, 1.85]) {
      cylinder(pivot, 0.0175, 0.0175, 0.004, hingeMat, 0.002, y, dir * 0.03, { ...o, cast: false, segments: 16 }).rotation.z = Math.PI / 2;
      const a0 = side === 'north' ? w.z0 + t : hingeZ - 0.032, a1 = side === 'north' ? hingeZ + 0.032 : w.z1 - t;
      box(shell, body + 0.004, body + 0.045, y - 0.01, y + 0.01, a0, a1, hingeMat, { cast: false });
    }
    const h0 = dir * (width - 0.045), h1 = dir * (width - 0.03);
    box(pivot, -doorT - 0.02, -doorT, 0.95, 1.2, Math.min(h0, h1), Math.max(h0, h1), metal, o);

    const key = `wardrobe.${side}.open`;
    const id = `wardrobe.${side}`;
    let tNow = ctx.state.get(key) ? 1 : 0;
    let frame = 0;
    const place = (atRest = true) => {
      // y축 회전에서 (0, dir·폭)의 끝이 서쪽(-x)으로 가려면 각도의 부호가 -dir이어야 해요.
      const angle = -dir * ((OPEN_DEG * Math.PI) / 180) * ease(tNow);
      pivot.rotation.y = angle;
      if (!atRest || tNow === 0) {
        // 닫힌 문은 옷장 자리 안에 있어서 따로 막을 필요가 없어요. 움직이는 동안에도 막지 않아요.
        ctx.collision.setDynamic(id, null);
        return;
      }
      ctx.collision.setDynamic(id, {
        type: 'segment',
        x0: body, z0: hingeZ,
        x1: body + dir * width * Math.sin(angle), z1: hingeZ + dir * width * Math.cos(angle),
        thickness: doorT,
        above: (ctx.layout.BUILDING?.second ?? -2.66) / 2, // 3층에서만 막아요(같은 자리의 아래층 빈 집에서는 막지 않아요)
      });
    };
    place();
    ctx.interact.add(pivot, {
      id,
      label: () => (ctx.state.get(key) ? '옷장 닫기' : '옷장 열기'),
      onUse: () => ctx.state.set(key, !ctx.state.get(key)),
    });
    return (dt) => {
      const target = ctx.state.get(key) ? 1 : 0;
      if (tNow === target) return;
      tNow = tNow < target ? Math.min(target, tNow + dt / SECONDS) : Math.max(target, tNow - dt / SECONDS);
      const done = tNow === target;
      place(done);
      if (done) ctx.invalidate('all');
      else if (frame++ % 3 === 0) ctx.invalidate('shadows');
    };
  });

  // 몸통이나 안쪽을 누르면: 열린 문이 있으면 모두 닫고, 없으면 둘 다 열어요.
  const keys = ['wardrobe.north.open', 'wardrobe.south.open'];
  const anyOpen = () => keys.some((k) => ctx.state.get(k));
  ctx.interact.add(shell, {
    id: 'wardrobe.body',
    // 안쪽 벽은 옷장 깊이만큼 더 멀어요. 옷장 앞에 서면 안쪽까지 손이 닿게 해요.
    reach: ctx.layout.PLAYER.reach + (w.x1 - w.x0),
    label: () => (anyOpen() ? '옷장 닫기' : '옷장 열기'),
    onUse: () => {
      const open = !anyOpen();
      for (const k of keys) ctx.state.set(k, open);
    },
  });

  return { object3d: g, update: (dt) => doors.forEach((fn) => fn(dt)) };
}
