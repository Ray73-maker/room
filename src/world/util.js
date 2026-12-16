// 방의 것들을 만들 때 함께 쓰는 도우미예요.
import { BoxGeometry, BufferAttribute, Color, CylinderGeometry, Group, Mesh } from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

/**
 * 두 모서리 좌표로 상자를 만들어 parent에 넣어요.
 * 옵션: r 모서리 둥글기, cast·recv 그림자, name 이름, moving 움직이는 것이면 true
 */
export function box(parent, x0, x1, y0, y1, z0, z1, material, o = {}) {
  const w = x1 - x0, h = y1 - y0, d = z1 - z0;
  const r = o.r ? Math.min(o.r, w / 2.01, h / 2.01, d / 2.01) : 0;
  const geometry = r > 0 ? new RoundedBoxGeometry(w, h, d, 3, r) : new BoxGeometry(w, h, d);
  // 무늬 좌표를 실제 좌표(미터)로 매겨요. 그래야 큰 벽과 작은 조각에서 무늬 굵기가 같아요.
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, cz = (z0 + z1) / 2;
  const pos = geometry.attributes.position, nor = geometry.attributes.normal, uv = geometry.attributes.uv;
  for (let i = 0; i < pos.count; i++) {
    const ax = Math.abs(nor.getX(i)), ay = Math.abs(nor.getY(i)), az = Math.abs(nor.getZ(i));
    const X = cx + pos.getX(i), Y = cy + pos.getY(i), Z = cz + pos.getZ(i);
    if (ax >= ay && ax >= az) uv.setXY(i, Z, Y);
    else if (ay >= az) uv.setXY(i, X, Z);
    else uv.setXY(i, X, Y);
  }
  const mesh = new Mesh(geometry, material);
  mesh.position.set(cx, cy, cz);
  mesh.castShadow = o.cast !== false;
  mesh.receiveShadow = o.recv !== false;
  if (o.name) mesh.name = o.name;
  if (!o.moving) mesh.userData.static = true;
  parent.add(mesh);
  return mesh;
}

/** 세운 원기둥을 만들어 parent에 넣어요. (x, y, z)는 가운데예요. */
export function cylinder(parent, r0, r1, h, material, x, y, z, o = {}) {
  const mesh = new Mesh(new CylinderGeometry(r0, r1, h, o.segments ?? 24), material);
  mesh.position.set(x, y, z);
  mesh.castShadow = o.cast !== false;
  mesh.receiveShadow = o.recv !== false;
  if (o.name) mesh.name = o.name;
  if (!o.moving) mesh.userData.static = true;
  parent.add(mesh);
  return mesh;
}

/**
 * 작은 부품이 많은 물건을 재질별로 한 덩어리씩 합쳐요(그리는 횟수를 줄여요). 움직이지 않는 것에만 써요.
 * group은 부모에 붙이기 전의 것이어야 해요(자리와 돌린 각은 합친 모양에 녹아들어요). 돌려받은 Group을 대신 붙여요.
 * 재질이 꼭짓점 색을 쓰면(vertexColors) 부품마다 mesh.userData.tint(16진 색)로 칠해요. 여러 색의 작은 물건을 한 번에 그릴 수 있어요.
 */
export function bake(group) {
  group.updateMatrixWorld(true);
  const buckets = new Map();
  group.traverse((m) => {
    if (!m.isMesh) return;
    const geo = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone();
    geo.applyMatrix4(m.matrixWorld);
    for (const k of Object.keys(geo.attributes)) if (k !== 'position' && k !== 'normal' && k !== 'uv') geo.deleteAttribute(k);
    if (m.material.vertexColors) {
      const c = new Color(m.userData.tint ?? 0xffffff);
      const n = geo.attributes.position.count, arr = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) arr.set([c.r, c.g, c.b], i * 3);
      geo.setAttribute('color', new BufferAttribute(arr, 3));
    }
    const key = `${m.material.uuid}:${m.castShadow ? 1 : 0}`;
    if (!buckets.has(key)) buckets.set(key, { material: m.material, cast: m.castShadow, geos: [] });
    buckets.get(key).geos.push(geo);
    m.geometry.dispose();
  });
  const out = new Group();
  out.name = group.name;
  for (const { material, cast, geos } of buckets.values()) {
    const mesh = new Mesh(mergeGeometries(geos, false), material);
    for (const x of geos) x.dispose();
    mesh.castShadow = cast;
    mesh.receiveShadow = true;
    mesh.userData.static = true;
    out.add(mesh);
  }
  return out;
}

export const wallsById = (layout) => Object.fromEntries(layout.WALLS.map((w) => [w.id, w]));

/**
 * 벽에 붙는 것의 좌표를 벽 기준으로 쓰게 해 줘요.
 * u: 벽을 따라가는 좌표(실제 x 또는 z), v: 높이, n: 방 안쪽 면에서 벽 속(바깥) 쪽으로 들어간 깊이.
 * outward: 방에서 벽 바깥을 향하는 방향. 돌려주는 함수는 [x0, x1, y0, y1, z0, z1]을 줘요.
 */
export function wallMapper(wall, outward) {
  if (wall.along === 'x') {
    const zi = outward[2] > 0 ? wall.z0 : wall.z1;
    const s = outward[2] > 0 ? 1 : -1;
    return (u0, u1, v0, v1, n0, n1) => [u0, u1, v0, v1, Math.min(zi + s * n0, zi + s * n1), Math.max(zi + s * n0, zi + s * n1)];
  }
  const xi = outward[0] > 0 ? wall.x0 : wall.x1;
  const s = outward[0] > 0 ? 1 : -1;
  return (u0, u1, v0, v1, n0, n1) => [Math.min(xi + s * n0, xi + s * n1), Math.max(xi + s * n0, xi + s * n1), v0, v1, u0, u1];
}

/** 벽에 난 문과 창의 자리를 벽을 따라가는 순서로 돌려줘요. */
export function openingsOf(layout, wallId) {
  return [
    ...layout.WINDOWS.filter((o) => o.wall === wallId).map((o) => ({ a0: o.a0, a1: o.a1, y0: o.sill, y1: o.head, kind: 'window' })),
    ...layout.DOORS.filter((o) => o.wall === wallId).map((o) => ({ a0: o.a0, a1: o.a1, y0: 0, y1: o.head, kind: 'door' })),
  ].sort((p, q) => p.a0 - q.a0);
}
