// 방의 껍데기: 벽(문과 창 자리를 뚫어서), 바닥, 천장, 걸레받이.
import { Group, Mesh, PlaneGeometry } from 'three';
import { box, openingsOf } from './util.js';
import { woodFloorTexture } from '../materials/wood.js';

const BASEBOARD_H = 0.07;
const BASEBOARD_T = 0.012;
const CROWN_H = 0.05; // 천장 몰딩 높이
const CROWN_T = 0.015; // 천장 몰딩 두께

export function create(ctx) {
  const L = ctx.layout;
  const H = L.CEILING_H;
  const group = new Group();
  group.name = '껍데기';
  const wallMat = ctx.materials.get('wall');

  // 바닥: 무늬 한 장이 2 m가 되도록 실제 좌표로 무늬 좌표를 매겨요.
  const floorMat = ctx.materials.get('floor');
  if (!floorMat.map && typeof document !== 'undefined') {
    floorMat.map = woodFloorTexture();
    floorMat.color.set(0xffffff);
    floorMat.needsUpdate = true;
  }
  const floor = (x0, x1, z0, z1, name) => {
    const geometry = new PlaneGeometry(x1 - x0, z1 - z0);
    const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2;
    const pos = geometry.attributes.position, uv = geometry.attributes.uv;
    for (let i = 0; i < pos.count; i++) uv.setXY(i, (cx + pos.getX(i)) / 2, (cz - pos.getY(i)) / 2);
    const mesh = new Mesh(geometry, floorMat);
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.set(cx, 0, cz);
    mesh.receiveShadow = true;
    mesh.name = name;
    mesh.userData.static = true;
    group.add(mesh);
  };
  for (const room of Object.values(L.ROOMS)) floor(room.x0, room.x1, room.z0, room.z1, `${room.name} 바닥`);
  for (const door of L.DOORS) {
    const wall = L.WALLS.find((w) => w.id === door.wall);
    if (wall.exterior) continue; // 방과 방 사이 문 아래에만 바닥을 이어요
    if (wall.along === 'z') floor(wall.x0, wall.x1, door.a0, door.a1, `${door.name} 아래 바닥`);
    else floor(door.a0, door.a1, wall.z0, wall.z1, `${door.name} 아래 바닥`);
  }

  // 벽: 문과 창 자리를 피해서 상자로 쌓아요.
  // 바깥벽은 방 쪽 면만 벽지를 바르고, 바깥을 향한 면은 바깥 마감(밝은 회색 칠)으로 해요.
  // 창 밖으로 다른 방의 바깥벽이 보일 때 방 안 벽지가 보이지 않게요.
  // 상자 면의 순서(three의 BoxGeometry): +x, -x, +y, -y, +z, -z
  const outsideMat = ctx.materials.get('exterior');
  const FACE_INDEX = { x1: 0, x0: 1, z1: 4, z0: 5 };
  const materialsOf = (wall) => {
    if (!wall.exterior) return wallMat;
    const inside = new Set((wall.faces ?? []).map((f) => f.side));
    const list = Array(6).fill(wallMat);
    for (const side of wall.along === 'x' ? ['z0', 'z1'] : ['x0', 'x1']) {
      if (!inside.has(side)) list[FACE_INDEX[side]] = outsideMat;
    }
    return list;
  };
  for (const wall of L.WALLS) {
    const alongX = wall.along === 'x';
    const mat = materialsOf(wall);
    const seg = (a0, a1, y0, y1) => {
      if (a1 - a0 < 1e-4 || y1 - y0 < 1e-4) return;
      if (alongX) box(group, a0, a1, y0, y1, wall.z0, wall.z1, mat, { name: wall.id });
      else box(group, wall.x0, wall.x1, y0, y1, a0, a1, mat, { name: wall.id });
    };
    let a = alongX ? wall.x0 : wall.z0;
    for (const o of openingsOf(L, wall.id)) {
      seg(a, o.a0, 0, H);
      seg(o.a0, o.a1, 0, o.y0);
      seg(o.a0, o.a1, o.y1, H);
      a = o.a1;
    }
    seg(a, alongX ? wall.x1 : wall.z1, 0, H);

    // 걸레받이: 방 안에서 보이는 면의 발치를 따라 두르고, 문 자리는 비워요.
    for (const face of wall.faces ?? []) {
      const doors = L.DOORS.filter((d) => d.wall === wall.id).sort((p, q) => p.a0 - q.a0);
      let s = face.a0;
      const strip = (b0, b1) => {
        if (b1 - b0 < 0.02) return;
        const t = BASEBOARD_T, m = ctx.materials.get('baseboard');
        let mesh;
        if (face.side === 'z1') mesh = box(group, b0, b1, 0, BASEBOARD_H, wall.z1, wall.z1 + t, m, { cast: false, name: '걸레받이' });
        else if (face.side === 'z0') mesh = box(group, b0, b1, 0, BASEBOARD_H, wall.z0 - t, wall.z0, m, { cast: false, name: '걸레받이' });
        else if (face.side === 'x1') mesh = box(group, wall.x1, wall.x1 + t, 0, BASEBOARD_H, b0, b1, m, { cast: false, name: '걸레받이' });
        else mesh = box(group, wall.x0 - t, wall.x0, 0, BASEBOARD_H, b0, b1, m, { cast: false, name: '걸레받이' });
        // 얇은 윗면에서 구석 그늘 계산이 흔들려 벽 발치에 점선이 생겨요. 그늘 계산에서만 빼요.
        mesh.userData.noAO = true;
      };
      // 방문은 문선 바깥에서 끊어서, 걸레받이와 문선의 앞면이 겹치지 않게 해요.
      const casing = (d) => (d.kind === 'entrance' ? 0 : L.DOOR_SPEC.casing ?? 0);
      for (const d of doors) {
        if (d.a1 <= face.a0 || d.a0 >= face.a1) continue;
        strip(s, d.a0 - casing(d));
        s = d.a1 + casing(d);
      }
      strip(s, face.a1);

      // 천장 몰딩: 천장 바로 아래에 얇은 띠를 둘러요. 얇은 면에서 구석 그늘 계산이 흔들리지 않게 그 계산에서 빼요.
      const mt = CROWN_T, mm = ctx.materials.get('moulding'), y0 = H - CROWN_H, mo = { cast: false, name: '천장 몰딩' };
      let crown;
      if (face.side === 'z1') crown = box(group, face.a0, face.a1, y0, H, wall.z1, wall.z1 + mt, mm, mo);
      else if (face.side === 'z0') crown = box(group, face.a0, face.a1, y0, H, wall.z0 - mt, wall.z0, mm, mo);
      else if (face.side === 'x1') crown = box(group, wall.x1, wall.x1 + mt, y0, H, face.a0, face.a1, mm, mo);
      else crown = box(group, wall.x0 - mt, wall.x0, y0, H, face.a0, face.a1, mm, mo);
      crown.userData.noAO = true;
    }
  }

  // 천장과 지붕(햇빛이 창으로만 들어오게 막아요), 바닥 아래 판
  const xs = L.WALLS.flatMap((w) => [w.x0, w.x1]), zs = L.WALLS.flatMap((w) => [w.z0, w.z1]);
  const x0 = Math.min(...xs), x1 = Math.max(...xs), z0 = Math.min(...zs), z1 = Math.max(...zs);
  // 건물 모양(ㄱ자)대로 깔아요. 네모로 깔면 침대 방만 남쪽으로 더 나온 자리에서 판이 처마처럼 튀어나와 보여요.
  const D = L.ROOMS.desk, Bd = L.ROOMS.bed;
  const zStep = D.z1 + L.T_EXT, xStep = Bd.x1 + L.T_EXT;
  const parts = Bd.z1 > D.z1 && Bd.x1 < D.x0 + 1e-6
    ? [[x0, x1, z0, zStep], [x0, xStep, zStep, z1]]
    : [[x0, x1, z0, z1]];
  for (const [a0, a1, b0, b1] of parts) {
    box(group, a0, a1, H, H + L.T_SLAB, b0, b1, ctx.materials.get('ceiling'), { name: '천장' });
    box(group, a0, a1, -L.T_SLAB, -0.002, b0, b1, wallMat, { name: '바닥 아래 판', recv: false });
  }

  return { object3d: group };
}
