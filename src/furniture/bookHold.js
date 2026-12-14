// 손에 든 책: 책장에서 꺼내고, 펴고, 쪽을 넘기고, 필기하고, 다시 꽂아요(사용자가 정함, 2026-12-14).
//
// 책 모형의 원점은 책등(접히는 곳)이고, 펼치면 쪽이 +z(보는 사람 쪽)를 봐요. 오른쪽 반은 +x로, 왼쪽 반은 -x로 펼쳐져요.
// 왼쪽 반을 책등을 축으로 180도 돌려 오른쪽 위에 덮으면 닫힌 책이 되고, 앞표지가 +z를 봐요.
// 손에 든 책은 카메라를 따라다녀요. 밝기 재기와 반사광 계산에는 보이지 않게 1번 층에만 둬요.
// 책장에서 꺼낸 뒤에는 BOOK_HOLD.scale 배율로 줄여 그만큼 눈 가까이에 그려요(화면에서는 같은 크기).
// 벽이나 책장에 가까이 서도 책이 그 속으로 파고들지 않게 하려고요.
//
// 책상에 내려놓기(사용자 요청, 2026-12-14): 책을 든 채 책상 윗면을 누르면 그 자리에 눕혀 놓아요. 놓인 책은
// 손이 닿는 곳에서 눌러 펴고, 넘기고, 필기하고, '책 들기'로 다시 들어요. 놓인 동안에는 방에 고정돼요(anchor 'desk').
// 손에 든 책의 pose는 카메라 기준, 놓인 책의 pose는 방(세계) 기준이에요. 둘 다 '줄이지 않은 책'의 자리예요.
//
// 필기: '필기'를 켜면 쪽 위를 손가락·펜·마우스로 그어 써요. 애플 펜슬을 한 번 쓰면 그다음부터는
// 손가락이 쪽에 닿아도 쓰지 않고 둘러보기가 돼요(손바닥이 닿아도 괜찮게). 필기는 이 기기에만 저장해요.
import { BackSide, BoxGeometry, BufferGeometry, CanvasTexture, Euler, FrontSide, Group, Matrix4, Mesh, MeshBasicMaterial, PlaneGeometry, Quaternion, Raycaster, Vector2, Vector3 } from 'three';
import { PAPER, SERIES, drawPageBase, drawStroke } from './bookArt.js';
import { ERASER_RADIUS, PEN_COLORS, PEN_COLOR_NAMES, PEN_WIDTH, createNotes, deviceStorage, makeStroke, pushPoint } from './bookNotes.js';

export const HELD_LAYER = 1;
const LEAF_SEGMENTS = 24;
const OPEN_ANGLE = 0.12; // 펼친 두 쪽이 살짝 V자로 올라온 각도(라디안)
const PAGE_CACHE = 8; // 그려 둔 쪽 그림을 몇 장까지 들고 있을지
const ease = (t) => t * t * (3 - 2 * t);

export function createBookHolder(ctx, { art, books, slots }) {
  const H = ctx.layout.BOOK_HOLD;
  const notes = createNotes(deviceStorage());
  ctx.camera.layers.enable(HELD_LAYER);

  // ── 모형
  const root = new Group();
  root.name = '손에 든 책';
  root.visible = false;
  const model = new Group();
  const leftPivot = new Group(), rightPivot = new Group();
  root.add(model);
  model.add(leftPivot, rightPivot);
  const unit = new BoxGeometry(1, 1, 1);
  const edge = art.material(null, 0.9, PAPER);
  const cover = art.material(null, 0.5, '#888888');
  const front = art.material(null, 0.5);
  const spineMat = art.material(null, 0.5);
  const leftPage = art.material(null, 0.92);
  const rightPage = art.material(null, 0.92);
  const leafFrontMat = art.material(null, 0.92);
  const leafBackMat = art.material(null, 0.92);
  leafFrontMat.side = FrontSide;
  leafBackMat.side = BackSide;
  // 상자 면 순서: +x, -x, +y, -y, +z, -z
  const leftBlock = new Mesh(unit, [edge, edge, edge, edge, leftPage, edge]);
  const leftBoard = new Mesh(unit, [cover, cover, cover, cover, cover, front]);
  const rightBlock = new Mesh(unit, [edge, edge, edge, edge, rightPage, edge]);
  const rightBoard = new Mesh(unit, [cover, cover, cover, cover, cover, cover]);
  const spine = new Mesh(unit, [cover, spineMat, cover, cover, cover, cover]);
  leftPivot.add(leftBlock, leftBoard);
  rightPivot.add(rightBlock, rightBoard);
  model.add(spine);

  // 넘어가는 한 장: 앞면과 뒷면이 같은 점들을 나눠 쓰고, 뒷면은 그림을 좌우로 뒤집어 붙여요.
  const leafGeo = new PlaneGeometry(1, 1, LEAF_SEGMENTS, 1);
  const leafBackGeo = new BufferGeometry();
  leafBackGeo.setIndex(leafGeo.index);
  leafBackGeo.setAttribute('position', leafGeo.attributes.position);
  leafBackGeo.setAttribute('normal', leafGeo.attributes.normal);
  const backUv = leafGeo.attributes.uv.clone();
  for (let i = 0; i < backUv.count; i++) backUv.setX(i, 1 - backUv.getX(i));
  leafBackGeo.setAttribute('uv', backUv);
  const leafFront = new Mesh(leafGeo, leafFrontMat);
  const leafBack = new Mesh(leafBackGeo, leafBackMat);
  for (const m of [leafFront, leafBack]) {
    m.visible = false;
    m.frustumCulled = false;
    model.add(m);
  }
  // 책상 위 그늘: 가장자리로 갈수록 옅어지는 판(코드로 그림). 모형에 붙어 함께 움직여요.
  const contactTex = (() => {
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const g = c.getContext('2d');
    const img = g.createImageData(64, 64);
    for (let y = 0; y < 64; y++) for (let x = 0; x < 64; x++) {
      const ex = Math.max(0, Math.abs(x - 31.5) / 31.5 * 1.25 - 0.25), ey = Math.max(0, Math.abs(y - 31.5) / 31.5 * 1.25 - 0.25);
      const k = Math.max(0, 1 - Math.hypot(ex, ey) * 1.15);
      img.data[(y * 64 + x) * 4 + 3] = Math.round(255 * k * k);
    }
    g.putImageData(img, 0, 0);
    return new CanvasTexture(c);
  })();
  const contact = new Mesh(new PlaneGeometry(1, 1), new MeshBasicMaterial({ color: 0x000000, map: contactTex, transparent: true, opacity: 0.42, depthWrite: false }));
  contact.visible = false;
  contact.renderOrder = -1;
  model.add(contact);

  root.traverse((o) => {
    o.layers.set(HELD_LAYER);
    if (o.isMesh) {
      // 그림자는 받아요(안 받으면 방 안에서도 햇빛을 그대로 받아 하얗게 떠요). 드리우지는 않아요.
      o.castShadow = false;
      o.receiveShadow = true;
    }
  });

  // ── 책상 윗면: 책을 든 채 누르면 그 자리에 놓아요. 보이지 않는 얇은 판이에요(누르기만 받아요).
  const DK = ctx.layout.FURNITURE.desk;
  const deskPlate = new Mesh(new BoxGeometry(DK.x1 - DK.x0, 0.004, DK.z1 - DK.z0), new MeshBasicMaterial({ visible: false }));
  deskPlate.name = '책상 윗면(책 놓기)';
  deskPlate.position.set((DK.x0 + DK.x1) / 2, DK.h + 0.002, (DK.z0 + DK.z1) / 2);
  deskPlate.userData.noAO = true;
  deskPlate.userData.skipGI = true;
  ctx.interact.add(deskPlate, {
    id: 'desk-top-book',
    label: () => (held && anchor === 'hand' && !writing && !anim && (mode === 'closed' || mode === 'open') ? '책 내려놓기' : null),
    onUse: ({ point } = {}) => placeOnDesk(point),
  });

  // ── 상태
  let held = null; // { id, b, slot, pages, tl, tr }
  let mode = 'idle'; // idle | taking | closed | opening | open | posing | turning | closing | returning | placing | lifting
  let anchor = 'hand'; // hand: 카메라를 따라다녀요. desk: 책상 위에 놓여 방에 고정돼요.
  let deskYaw = 0; // 놓인 책의 방향(책 윗머리가 이 방위를 봐요. 카메라 yaw와 같은 약속)
  const deskSpine = new Vector3(); // 놓인 책의 책등 자리(바닥 높이는 쓰지 않아요)
  let nearDesk = false; // 놓인 책에 손이 닿는지(화면 버튼을 띄울지)
  let writing = false;
  let tool = 'pen';
  let color = 0;
  let spread = 0; // 펼친 자리: 왼쪽 쪽 = 2*spread, 오른쪽 쪽 = 2*spread+1
  const spreads = new Map(); // 책마다 마지막으로 펼친 자리(다시 펴면 거기서)
  const history = []; // 되돌리기
  let anim = null;
  let phiL = Math.PI, phiR = 0, closed01 = 1;
  // pose는 줄이지 않은 책의 자리예요. 그릴 때 자리와 크기에 scale을 곱해요.
  const pose = { pos: new Vector3(), quat: new Quaternion() };
  let scale = 1;
  const cache = new Map(); // 쪽 번호 → { canvas, g, texture, dirty }

  const lastSpread = () => held.pages / 2 - 1;
  const clonePose = () => ({ pos: pose.pos.clone(), quat: pose.quat.clone() });
  function lerpPose(a, b, e, lift = 0) {
    pose.pos.lerpVectors(a.pos, b.pos, e);
    pose.pos.y += Math.sin(Math.PI * e) * lift;
    pose.quat.slerpQuaternions(a.quat, b.quat, e);
  }
  const euler = new Euler();
  function target(name) {
    const p = H[name];
    const x = p.x - (name === 'closed' ? held.b.w / 2 : 0); // 닫힌 책은 가운데가 그 자리에 오게
    return { pos: new Vector3(x, p.y, p.z), quat: new Quaternion().setFromEuler(euler.set(p.tilt, 0, 0)) };
  }
  function setMap(material, texture) {
    if (material.map === texture) return;
    const had = !!material.map;
    material.map = texture;
    if (!had) material.needsUpdate = true;
  }
  function play(dur, step, done) {
    anim = { t: 0, dur, step, done };
    step(0, 0);
  }

  /** 펼친 자리에 따라 왼쪽·오른쪽 종이 묶음의 두께와 표지, 책등을 맞춰요. */
  function layoutBook() {
    const { w, h, d } = held.b, bt = H.board;
    const stack = Math.max(0.002, d - 2 * bt);
    const f = lastSpread() > 0 ? spread / lastSpread() : 0;
    const tl = Math.max(0.0006, stack * f), tr = Math.max(0.0006, stack - tl);
    leftBlock.scale.set(w, h, tl);
    leftBlock.position.set(-w / 2, 0, -tl / 2);
    leftBoard.scale.set(w + 0.003, h + 0.006, bt);
    leftBoard.position.set(-(w + 0.003) / 2, 0, -tl - bt / 2);
    rightBlock.scale.set(w, h, tr);
    rightBlock.position.set(w / 2, 0, -tr / 2);
    rightBoard.scale.set(w + 0.003, h + 0.006, bt);
    rightBoard.position.set((w + 0.003) / 2, 0, -tr - bt / 2);
    const thick = bt + (stack + bt) * closed01; // 닫히면 책등이 책 두께만큼 돼요
    spine.scale.set(0.003, h + 0.006, thick);
    spine.position.set(-0.0015, 0, -tr - bt + thick / 2);
    held.tl = tl;
    held.tr = tr;
  }

  /** 책장에 꽂힌 자리를 카메라 기준 자리로 바꿔요(책이 꽂힌 그대로의 모습). */
  const mSlot = new Matrix4(), mInv = new Matrix4(), v3 = new Vector3(), q1 = new Quaternion(), one = new Vector3(1, 1, 1), scratch = new Vector3();
  function shelfPose(out) {
    const { slot, b } = held;
    slot.updateWorldMatrix(true, false);
    const c = slot.matrixWorld.elements;
    v3.set(c[12] - b.w / 2, c[13], c[14] + b.d / 2 - held.tl - H.board);
    mSlot.compose(v3, q1.identity(), one);
    mInv.copy(root.matrixWorld).invert();
    mSlot.premultiply(mInv).decompose(out.pos, out.quat, scratch);
  }

  function syncRoot() {
    ctx.camera.updateMatrixWorld();
    if (anchor === 'desk') {
      root.position.set(0, 0, 0);
      root.quaternion.identity();
    } else ctx.camera.matrixWorld.decompose(root.position, root.quaternion, scratch);
    root.updateMatrixWorld(true);
  }

  // ── 책상에 놓기: 카메라 기준 자리 ↔ 방 기준 자리
  const camP = new Vector3(), camQ = new Quaternion();
  function camFrame() {
    ctx.camera.updateMatrixWorld();
    ctx.camera.matrixWorld.decompose(camP, camQ, scratch);
  }
  function handToWorld(p) {
    camFrame();
    return { pos: p.pos.clone().applyQuaternion(camQ).add(camP), quat: camQ.clone().multiply(p.quat) };
  }
  const DESK = ctx.layout.FURNITURE.desk;
  const DESK_MARGIN = 0.025; // 책상 가장자리에서 이만큼 안쪽에만 놓아요
  const deskEuler = new Euler(0, 0, 0, 'YXZ');
  /** 책상 위 놓인 책의 자리와 두 반쪽의 각도. 펼치면 얇은 쪽이 책상 쪽으로 기울어 표지가 책상에 닿아요. */
  function deskPose(state) {
    const { w } = held.b, bt = H.board, { tl, tr } = held;
    let y, phiL0, phiR0;
    if (state === 'closed') {
      y = DESK.h + tr + bt;
      phiL0 = Math.PI;
      phiR0 = 0;
    } else {
      const m = Math.max(tl, tr);
      y = DESK.h + m + bt;
      phiR0 = Math.asin(Math.min(1, (m - tr) / w));
      phiL0 = -Math.asin(Math.min(1, (m - tl) / w));
    }
    return {
      pos: new Vector3(deskSpine.x, y + 0.0008, deskSpine.z),
      quat: new Quaternion().setFromEuler(deskEuler.set(-Math.PI / 2, deskYaw, 0)),
      phiL: phiL0,
      phiR: phiR0,
    };
  }
  /** 책을 놓을 자리(책등)를 정해요. 펼쳐도 책상 밖으로 나가지 않게 밀어 넣어요. */
  function chooseSpot(point, closedNow) {
    camFrame();
    const f = new Vector3(0, 0, -1).applyQuaternion(camQ);
    deskYaw = Math.atan2(-f.x, -f.z);
    const { w, h } = held.b;
    const rx = Math.cos(deskYaw), rz = -Math.sin(deskYaw); // 책의 오른쪽
    const fx = -Math.sin(deskYaw), fz = -Math.cos(deskYaw); // 책 윗머리 쪽
    // 닫힌 책은 가운데가 누른 곳에 오게, 펼친 책은 책등이 누른 곳에 오게
    let sx = point.x - (closedNow ? rx * w / 2 : 0), sz = point.z - (closedNow ? rz * w / 2 : 0);
    // 펼친 책의 네 귀퉁이가 책상 안에 들게 밀어요.
    let minX = Infinity, maxX = -Infinity, minZ = Infinity, maxZ = -Infinity;
    for (const a of [-w, w]) for (const b of [-h / 2, h / 2]) {
      const x = sx + rx * a + fx * b, z = sz + rz * a + fz * b;
      minX = Math.min(minX, x); maxX = Math.max(maxX, x); minZ = Math.min(minZ, z); maxZ = Math.max(maxZ, z);
    }
    const x0 = DESK.x0 + DESK_MARGIN, x1 = DESK.x1 - DESK_MARGIN, z0 = DESK.z0 + DESK_MARGIN, z1 = DESK.z1 - DESK_MARGIN;
    if (minX < x0) sx += x0 - minX; else if (maxX > x1) sx -= maxX - x1;
    if (minZ < z0) sz += z0 - minZ; else if (maxZ > z1) sz -= maxZ - z1;
    deskSpine.set(sx, 0, sz);
  }

  // ── 쪽 그림
  function redraw(p, e) {
    const { canvas, g } = e;
    drawPageBase(g, canvas.width, canvas.height, held.b, p, held.pages);
    for (const s of notes.strokes(held.id, p)) drawStroke(g, canvas.width, canvas.height, s, PEN_COLORS, PEN_WIDTH);
    e.dirty = true;
  }
  function page(p) {
    let e = cache.get(p);
    if (e) {
      cache.delete(p);
      cache.set(p, e);
      return e;
    }
    e = art.pageCanvas(held.b);
    redraw(p, e);
    cache.set(p, e);
    while (cache.size > PAGE_CACHE) {
      const [k, old] = cache.entries().next().value;
      cache.delete(k);
      old.texture.dispose();
    }
    return e;
  }
  function clearCache() {
    for (const e of cache.values()) e.texture.dispose();
    cache.clear();
  }
  function showPages() {
    setMap(leftPage, page(2 * spread).texture);
    setMap(rightPage, page(2 * spread + 1).texture);
  }

  // ── 움직임
  function take(id) {
    const b = books[id];
    if (held || !b || !slots.get(id)) return;
    const pages = 2 * Math.max(2, Math.round((b.pages ?? 200) / 2));
    held = { id, b, slot: slots.get(id), pages, tl: 0, tr: 0 };
    anchor = 'hand';
    spread = Math.min(spreads.get(id) ?? 0, lastSpread());
    phiL = Math.PI;
    phiR = 0;
    closed01 = 1;
    writing = false;
    history.length = 0;
    const look = SERIES[b.series];
    setMap(front, art.front(b));
    setMap(spineMat, art.spine(b));
    cover.color.set(look.cover);
    cover.roughness = front.roughness = spineMat.roughness = look.roughness;
    layoutBook();
    showPages();
    for (const m of held.slot.material) m.visible = false;
    root.visible = true;
    syncRoot();
    mode = 'taking';
    const start = { pos: new Vector3(), quat: new Quaternion() }, end = target('closed');
    play(H.takeSec, (e) => {
      shelfPose(start);
      lerpPose(start, end, e, 0.03);
      scale = 1 + (H.scale - 1) * e;
    }, () => {
      mode = 'closed';
      refresh();
    });
    applyPose();
    refresh();
  }

  function putBack() {
    if (!held) return;
    if (anchor === 'desk') return pickUp(putBack);
    if (mode === 'open') {
      writing = false;
      close(putBack);
      return;
    }
    if (mode !== 'closed') return;
    saveNow();
    mode = 'returning';
    const from = clonePose(), end = { pos: new Vector3(), quat: new Quaternion() };
    play(H.takeSec, (e) => {
      shelfPose(end);
      lerpPose(from, end, e, 0.03);
      scale = H.scale + (1 - H.scale) * e;
    }, () => {
      for (const m of held.slot.material) m.visible = true;
      root.visible = false;
      held = null;
      mode = 'idle';
      clearCache();
      refresh();
    });
    refresh();
  }

  function open() {
    if (mode !== 'closed') return;
    if (anchor === 'desk') {
      mode = 'opening';
      const from = clonePose(), to = deskPose('open');
      play(H.openSec, (e) => {
        lerpPose(from, to, e);
        phiL = Math.PI + (to.phiL - Math.PI) * e;
        phiR = to.phiR * e;
        closed01 = 1 - e;
        layoutBook();
      }, () => {
        mode = 'open';
        refresh();
      });
      refresh();
      return;
    }
    mode = 'opening';
    const from = clonePose(), to = target(writing ? 'write' : 'open');
    play(H.openSec, (e) => {
      lerpPose(from, to, e);
      phiL = Math.PI + (OPEN_ANGLE - Math.PI) * e;
      phiR = -OPEN_ANGLE * e;
      closed01 = 1 - e;
      layoutBook();
    }, () => {
      mode = 'open';
      refresh();
    });
    refresh();
  }

  function close(then) {
    if (mode !== 'open') return;
    writing = false;
    mode = 'closing';
    const from = clonePose(), to = anchor === 'desk' ? deskPose('closed') : target('closed'), l0 = phiL, r0 = phiR;
    play(H.openSec, (e) => {
      lerpPose(from, to, e);
      phiL = l0 + (Math.PI - l0) * e;
      phiR = r0 * (1 - e);
      closed01 = e;
      layoutBook();
    }, () => {
      mode = 'closed';
      refresh();
      if (typeof then === 'function') then();
    });
    refresh();
  }

  /** 든 책을 책상 위 point(누른 곳)에 놓아요. 펼친 채 들고 있었으면 펼친 채로 놓아요. */
  function placeOnDesk(point) {
    if (!held || anchor !== 'hand' || writing || anim || !(mode === 'closed' || mode === 'open') || !point) return false;
    const wasOpen = mode === 'open';
    chooseSpot(point, !wasOpen);
    const from = handToWorld(pose);
    anchor = 'desk';
    pose.pos.copy(from.pos);
    pose.quat.copy(from.quat);
    syncRoot();
    const to = deskPose(wasOpen ? 'open' : 'closed'), l0 = phiL, r0 = phiR, s0 = scale;
    mode = 'placing';
    play(H.placeSec, (e) => {
      lerpPose(from, to, e, 0.05);
      scale = s0 + (1 - s0) * e;
      phiL = l0 + (to.phiL - l0) * e;
      phiR = r0 + (to.phiR - r0) * e;
    }, () => {
      mode = wasOpen ? 'open' : 'closed';
      updateNear(true);
    });
    refresh();
    return true;
  }

  /** 책상 위 책을 다시 손에 들어요(펼쳐 있으면 덮고 들어요). */
  function pickUp(then) {
    if (!held || anchor !== 'desk' || anim) return;
    if (mode === 'open') {
      writing = false;
      close(() => pickUp(then));
      return;
    }
    if (mode !== 'closed') return;
    writing = false;
    mode = 'lifting';
    const from = clonePose();
    play(H.placeSec, (e) => {
      const to = handToWorld(target('closed')); // 들고 있을 자리는 카메라를 따라 움직여요
      lerpPose(from, to, e, 0.05);
      scale = 1 + (H.scale - 1) * e;
    }, () => {
      anchor = 'hand';
      const t = target('closed');
      pose.pos.copy(t.pos);
      pose.quat.copy(t.quat);
      scale = H.scale;
      mode = 'closed';
      syncRoot();
      refresh();
      if (typeof then === 'function') then();
    });
    refresh();
  }

  /** 놓인 책에 손이 닿는지 살펴요. 바뀌면 화면 버튼을 다시 그려요. */
  function updateNear(force = false) {
    let near = false;
    if (held && anchor === 'desk') {
      camFrame();
      // 서 있는 자리에서 책(펼친 책이 차지하는 곳)까지 바닥을 따라 잰 거리
      const { w, h } = held.b;
      const dx = camP.x - deskSpine.x, dz = camP.z - deskSpine.z;
      const along = dx * Math.cos(deskYaw) - dz * Math.sin(deskYaw); // 책의 오른쪽 방향 성분
      const up = -dx * Math.sin(deskYaw) - dz * Math.cos(deskYaw); // 책 윗머리 방향 성분
      const ex = Math.max(0, Math.abs(along) - w), ez = Math.max(0, Math.abs(up) - h / 2);
      near = Math.hypot(ex, ez) <= (ctx.layout.PLAYER?.reach ?? 0.7) + 0.05;
    }
    if (near !== nearDesk || force) {
      nearDesk = near;
      if (!near && writing) writing = false;
      refresh();
    }
  }

  /** 한 장 넘겨요. dir이 1이면 다음 쪽, -1이면 앞 쪽. */
  function turn(dir) {
    if (mode !== 'open') return;
    const to = spread + dir;
    if (to < 0 || to > lastSpread()) return;
    mode = 'turning';
    const frontPage = dir > 0 ? 2 * spread + 1 : 2 * spread - 1; // 넘어가는 장의 홀수 쪽(오른쪽에 있을 때 보이는 면)
    setMap(leafFrontMat, page(frontPage).texture);
    setMap(leafBackMat, page(frontPage + 1).texture);
    // 넘기는 동안 장 밑에서 드러나는 쪽
    if (dir > 0) setMap(rightPage, page(2 * spread + 3).texture);
    else setMap(leftPage, page(2 * spread - 2).texture);
    leafFront.visible = leafBack.visible = true;
    const right = -phiR, left = Math.PI - phiL; // 오른쪽 면과 왼쪽 면의 각도
    const a0 = dir > 0 ? right : left, a1 = dir > 0 ? left : right;
    play(H.turnSec, (e, p) => bendLeaf(a0 + (a1 - a0) * e, Math.sin(Math.PI * p) * 0.55 * dir), () => {
      spread = to;
      spreads.set(held.id, spread);
      leafFront.visible = leafBack.visible = false;
      layoutBook();
      showPages();
      if (anchor === 'desk') {
        // 종이가 한 장 옮겨 가서 두 반쪽의 두께가 바뀌었어요. 표지가 계속 책상에 닿게 맞춰요.
        const p = deskPose('open');
        phiL = p.phiL;
        phiR = p.phiR;
        pose.pos.copy(p.pos);
      }
      mode = 'open';
      refresh();
    });
    refresh();
  }

  /** 넘어가는 장을 휘게 그려요. 책등 쪽은 theta 각도로, 바깥 끝은 bend만큼 앞서 가요. */
  function bendLeaf(theta, bend) {
    const { w, h } = held.b;
    const pos = leafGeo.attributes.position;
    const n = LEAF_SEGMENTS, du = w / n;
    let x = 0, z = 0.0012; // 종이 묶음보다 조금 위
    for (let i = 0; i <= n; i++) {
      pos.setXYZ(i, x, h / 2, z);
      pos.setXYZ(n + 1 + i, x, -h / 2, z);
      const a = theta + bend * (i / n);
      x += Math.cos(a) * du;
      z += Math.sin(a) * du;
    }
    pos.needsUpdate = true;
    leafGeo.computeVertexNormals();
  }

  function setWriting(on) {
    if (!held || mode !== 'open' || writing === on) return;
    writing = on;
    if (on && document.pointerLockElement) document.exitPointerLock?.();
    if (anchor === 'desk') {
      // 책상 위 책은 그대로 두고 그 위에 써요.
      refresh();
      return;
    }
    mode = 'posing';
    const from = clonePose(), to = target(on ? 'write' : 'open');
    play(H.poseSec, (e) => lerpPose(from, to, e), () => {
      mode = 'open';
      refresh();
    });
    refresh();
  }

  // ── 필기
  const raycaster = new Raycaster();
  raycaster.layers.set(HELD_LAYER);
  const ndc = new Vector2();
  /** 화면의 한 점 아래 쪽과 그 쪽 안의 자리(0~1)를 찾아요. */
  function hitPage(clientX, clientY) {
    const rect = ctx.canvas.getBoundingClientRect();
    if (!(rect.width > 0)) return null;
    ndc.set(((clientX - rect.left) / rect.width) * 2 - 1, -((clientY - rect.top) / rect.height) * 2 + 1);
    root.updateMatrixWorld(true);
    raycaster.setFromCamera(ndc, ctx.camera);
    for (const hit of raycaster.intersectObjects([leftBlock, rightBlock], false)) {
      if (hit.face?.materialIndex !== 4 || !hit.uv) continue;
      return { page: 2 * spread + (hit.object === leftBlock ? 0 : 1), x: hit.uv.x, y: 1 - hit.uv.y };
    }
    return null;
  }

  let penSeen = false;
  let current = null; // 쓰는 중인 획 { page, stroke, drawn }
  let erasing = false;
  function startStroke(hit, ev) {
    const stroke = makeStroke(color);
    notes.add(held.id, hit.page, stroke);
    history.push({ type: 'add', page: hit.page, stroke });
    current = { page: hit.page, stroke, drawn: 0 };
    addPoint(hit, ev);
  }
  function addPoint(hit, ev) {
    const k = ev.pointerType === 'pen' && ev.pressure > 0 ? 0.45 + ev.pressure * 1.1 : 1;
    if (!pushPoint(current.stroke, hit.x, hit.y, k)) return;
    const e = page(current.page);
    drawStroke(e.g, e.canvas.width, e.canvas.height, current.stroke, PEN_COLORS, PEN_WIDTH, current.drawn);
    current.drawn = current.stroke.p.length;
    e.dirty = true;
  }
  function eraseAt(hit) {
    const removed = notes.eraseAt(held.id, hit.page, hit.x, hit.y, ERASER_RADIUS, held.b.h / held.b.w);
    if (!removed.length) return;
    history.push({ type: 'erase', page: hit.page, removed });
    redraw(hit.page, page(hit.page));
  }
  function undo() {
    const last = history.pop();
    if (!last || !held) return;
    if (last.type === 'add') notes.remove(held.id, last.page, last.stroke);
    else notes.restore(held.id, last.page, last.removed);
    if (cache.has(last.page)) redraw(last.page, cache.get(last.page));
    scheduleSave();
    refresh();
  }
  function finishStroke() {
    if (current || erasing) scheduleSave();
    current = null;
    erasing = false;
    refresh();
  }

  // 조작(src/player/controls.js)이 누르기를 먼저 여기에 물어봐요. 쪽 위를 누르면 필기가 가져가요.
  ctx.pen = {
    down(e) {
      if (!held || mode !== 'open' || !writing) return false;
      if (anchor === 'desk' && !nearDesk) return false;
      if (e.pointerType === 'mouse' && e.button !== 0) return false;
      if (e.pointerType === 'pen') penSeen = true;
      else if (penSeen && e.pointerType === 'touch') return false;
      const hit = hitPage(e.clientX, e.clientY);
      if (!hit) return false;
      if (tool === 'eraser') {
        erasing = true;
        eraseAt(hit);
      } else startStroke(hit, e);
      return true;
    },
    move(e) {
      if (!held || !writing) return;
      const list = typeof e.getCoalescedEvents === 'function' ? e.getCoalescedEvents() : [];
      for (const ev of list.length ? list : [e]) {
        const hit = hitPage(ev.clientX, ev.clientY);
        if (tool === 'eraser') {
          if (hit && erasing) eraseAt(hit);
          continue;
        }
        if (!hit) current = null; // 쪽 밖으로 나가면 획을 끊어요
        else if (!current || current.page !== hit.page) startStroke(hit, ev);
        else addPoint(hit, ev);
      }
    },
    up() {
      finishStroke();
    },
  };

  // ── 저장(이 기기 안에만)
  let saveTimer = 0, saveId = null, warned = false;
  function scheduleSave() {
    saveId = held?.id ?? saveId;
    clearTimeout(saveTimer);
    saveTimer = setTimeout(saveNow, 600);
  }
  function saveNow() {
    clearTimeout(saveTimer);
    const id = saveId ?? held?.id;
    saveId = null;
    if (!id) return;
    if (!notes.save(id) && !warned && notes.count(id) > 0) {
      warned = true;
      ctx.hud.toast('필기를 이 기기에 저장하지 못했어요. 창을 닫으면 사라질 수 있어요.', 4500);
    }
  }
  if (typeof window !== 'undefined') {
    window.addEventListener('pagehide', saveNow);
    document.addEventListener('visibilitychange', () => { if (document.hidden) saveNow(); });
  }

  // ── 누르기: 손에 든 책의 왼쪽·오른쪽
  function useSide(side) {
    if (!held || writing) return;
    if (mode === 'closed') return open();
    if (mode !== 'open') return;
    if (side === 'left') return spread > 0 ? turn(-1) : close();
    return spread < lastSpread() ? turn(1) : close();
  }
  function sideLabel(side) {
    if (!held || writing) return null;
    if (mode === 'closed') return '책 펴기';
    if (mode !== 'open') return null;
    if (side === 'left') return spread > 0 ? '앞 쪽으로' : '책 덮기';
    return spread < lastSpread() ? '다음 쪽으로' : '책 덮기';
  }
  ctx.interact.add(leftPivot, { id: 'held-book-left', label: () => sideLabel('left'), onUse: () => useSide('left') });
  ctx.interact.add(rightPivot, { id: 'held-book-right', label: () => sideLabel('right'), onUse: () => useSide('right') });
  ctx.interact.add(spine, { id: 'held-book-spine', label: () => sideLabel('right'), onUse: () => useSide('right') });

  // ── 화면 버튼
  function refresh() {
    const hud = ctx.hud;
    if (!hud.setActions) return;
    if (!held || mode === 'taking' || mode === 'returning' || mode === 'placing' || mode === 'lifting') return hud.setActions(null);
    if (anchor === 'desk' && !nearDesk) return hud.setActions(null); // 손이 닿는 곳에서만
    const lift = anchor === 'desk' ? [{ text: '책 들기', label: '책을 다시 손에 들기', onPress: () => pickUp() }] : [];
    if (!writing) {
      if (mode === 'closed' || mode === 'opening') return hud.setActions([{ text: '책 펴기', onPress: open }, ...lift]);
      return hud.setActions([
        { text: '필기', label: '필기하기', onPress: () => setWriting(true) },
        { text: '책 덮기', onPress: () => close() },
        ...lift,
      ]);
    }
    hud.setActions([
      { text: '◀', label: '앞 쪽으로', onPress: () => turn(-1), disabled: spread <= 0 },
      { text: '▶', label: '다음 쪽으로', onPress: () => turn(1), disabled: spread >= lastSpread() },
      {
        text: '펜', label: `펜(${PEN_COLOR_NAMES[color]}). 다시 누르면 색을 바꿔요`, dot: PEN_COLORS[color], active: tool === 'pen',
        onPress: () => {
          if (tool === 'pen') color = (color + 1) % PEN_COLORS.length;
          tool = 'pen';
          refresh();
        },
      },
      { text: '지우개', active: tool === 'eraser', onPress: () => { tool = 'eraser'; refresh(); } },
      { text: '되돌리기', disabled: history.length === 0, onPress: undo },
      { text: '필기 끝', onPress: () => setWriting(false) },
    ]);
  }

  function applyPose() {
    if (anchor === 'desk') {
      // 놓는 중에는 줄인 책이 눈앞에서 책상 자리로 가며 제 크기가 돼요(보이는 자리는 같은 선 위예요).
      camFrame();
      model.position.copy(pose.pos).sub(camP).multiplyScalar(scale).add(camP);
    } else model.position.copy(pose.pos).multiplyScalar(scale);
    model.quaternion.copy(pose.quat);
    model.scale.setScalar(scale);
    leftPivot.rotation.y = phiL;
    rightPivot.rotation.y = phiR;
    // 책상 위에서는 책 밑에 옅은 그늘을 깔아요(놓인 책이 떠 보이지 않게).
    const settled = anchor === 'desk' && mode !== 'placing' && mode !== 'lifting';
    contact.visible = settled;
    if (settled) {
      const { w, h } = held.b;
      const open01 = 1 - closed01;
      contact.position.set((w / 2) * (1 - open01), 0, -(pose.pos.y - DESK.h) + 0.0004);
      contact.scale.set(w * (1 + open01) + 0.05, h + 0.05, 1);
    }
  }

  // 플레이어가 움직인 뒤에 불려야 책이 카메라에 늦게 따라오지 않아요.
  ctx.onUpdate((dt) => {
    if (!held) return;
    syncRoot();
    if (anim) {
      anim.t += dt;
      const p = Math.min(1, anim.t / anim.dur);
      const a = anim;
      a.step(ease(p), p);
      if (p >= 1 && anim === a) {
        anim = null;
        a.done?.();
      }
    }
    if (!held) return;
    applyPose();
    if (anchor === 'desk') updateNear();
    for (const e of cache.values()) {
      if (e.dirty) {
        e.texture.needsUpdate = true;
        e.dirty = false;
      }
    }
  });

  return {
    root,
    /** 방에 그대로 두는 것(책상 윗면 누르기 판). 책장 쪽에서 장면에 더해요. */
    extras: [deskPlate],
    shelfLabel(id) {
      if (held && anchor === 'desk') return null; // 책상에 놓인 책이 있는 동안은 다른 책을 꺼내지 않아요
      if (!held) return `${books[id] ? SERIES[books[id].series].name + ' ' + books[id].subject : '책'} 꺼내기`;
      if (held.id === id && !writing && (mode === 'closed' || mode === 'open')) return '책 꽂기';
      return null;
    },
    shelfUse(id) {
      if (held && anchor === 'desk') return;
      if (!held) take(id);
      else if (held.id === id && !writing) putBack();
    },
    /** 시험과 진단용 */
    api: {
      state: () => ({
        held: held?.id ?? null, mode, writing, spread, tool, color, onDesk: anchor === 'desk', nearDesk, spot: anchor === 'desk' ? [+deskSpine.x.toFixed(3), +deskSpine.z.toFixed(3)] : null,
        strokes: held ? notes.count(held.id) : 0,
        saved: (() => { try { return Object.keys(localStorage).filter((k) => k.startsWith('room-notes-v1:')).length; } catch { return -1; } })(),
      }),
      take, open, close, turn, putBack, undo, pickUp,
      /** 책상 위 한 점(x, z)에 놓아요(시험용. 실제로는 책상을 눌러요) */
      place: (x, z) => placeOnDesk(new Vector3(x, DESK.h, z)),
      write: setWriting,
      tool: (t) => { tool = t; refresh(); },
      /** 쪽 위 한 점(u, v: 0~1, 왼쪽 위가 0)의 화면 자리 */
      screenOf(side, u, v) {
        root.updateMatrixWorld(true);
        const block = side === 'left' ? leftBlock : rightBlock;
        const p = new Vector3(u - 0.5, 0.5 - v, 0.5).applyMatrix4(block.matrixWorld).project(ctx.camera);
        const rect = ctx.canvas.getBoundingClientRect();
        return { x: rect.left + ((p.x + 1) / 2) * rect.width, y: rect.top + ((1 - p.y) / 2) * rect.height };
      },
    },
  };
}
