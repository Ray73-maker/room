// 침대: 낮은 흰 틀, 매트리스, 이불, 베개. 머리맡은 layout의 head 쪽이에요.
import { BoxGeometry, Group, Mesh, Vector3 } from 'three';
import { box } from '../world/util.js';

export function create(ctx) {
  const b = ctx.layout.FURNITURE.bed;
  const white = ctx.materials.get('furnitureWhite');
  const g = new Group();
  g.name = b.name;
  // 머리맡이 서쪽일 때 기준으로 만들고, 동쪽이면 좌우를 뒤집어요.
  const flip = b.head === 'east';
  const X = (a) => (flip ? b.x1 - a : b.x0 + a);
  const span = (a0, a1) => [Math.min(X(a0), X(a1)), Math.max(X(a0), X(a1))];
  const len = b.x1 - b.x0;
  box(g, ...span(0.04, len), 0.1, 0.27, b.z0 + 0.005, b.z1, white, { r: 0.006 });
  // 받침: 옆판보다 5 cm 안쪽으로 들어가서 바닥까지 내려와요. 옆판이 떠 보이지 않아요.
  box(g, ...span(0.04, len - 0.05), 0, 0.1, b.z0 + 0.05, b.z1 - 0.05, white, { r: 0.004 });
  box(g, ...span(0, 0.04), 0, 0.92, b.z0 + 0.005, b.z1, white, { r: 0.006 });
  box(g, ...span(0.05, len - 0.012), 0.27, 0.48, b.z0 + 0.015, b.z1 - 0.012, ctx.materials.get('mattress'), { r: 0.05 });
  // 이불: 매트리스 옆과 발치로 늘어져서 매트리스 옆면 위쪽을 덮어요.
  box(g, ...span(0.62, len + 0.03), 0.33, 0.545, b.z0 + 0.012, b.z1 + 0.035, ctx.materials.get('bedding'), { r: 0.04 });
  box(g, ...span(0.56, 0.7), 0.33, 0.565, b.z0 + 0.012, b.z1 + 0.035, ctx.materials.get('bedding'), { r: 0.045 });
  // 베개: 가운데가 부풀고 네 귀퉁이가 얇게 눌린 모양
  const [px0, px1] = span(0.1, 0.5);
  const pillow = new Mesh(pillowGeometry(px1 - px0, 0.13, b.z1 - b.z0 - 0.32), ctx.materials.get('pillow'));
  pillow.position.set((px0 + px1) / 2, 0.47, (b.z0 + b.z1) / 2);
  pillow.castShadow = pillow.receiveShadow = true;
  pillow.userData.static = true;
  g.add(pillow);

  // 눕기: 침대를 누르면 머리를 베개에 대고 바로 누워요. 몸의 움직임은 6단계에서 만들어요.
  ctx.interact.add(g, {
    id: 'bed',
    label: () => (ctx.player?.resting ? null : '침대에 눕기'),
    onUse: () => {
      if (ctx.player?.resting) return;
      const zc = (b.z0 + b.z1) / 2, side = b.z1 + b.standOff;
      ctx.player.lie({
        x: X(b.headAt), z: zc, eyeY: b.lyingEye,
        head: new Vector3(flip ? 1 : -1, 0, 0),
        // 일어나면 침대 옆(방 쪽)에 서서 방을 봐요.
        standAt: () => [X(0.7), X(1.2), X(0.3), X(1.7)].map((x) => ({ x, z: side })).concat([{ x: flip ? b.x0 - b.standOff : b.x1 + b.standOff, z: zc }]),
        standYaw: Math.PI,
      });
    },
  });
  return { object3d: g };
}

/** 베개 모양: 잘게 나눈 상자를 가운데는 두껍게, 가장자리로 갈수록 얇게 눌러요. 원점은 아래 가운데예요. */
function pillowGeometry(w, h, d) {
  const geo = new BoxGeometry(w, h, d, 10, 4, 14);
  const pos = geo.attributes.position, uv = geo.attributes.uv;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
    const u = (2 * x) / w, v = (2 * z) / d;
    // 가장자리 두께는 가운데의 35%예요. 모서리는 안쪽으로 조금 둥글려요.
    const puff = 0.35 + 0.65 * Math.sqrt(Math.max(0, 1 - u * u)) * Math.sqrt(Math.max(0, 1 - v * v));
    const ny = (y / h) * puff * h + (h * puff) / 2;
    pos.setXYZ(i, x * (1 - 0.05 * v * v), ny, z * (1 - 0.04 * u * u));
    uv.setXY(i, x + z, ny);
  }
  geo.computeVertexNormals();
  return geo;
}
