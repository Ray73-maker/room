// 전신 거울: 침대 방 서쪽 벽에 걸려 있고, 방이 실제로 비쳐요.
// 거울은 방을 한 번 더 그리는 것이라, 보일 수 있을 때만 다시 그려요.
import { Color, Group, Matrix4, PlaneGeometry, Vector4 } from 'three';
import { Reflector } from 'three/addons/objects/Reflector.js';
import { box } from '../world/util.js';

export function create(ctx) {
  const L = ctx.layout;
  const m = L.MIRROR;
  if (!m) return null;
  const wall = L.WALLS.find((w) => w.id === m.wall);
  const room = L.ROOMS[m.room];
  const g = new Group();
  g.name = m.name;

  // 벽의 방 안쪽 면에서 거울이 튀어나온 자리 (벽이 남북으로 뻗은 경우만 다뤄요)
  const fx = m.facing[0];
  const face = fx > 0 ? wall.x1 : wall.x0;
  const x0 = Math.min(face, face + fx * m.depth), x1 = Math.max(face, face + fx * m.depth);
  // 뒤판 위에 네 변 막대를 유리보다 6 mm 앞으로 나오게 둘러서, 틀이 유리를 감싸 보여요.
  const frameMat = ctx.materials.get('mirrorFrame'), fo = { r: 0.004, name: '거울 틀' };
  box(g, x0, x1, m.bottom + 0.001, m.top - 0.001, m.a0 + 0.001, m.a1 - 0.001, frameMat, { name: '거울 틀' });
  const bx0 = Math.min(face, face + fx * (m.depth + 0.007)), bx1 = Math.max(face, face + fx * (m.depth + 0.007));
  box(g, bx0, bx1, m.bottom, m.bottom + m.frame, m.a0, m.a1, frameMat, fo);
  box(g, bx0, bx1, m.top - m.frame, m.top, m.a0, m.a1, frameMat, fo);
  box(g, bx0, bx1, m.bottom + m.frame, m.top - m.frame, m.a0, m.a0 + m.frame, frameMat, fo);
  box(g, bx0, bx1, m.bottom + m.frame, m.top - m.frame, m.a1 - m.frame, m.a1, frameMat, fo);

  const tier = ctx.quality.tier;
  const scale = tier === 'high' ? 1 : tier === 'mid' ? 0.75 : 0.5;
  const w = m.a1 - m.a0 - 2 * m.frame, h = m.top - m.bottom - 2 * m.frame;
  const glass = new Reflector(new PlaneGeometry(w, h), {
    // 비친 모습을 그리는 그림의 크기예요. 아래 crop 덕분에 이 그림 전체가 거울에 쓰여요.
    textureWidth: Math.round(640 * scale),
    textureHeight: Math.round((640 * scale * h) / w),
    color: new Color().setRGB(0.45, 0.465, 0.46), // 실제 거울처럼 비친 모습이 조금 어둡고 아주 옅게 청록빛이에요
    clipBias: 0.002,
    multisample: 0, // 아이패드에서 안전하게
  });
  glass.name = '거울 유리';
  glass.rotation.y = (fx * Math.PI) / 2;
  glass.position.set(face + fx * (m.depth + 0.001), (m.bottom + m.top) / 2, (m.a0 + m.a1) / 2);
  glass.userData.noAO = true; // 구석 그늘 계산에서 빼요
  glass.userData.skipGI = true; // 반사광을 계산하는 동안에는 숨겨요
  g.add(glass);
  // three의 거울은 비친 모습을 「화면 전체」 크기로 그린 뒤 거울이 차지한 조각만 써요. 그래서 거울이 화면의 1/10이면
  // 그림도 1/10만 쓰여 가장자리가 계단처럼 깨져 보였어요(2026-12-16, 사용자 사진 「약간 깨지는 건 한계인가」).
  // 거울 네 귀퉁이가 화면에서 차지하는 네모만 그리도록, 보는 범위를 그 네모로 좁힌 카메라(cropCam)를 대신 넘겨요.
  // three의 거울은 한쪽으로 치우친 보는 범위도 다루므로(좌우를 뒤집어 맞춰요) 비친 자리는 그대로 맞아요.
  const cropCam = ctx.camera.clone();
  // 거울에는 내 몸(src/character/self.js)이 머리까지 비쳐요. 머리는 따로 된 층이라 내 눈으로 보는 화면에는 안 나와요.
  const mirrorCam = glass.getReflectionCamera(cropCam);
  mirrorCam.layers.enable(L.CHARACTER.layer);
  mirrorCam.layers.enable(L.CHARACTER.headLayer);
  const corners = [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]];
  const v = new Vector4(), C = new Matrix4();
  /** 거울이 화면에서 차지하는 네모로 좁히는 행렬. 화면 밖이면 null, 귀퉁이가 눈 뒤로 넘어가면 'full'(좁히지 않음). */
  const crop = (camera) => {
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    for (const [cx, cy] of corners) {
      v.set(cx, cy, 0, 1).applyMatrix4(glass.matrixWorld).applyMatrix4(camera.matrixWorldInverse).applyMatrix4(camera.projectionMatrix);
      if (v.w <= 1e-4) return 'full';
      x0 = Math.min(x0, v.x / v.w); x1 = Math.max(x1, v.x / v.w);
      y0 = Math.min(y0, v.y / v.w); y1 = Math.max(y1, v.y / v.w);
    }
    const pad = 0.01;
    x0 = Math.max(-1, x0 - pad); x1 = Math.min(1, x1 + pad);
    y0 = Math.max(-1, y0 - pad); y1 = Math.min(1, y1 + pad);
    if (x1 - x0 < 1e-3 || y1 - y0 < 1e-3) return null;
    const sx = 2 / (x1 - x0), sy = 2 / (y1 - y0);
    return C.set(sx, 0, 0, -(x1 + x0) / (x1 - x0), 0, sy, 0, -(y1 + y0) / (y1 - y0), 0, 0, 1, 0, 0, 0, 0, 1);
  };

  // 거울이 있는 방에 있거나, 옆방에서 열린 문 너머로 볼 수 있을 때만 다시 그려요.
  const others = L.DOORS.filter((d) => !L.WALLS.find((x) => x.id === d.wall).exterior);
  const canSee = () => {
    const p = ctx.camera.position;
    if (p.x >= room.x0 - 0.2 && p.x <= room.x1 + 0.2 && p.z >= room.z0 - 0.2 && p.z <= room.z1 + 0.2) return true;
    return others.some((d) => (ctx.state.get(`door.${d.id}.t`) ?? 1) > 0.02);
  };
  const draw = glass.onBeforeRender;
  glass.onBeforeRender = function (renderer, scene, camera) {
    if (ctx.metering || scene.overrideMaterial || camera !== ctx.camera || !canSee()) return;
    const c = crop(camera);
    if (c === null) return; // 거울이 화면 밖이에요
    cropCam.matrixWorld.copy(camera.matrixWorld);
    cropCam.matrixWorldInverse.copy(camera.matrixWorldInverse);
    cropCam.near = camera.near;
    cropCam.far = camera.far;
    cropCam.projectionMatrix.copy(camera.projectionMatrix);
    if (c !== 'full') cropCam.projectionMatrix.premultiply(c);
    draw.call(this, renderer, scene, cropCam);
  };

  return { object3d: g };
}
