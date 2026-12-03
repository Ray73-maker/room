// 창: 흰 샷시 틀, 유리, 창턱, 가로 블라인드. 블라인드 날개가 실제 그림자를 드리워요.
import { BoxGeometry, Group, InstancedMesh, Object3D } from 'three';
import { box, wallMapper, wallsById } from './util.js';

const FRAME = 0.06;
const SLAT_PITCH = 0.0215;

export function create(ctx) {
  const L = ctx.layout;
  const walls = wallsById(L);
  const group = new Group();
  group.name = '창';
  const frameMat = ctx.materials.get('windowFrame');
  const dummy = new Object3D();
  dummy.rotation.order = 'YXZ';

  for (const w of L.WINDOWS) {
    const wall = walls[w.wall];
    const m = wallMapper(wall, w.facing);
    const b = (u0, u1, v0, v1, n0, n1, material, o) => box(group, ...m(u0, u1, v0, v1, n0, n1), material, { name: w.name, ...o });
    const mid = (w.a0 + w.a1) / 2;
    b(w.a0, w.a1, w.sill, w.sill + FRAME, 0.06, 0.17, frameMat);
    b(w.a0, w.a1, w.head - FRAME, w.head, 0.06, 0.17, frameMat);
    b(w.a0, w.a0 + FRAME, w.sill, w.head, 0.06, 0.17, frameMat);
    b(w.a1 - FRAME, w.a1, w.sill, w.head, 0.06, 0.17, frameMat);
    b(mid - 0.035, mid + 0.035, w.sill + FRAME, w.head - FRAME, 0.07, 0.15, frameMat);
    // 유리는 구석 그늘 계산에서 빼요(안 그러면 유리 전체가 그늘진 벽처럼 어두워져요).
    b(w.a0 + FRAME, w.a1 - FRAME, w.sill + FRAME, w.head - FRAME, 0.105, 0.11, ctx.materials.get('glass'), { cast: false, recv: false }).userData.noAO = true;
    b(w.a0 - 0.03, w.a1 + 0.03, w.sill - 0.03, w.sill, -0.05, 0.06, frameMat);

    // 블라인드: 올린 만큼은 비우고, 걷어 올린 날개는 아래 막대 위에 겹쳐 둬요.
    const raised = ctx.state.get(`blind.${w.id}.raised`) ?? w.blind.raised;
    const tilt = (((ctx.state.get(`blind.${w.id}.tiltDeg`) ?? w.blind.tiltDeg) + 24) * Math.PI) / 180;
    const bottom = w.sill + (w.head - w.sill) * raised;
    b(w.a0 + 0.01, w.a1 - 0.01, w.head - 0.03, w.head, 0.005, 0.04, frameMat);
    b(w.a0 + 0.012, w.a1 - 0.012, bottom, bottom + 0.085, 0.006, 0.035, frameMat);
    const ys = [];
    for (let y = w.head - 0.045; y > bottom + 0.09; y -= SLAT_PITCH) ys.push(y);
    const alongX = wall.along === 'x';
    const slats = new InstancedMesh(new BoxGeometry(w.a1 - w.a0 - 0.024, 0.002, 0.025), ctx.materials.get('blindSlat'), ys.length);
    slats.name = `${w.name} 블라인드`;
    slats.castShadow = true;
    slats.receiveShadow = true;
    slats.userData.static = true;
    const [x0, x1, , , z0, z1] = m(w.a0, w.a1, 0, 1, 0.008, 0.033);
    dummy.rotation.y = alongX ? 0 : Math.PI / 2;
    dummy.rotation.x = tilt * (alongX ? w.facing[2] : -w.facing[0]);
    ys.forEach((y, i) => {
      dummy.position.set((x0 + x1) / 2, y, (z0 + z1) / 2);
      dummy.updateMatrix();
      slats.setMatrixAt(i, dummy.matrix);
    });
    group.add(slats);
  }
  return { object3d: group };
}
