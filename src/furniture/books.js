// 책장에 꽂힌 책. 사용자가 고름(2026-12-13). 어느 칸에 얼마나 꽂을지는 src/layout.js의 bookshelf.books에 있어요.
// 책 한 권 한 권을 따로 그리지 않고 한 덩어리(InstancedMesh)로 그려서 가볍게 해요.
import { BoxGeometry, Color, InstancedMesh, Object3D } from 'three';

// 바랜 듯한 표지 색들. 흰 방에 튀지 않게 채도를 낮췄어요.
const COVERS = [0x3d4f63, 0x8a3b32, 0xd8d2c4, 0x2f5a4a, 0xc9a45c, 0x5b4a6b, 0xe9e6df, 0x24282e, 0x9fb4c2, 0xb86b45, 0x6e7a5a, 0xf0ede6];

export function create(ctx) {
  const s = ctx.layout.FURNITURE.bookshelf;
  if (!s.books?.length) return null;
  const t = 0.018, mid = (s.z0 + s.z1) / 2, gap = (s.h - 0.06 - t) / 5;
  const rand = seeded(s.bookSeed ?? 1);
  const list = [];
  for (const spot of s.books) {
    const floor = 0.06 + spot.row * gap + t, room = gap - t - 0.02;
    const z0 = spot.col === 0 ? s.z0 + t : mid + t / 2;
    const z1 = spot.col === 0 ? mid - t / 2 : s.z1 - t;
    const end = z0 + (z1 - z0) * spot.fill;
    let z = z0 + 0.004;
    while (true) {
      const thick = 0.014 + rand() * 0.028;
      if (z + thick > end) break;
      const tall = Math.min(room, 0.17 + rand() * 0.11);
      const deep = 0.13 + rand() * 0.08;
      const front = s.x0 + 0.012 + rand() * 0.01; // 책등이 책장 앞에서 조금씩 다르게 들어가요
      list.push({ x: front + deep / 2, y: floor + tall / 2, z: z + thick / 2, w: deep, h: tall, d: thick, color: COVERS[Math.floor(rand() * COVERS.length)] });
      z += thick + 0.0015;
    }
  }
  const mesh = new InstancedMesh(new BoxGeometry(1, 1, 1), ctx.materials.get('bookCover'), list.length);
  mesh.name = '책';
  const dummy = new Object3D(), color = new Color();
  list.forEach((b, i) => {
    dummy.position.set(b.x, b.y, b.z);
    dummy.scale.set(b.w, b.h, b.d);
    dummy.updateMatrix();
    mesh.setMatrixAt(i, dummy.matrix);
    mesh.setColorAt(i, color.setHex(b.color));
  });
  mesh.computeBoundingSphere();
  mesh.castShadow = mesh.receiveShadow = true;
  mesh.userData.static = true;
  return { object3d: mesh };
}

/** 늘 같은 순서로 나오는 무작위 수(0~1). 열 때마다 책이 바뀌지 않게 해요. */
function seeded(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let r = Math.imul(a ^ (a >>> 15), 1 | a);
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}
