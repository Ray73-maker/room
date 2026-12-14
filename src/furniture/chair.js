// 바퀴 달린 책상 의자. 책상(북쪽)을 보고 놓여 있어요.
import { BoxGeometry, Group, Mesh, SphereGeometry } from 'three';
import { box, cylinder } from '../world/util.js';

export function create(ctx) {
  const c = ctx.layout.FURNITURE.chair;
  const fabric = ctx.materials.clone('chairFabric');
  fabric.color.set(0xc4c7cc);
  const dark = ctx.materials.get('plasticDark');
  const g = new Group();
  g.name = c.name;
  g.position.set(c.x, 0, c.z);
  g.rotation.y = (c.yawDeg * Math.PI) / 180;
  const o = { moving: true };
  box(g, -0.23, 0.23, c.seatH - 0.07, c.seatH, -0.23, 0.23, fabric, { r: 0.03, ...o });
  const back = new Mesh(backrestGeometry(), fabric);
  back.position.set(0, c.seatH + 0.13, 0.225);
  back.castShadow = back.receiveShadow = true;
  g.add(back);
  box(g, -0.02, 0.02, c.seatH - 0.02, c.seatH + 0.2, 0.2, 0.235, dark, o);
  cylinder(g, 0.026, 0.026, c.seatH - 0.15, ctx.materials.get('chrome'), 0, (c.seatH - 0.07 + 0.08) / 2 + 0.01, 0, o);
  // 다섯 다리가 만나는 가운데 허브와 좌판 밑의 기울기 장치
  cylinder(g, 0.05, 0.05, 0.05, dark, 0, 0.0825, 0, o);
  box(g, -0.1, 0.1, c.seatH - 0.11, c.seatH - 0.07, -0.1, 0.1, dark, o);
  const wheel = new SphereGeometry(0.03, 12, 8);
  for (let i = 0; i < 5; i++) {
    const arm = new Group();
    arm.rotation.y = (i * Math.PI * 2) / 5;
    g.add(arm);
    box(arm, -0.022, 0.022, 0.065, 0.1, 0, 0.3, dark, o);
    const w = new Mesh(wheel, dark);
    w.position.set(0, 0.035, 0.29); // 다리 팔 밑에 붙어요
    w.castShadow = true;
    arm.add(w);
  }
  // 앉기: 좌판을 누르면 앉고, 앉아서 둘러보면 의자가 함께 돌아요(360도). 몸의 움직임은 6단계에서 만들어요.
  // 앉은 채 이동하면 의자째 굴러가요. 의자가 있는 자리는 그 기기에만 기억하지 않고, 다시 열면 책상 앞으로 돌아와요.
  const id = 'furniture:chair';
  let shadowWait = 0;
  const shadows = (dt) => {
    shadowWait -= dt;
    if (shadowWait <= 0) { shadowWait = 0.1; ctx.invalidate('shadows'); }
  };
  ctx.interact.add(g, {
    id: 'chair',
    label: () => (ctx.player?.resting ? null : '의자에 앉기'),
    onUse: () => {
      if (ctx.player?.resting) return;
      ctx.collision.ignore(id, true);
      ctx.player.sit({
        x: g.position.x, z: g.position.z, eyeY: c.seatH + c.seatedEye,
        roll: c.rollSpeed, radius: c.radius,
        onMove(x, z) {
          g.position.x = x;
          g.position.z = z;
          shadows(1 / 60);
        },
        onStand() {
          ctx.collision.moveFurniture(id, g.position.x, g.position.z);
          ctx.collision.ignore(id, false);
        },
        onYaw(yaw, dt) {
          // 의자가 보는 쪽(앉은 사람 정면)을 따라 부드럽게 돌아요.
          let diff = yaw - g.rotation.y;
          diff = Math.atan2(Math.sin(diff), Math.cos(diff));
          if (Math.abs(diff) < 1e-4) return;
          g.rotation.y += diff * (1 - Math.exp(-dt * 10));
          shadows(dt);
        },
        // 일어나면 보던 쪽으로 한 걸음 나서요. 막혀 있으면 둘레를 돌며 빈 곳을 찾아요.
        standAt(yaw) {
          const out = [];
          for (const k of [0, 1, -1, 2, -2, 3, -3, 4]) {
            const a = yaw + (k * Math.PI) / 4;
            out.push({ x: g.position.x - Math.sin(a) * c.standOff, z: g.position.z - Math.cos(a) * c.standOff });
          }
          return out;
        },
      });
    },
  });
  return { object3d: g };
}

// 등받이: 아래가 좁고 어깨가 넓으며, 위 모서리가 둥글고, 앉은 사람 쪽으로 오목하게 휘어요.
// 잘게 나눈 얇은 상자를 구부려 만들어요. 원점은 등받이 아래 가운데예요.
function backrestGeometry() {
  const W = 0.42, H = 0.48, T = 0.03, R = 0.12;
  const geo = new BoxGeometry(W, H, T, 20, 16, 1);
  const pos = geo.attributes.position, uv = geo.attributes.uv;
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i), y = pos.getY(i) + H / 2, z = pos.getZ(i);
    const v = y / H;
    // 아래는 좁게(허리), 위는 넓게(어깨).
    x *= 0.78 + 0.22 * Math.sqrt(v);
    // 위 두 모서리를 둥글게 깎아요.
    const half = (W / 2) * (0.78 + 0.22 * Math.sqrt(v));
    const ex = Math.abs(x) - (half - R);
    if (ex > 0) y = Math.min(y, H - R + Math.sqrt(Math.max(0, R * R - ex * ex)));
    // 양옆이 앞(북쪽)으로 감싸고, 허리 부분이 살짝 앞으로 나와요.
    z -= 0.9 * x * x + 0.018 * Math.sin(Math.PI * Math.min(1, v * 1.6));
    pos.setXYZ(i, x, y, z);
    uv.setXY(i, x, y);
  }
  geo.computeVertexNormals();
  return geo;
}
