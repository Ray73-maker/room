// 눌러서 쓰는 물건(문, 스위치 등)을 찾아 주는 곳이에요.
// 화면의 한 점에서 눈길(광선)을 쏘아서, 등록된 물건이 '맨 처음' 닿고 손이 닿는 거리 안이면 써요.
// 벽이나 다른 물건이 앞을 가리면 쓰지 못해요.
//
// 손이 닿는 거리는 서 있는 자리에서 닿은 곳까지 바닥을 따라 잰 거리예요(높이는 빼요. 문 아래쪽을 눌러도
// 팔은 편한 높이로 뻗으니까요). 실제처럼 가까이 가야 쓸 수 있어요(사용자가 정함, src/layout.js의 PLAYER.reach).
// 멀리서 누르면 쓰이지 않고, 가까이 가라고 짧게 알려 줘요.
//
//   const remove = ctx.interact.add(object3d, { id, label, onUse, reach });
//     label  이름표. 문자열이거나 문자열을 돌려주는 함수예요(상태에 따라 '문 열기' / '문 닫기').
//            함수는 ({ point, distance })를 받아요(누른 자리에 따라 이름표가 달라질 때 써요).
//     onUse  썼을 때 불려요. ({ id, object, point, distance })를 받아요.
//     reach  손이 닿는 거리(미터). 기본은 PLAYER.reach. 옷장 안쪽처럼 깊숙한 곳만 더 길게 줘요.
//
// 광선이 보지 않는 것:
//   - 보이지 않는 물체(object.visible === false)와 그 아래 전부
//   - userData.noRaycast = true 인 물체와 그 아래 전부 (창유리처럼 손이 그냥 지나가야 하는 것)
//   - 선, 점, 스프라이트 (도우미 표시)
// 누르기 쉽게 투명한 판을 덧대고 싶으면 보이는 물체에 material.visible = false 인 재질을 쓰면 돼요.

import { Raycaster, Vector2 } from 'three';

const LOOK_FAR = 6; // 이 거리(미터) 안의 물건까지는 '멀어서 안 닿는다'고 알아봐요
const HINT_EVERY_MS = 2500; // 가까이 가라는 말을 너무 자주 띄우지 않아요
const TOO_FAR = '조금 더 가까이 가야 손이 닿아요';

export function createInteract(ctx) {
  const DEFAULT_REACH = ctx.layout?.PLAYER?.reach ?? 0.9;
  /** 등록된 물체 → { id, label, onUse, reach } */
  const entries = new Map();
  const raycaster = new Raycaster();
  const ndc = new Vector2();
  const hits = [];
  let lastHint = -Infinity;

  /** 보이는 물체만 따라 내려가며 광선과 만나는 곳을 hits에 모아요. */
  function collect(object) {
    if (!object.visible || object.userData.noRaycast) return;
    if (object.isMesh && object.layers.test(raycaster.layers)) {
      if (object.raycast(raycaster, hits) === false) return;
    }
    const children = object.children;
    for (let i = 0; i < children.length; i++) collect(children[i]);
  }

  /** 닿은 물체에서 위로 올라가며 등록된 것을 찾아요(안쪽에 따로 등록된 것이 먼저예요). */
  function entryOf(object) {
    for (let o = object; o; o = o.parent) {
      const entry = entries.get(o);
      if (entry) return { entry, target: o };
    }
    return null;
  }

  /**
   * 화면 좌표(-1..1)로 쏜 광선이 맨 처음 닿은 것이 쓸 수 있는 물건이면 돌려줘요.
   * reachable이 거짓이면 물건은 맞지만 멀어서 손이 닿지 않는 거예요.
   */
  function castNdc(x, y) {
    if (entries.size === 0) return null;
    const { camera, scene } = ctx;
    camera.updateMatrixWorld();
    ndc.set(x, y);
    raycaster.setFromCamera(ndc, camera);
    raycaster.near = 0;
    raycaster.far = LOOK_FAR;
    hits.length = 0;
    collect(scene);
    if (hits.length === 0) return null;

    let first = hits[0];
    for (let i = 1; i < hits.length; i++) if (hits[i].distance < first.distance) first = hits[i];
    const found = entryOf(first.object);
    hits.length = 0;
    if (!found) return null;
    // 서 있는 자리(카메라 바로 아래)에서 닿은 곳까지 바닥을 따라 잰 거리
    const e = camera.matrixWorld.elements;
    const distance = Math.hypot(first.point.x - e[12], first.point.z - e[14]);
    return { ...found, point: first.point, distance, reachable: distance <= found.entry.reach };
  }

  function toNdc(clientX, clientY) {
    const rect = ctx.canvas.getBoundingClientRect();
    if (!(rect.width > 0 && rect.height > 0)) return null;
    return {
      x: ((clientX - rect.left) / rect.width) * 2 - 1,
      y: -((clientY - rect.top) / rect.height) * 2 + 1,
      // 화면 1픽셀이 좌표로 얼마인지
      px: 2 / rect.width,
      py: 2 / rect.height,
    };
  }

  /**
   * 화면의 한 점 아래에 있는 쓸 수 있는 물건을 찾아요.
   * slop(픽셀)을 주면 정확히 못 맞혔을 때 그만큼 둘레도 살펴요. 손가락은 마우스보다 덜 정확해서예요.
   */
  function pickAt(clientX, clientY, slop = 0) {
    const p = toNdc(clientX, clientY);
    if (!p) return null;
    const exact = castNdc(p.x, p.y);
    if (exact?.reachable || !(slop > 0)) return exact;
    // 둘레에서는 손이 닿는 것을 먼저 찾고, 없으면 멀리 있는 것이라도 돌려줘요(가까이 가라고 알려 주려고).
    let far = exact;
    for (const ring of [0.5, 1]) {
      for (let k = 0; k < 8; k++) {
        const a = (k / 8) * Math.PI * 2 + ring;
        const near = castNdc(p.x + Math.cos(a) * slop * ring * p.px, p.y + Math.sin(a) * slop * ring * p.py);
        if (near?.reachable) return near;
        far ??= near;
      }
    }
    return far;
  }

  const pickCenter = () => castNdc(0, 0);

  function labelOf(found) {
    if (!found || !found.reachable) return null;
    const { label } = found.entry;
    const text = typeof label === 'function' ? label({ point: found.point, distance: found.distance }) : label;
    return text == null || text === '' ? null : String(text);
  }

  function use(found) {
    if (!found) return false;
    const { entry, target, point, distance } = found;
    if (!found.reachable) {
      // 물건은 맞는데 멀어요. 쓰지 않고, 가까이 가라고 가끔 알려 줘요.
      const now = performance.now();
      if (now - lastHint > HINT_EVERY_MS) {
        lastHint = now;
        ctx.hud?.toast?.(TOO_FAR, 1600);
      }
      return false;
    }
    entry.onUse?.({ id: entry.id, object: target, point, distance });
    return true;
  }

  return {
    /** 쓸 수 있는 물건을 등록해요. 돌려받은 함수를 부르면 등록이 지워져요. */
    add(object3d, { id, label = null, onUse, reach = DEFAULT_REACH } = {}) {
      if (!object3d?.isObject3D) throw new TypeError('interact.add: 첫 번째 값은 three의 물체(Object3D)여야 해요.');
      const entry = { id, label, onUse, reach: reach > 0 ? reach : DEFAULT_REACH };
      entries.set(object3d, entry);
      return () => {
        if (entries.get(object3d) === entry) entries.delete(object3d);
      };
    },

    /** 화면의 (clientX, clientY) 아래 물건을 써요. 썼으면 true. slop은 둘레를 살피는 넓이(픽셀)예요. */
    useAt(clientX, clientY, slop = 0) {
      return use(pickAt(clientX, clientY, slop));
    },

    /** 화면 한가운데(조준점) 아래 물건을 써요. */
    useCenter() {
      return use(pickCenter());
    },

    /** 그 점 아래에 쓸 수 있는 물건이 있으면 이름표를, 없으면 null을 돌려줘요. */
    hoverAt(clientX, clientY) {
      return labelOf(pickAt(clientX, clientY));
    },

    hoverCenter() {
      return labelOf(pickCenter());
    },

    update(dt) {},
  };
}
