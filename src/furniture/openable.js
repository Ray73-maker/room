// 눌러서 여닫는 문짝과 뚜껑(2026-12-16, 사용자 사진: 주방 수납장·전자레인지·냉장고·세탁기·밥솥·신발장·쓰레기통).
// 경첩 자리에 묶음(pivot)을 두고, 그 안에 문짝을 만들어 넣어요. 누르면 상태 값(key)이 바뀌고 부드럽게 돌아요.
// 문짝의 부품은 재질별로 합쳐서(bake) 그리는 횟수를 줄여요.
import { Group } from 'three';
import { bake } from '../world/util.js';

const ease = (t) => t * t * (3 - 2 * t);

/**
 * @param ctx
 * @param parent 묶음을 넣을 곳
 * @param o
 *   id, name, key(열림 상태 값), at [x, y, z](경첩 자리), axis 'x'|'y'|'z', angle(다 열린 각, rad, 부호 포함)
 *   labels [열 때 글, 닫을 때 글], seconds, reach
 *   build(group): 경첩 자리를 원점으로 문짝을 만들어 넣어요.
 *   block(angle): 다 열렸을 때 걸어서 지나가지 못하게 막을 선분 { x0, z0, x1, z1 }을 돌려줘요(없으면 막지 않아요).
 *   canUse(): false면 눌러도 움직이지 않아요(세탁 중인 세탁기 문 등). onMove(t): 열린 정도(0~1)가 바뀔 때.
 *   redraw: 다 움직였을 때 다시 계산할 것. 기본은 'shadows'(그림자만)예요. 작은 문짝은 방의 되비치는 빛을 거의 바꾸지
 *           않는데, 'all'로 하면 열 때마다 반사광을 처음부터 다시 계산해서 아이패드에서 버벅여요.
 */
export function openable(ctx, parent, o) {
  const pivot = new Group();
  pivot.name = o.name;
  pivot.position.set(o.at[0], o.at[1], o.at[2]);
  parent.add(pivot);
  if (o.build) {
    const tmp = new Group();
    o.build(tmp);
    pivot.add(bake(tmp));
  }
  const axis = o.axis ?? 'y', seconds = o.seconds ?? 0.6;
  // 방(3층)의 것이라, 같은 자리의 아래층 빈 집에서는 막지 않아요(src/player/collision.js의 above).
  const band = (ctx.layout.BUILDING?.second ?? -2.66) / 2;
  let t = ctx.state.get(o.key) ? 1 : 0;
  let frame = 0;
  const place = (atRest) => {
    const k = ease(t);
    pivot.rotation[axis] = o.angle * k;
    o.onMove?.(k);
    if (!o.block) return;
    const seg = atRest && t > 0 ? o.block(o.angle * k) : null;
    ctx.collision.setDynamic(o.id, seg ? { type: 'segment', thickness: 0.02, above: band, ...seg } : null);
  };
  place(true);
  ctx.interact.add(pivot, {
    id: o.id,
    reach: o.reach,
    label: () => {
      if (o.canUse && !o.canUse()) return o.lockedLabel ?? null;
      return ctx.state.get(o.key) ? o.labels[1] : o.labels[0];
    },
    onUse: () => {
      if (o.canUse && !o.canUse()) return;
      ctx.state.set(o.key, !ctx.state.get(o.key));
    },
  });
  return {
    pivot,
    /** 열린 정도(0~1, 부드럽게 한 값) */
    get amount() {
      return ease(t);
    },
    update(dt) {
      const target = ctx.state.get(o.key) ? 1 : 0;
      if (t === target) return false;
      t = t < target ? Math.min(target, t + dt / seconds) : Math.max(target, t - dt / seconds);
      const done = t === target;
      place(done);
      if (done) ctx.invalidate(o.redraw ?? 'shadows');
      else if (frame++ % 3 === 0) ctx.invalidate('shadows');
      return true;
    },
  };
}
