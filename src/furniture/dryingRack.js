// 빨래 건조대(2026-12-16, 사용자 사진 「집어서 이동할래!」).
// 처음에는 접힌 채 벽에 기대어 있어요. 손이 닿는 거리에서 누르면 접어서 들고, 든 채로 화면 아래 「펼쳐 놓기」나
// 「접어 놓기」를 누르면 내 앞 바닥에 놓아요. 놓을 자리가 막혀 있으면 버튼이 흐려져요.
// 놓은 자리와 모양은 그 기기에만 기억해요(저장소나 다른 곳으로 보내지 않아요). 치수는 src/layout.js의 HOUSEHOLD.dryingRack이에요.
import { BoxGeometry, Group, Mesh, MeshBasicMaterial } from 'three';
import { bake, box } from '../world/util.js';

const STORE_KEY = 'room.dryingRack.v1';
const MODES = ['lean', 'folded', 'open'];

export function create(ctx) {
  const L = ctx.layout, R = L.HOUSEHOLD?.dryingRack;
  if (!R) return {};
  const mat = (n) => ctx.materials.get(n);
  const frame = mat('lampFrame'), chrome = mat('chrome'), dark = mat('plasticDark');
  const W = R.w, H = R.h, hw = W / 2;
  const g = new Group();
  g.name = '빨래 건조대';

  // ── 접힌 모양: 원점은 바닥 가운데, 폭이 x, 얇은 쪽이 z. 두 다리 틀과 가로 살, 앞에 겹친 날개
  const folded = (() => {
    const t = new Group();
    const tube = (x0, x1, y0, y1, z0, z1) => box(t, x0, x1, y0, y1, z0, z1, frame, { r: 0.006 });
    for (const x of [-hw, hw - 0.016]) tube(x, x + 0.016, 0, H, -0.008, 0.008);
    for (let y = 0.35; y < H; y += 0.075) box(t, -hw + 0.016, hw - 0.016, y, y + 0.006, -0.003, 0.003, chrome);
    tube(-hw, hw, H - 0.016, H, -0.008, 0.008);
    for (const x of [-hw + 0.04, hw - 0.056]) box(t, x, x + 0.016, 0, 0.03, -0.02, 0.02, dark, { r: 0.006 });
    tube(-hw + 0.03, hw - 0.03, 0.62, 0.635, -0.02, -0.006);
    tube(-hw + 0.03, -hw + 0.045, 0.3, 0.635, -0.02, -0.006);
    tube(hw - 0.045, hw - 0.03, 0.3, 0.635, -0.02, -0.006);
    const b = bake(t);
    b.name = '빨래 건조대 (접힘)';
    return b;
  })();

  // ── 펼친 모양: 옆에서 보면 X로 엇갈린 다리 틀 둘, 그 위의 널대(가로 살), 양 끝에 비스듬히 올라간 날개
  // 원점은 바닥 가운데, 폭이 x, 긴 쪽이 z.
  const O = R.open, hl = O.len / 2;
  const open = (() => {
    const t = new Group();
    const legLen = Math.hypot(O.len, O.top), ang = Math.atan2(O.len, O.top);
    for (const s of [-1, 1]) {
      const inset = s > 0 ? 0.02 : 0; // 한 틀은 다른 틀 안쪽으로 지나가요
      for (const x of [-hw + 0.008 + inset, hw - 0.008 - inset]) {
        const leg = box(t, -0.008, 0.008, -legLen / 2, legLen / 2, -0.008, 0.008, frame, { r: 0.006 });
        leg.position.set(x, O.top / 2, 0);
        leg.rotation.x = s * ang;
      }
      // 발 쪽 가로대와 미끄럼 막이
      box(t, -hw + inset, hw - inset, 0.004, 0.02, s * hl - 0.008, s * hl + 0.008, frame, { r: 0.006 });
      for (const x of [-hw + 0.008 + inset, hw - 0.008 - inset]) box(t, x - 0.012, x + 0.012, 0, 0.022, s * hl - 0.02, s * hl + 0.02, dark, { r: 0.006 });
    }
    // 널대: 양옆 긴 대와 가로 살
    const z0 = -hl - 0.03, z1 = hl + 0.03;
    for (const x of [-hw, hw - 0.016]) box(t, x, x + 0.016, O.top - 0.008, O.top + 0.008, z0, z1, frame, { r: 0.006 });
    for (let z = z0 + 0.03; z < z1 - 0.01; z += 0.075) box(t, -hw + 0.016, hw - 0.016, O.top - 0.003, O.top + 0.003, z - 0.003, z + 0.003, chrome);
    // 날개: 널대 양 끝에서 바깥으로 비스듬히 올라가요
    const wa = (O.wingDeg * Math.PI) / 180;
    for (const s of [-1, 1]) {
      const wing = new Group();
      wing.position.set(0, O.top, s * (hl + 0.03));
      wing.rotation.x = -s * wa;
      const a = 0, b = s * O.wing;
      for (const x of [-hw + 0.02, hw - 0.036]) box(wing, x, x + 0.016, -0.008, 0.008, Math.min(a, b), Math.max(a, b), frame, { r: 0.006 });
      box(wing, -hw + 0.02, hw - 0.02, -0.008, 0.008, b - 0.008, b + 0.008, frame, { r: 0.006 });
      for (let d = 0.07; d < O.wing - 0.02; d += 0.075) box(wing, -hw + 0.036, hw - 0.036, -0.003, 0.003, s * d - 0.003, s * d + 0.003, chrome);
      t.add(wing);
    }
    const b = bake(t);
    b.name = '빨래 건조대 (펼침)';
    return b;
  })();
  g.add(folded, open);
  // 가는 살은 손가락으로 누르기 어려워서, 보이지 않는 넓은 판을 덧대요(누를 때만 써요).
  const unseen = new MeshBasicMaterial({ visible: false });
  const plate = (parent, w, h, d, y) => {
    const m = new Mesh(new BoxGeometry(w, h, d), unseen);
    m.position.y = y;
    m.userData.hitPlate = true;
    parent.add(m);
  };
  plate(folded, W, H, 0.04, H / 2);
  plate(open, W, 0.16, O.len + 2 * O.wing, O.top + 0.04);

  // ── 상태: { mode: 'lean' | 'folded' | 'open' | 'held', x, z, y(바닥 높이), yaw }
  const start = { mode: 'lean', y: 0, yaw: 0, ...R.start };
  const valid = (s) => s && MODES.includes(s.mode) && [s.x, s.z, s.y, s.yaw].every(Number.isFinite);
  const load = () => {
    if (ctx.params?.capture) return null;
    try {
      const s = JSON.parse(localStorage.getItem(STORE_KEY) ?? 'null');
      if (!valid(s)) return null;
      // 예전 처음 자리(침대 방 남쪽 벽에 기대어 세움)는 이제 베란다 문 앞이에요(2026-12-16). 그 자리 그대로면 새 처음 자리(베란다)로 옮겨요.
      if (s.mode === 'lean' && Math.abs(s.x + 1.42) < 0.05 && Math.abs(s.z - 4.635) < 0.05 && Math.abs(s.y) < 0.05) return null;
      return s;
    } catch { return null; }
  };
  const save = () => {
    if (ctx.params?.capture) return;
    try { localStorage.setItem(STORE_KEY, JSON.stringify({ mode: state.mode, x: state.x, z: state.z, y: state.y, yaw: state.yaw })); } catch { /* 저장할 수 없으면 그냥 넘어가요 */ }
  };
  const state = load() ?? { ...start };
  const lean = Math.atan2(R.leanDepth, H);

  /** 놓인 모양의 긴 쪽 방향(단위 벡터)과 반 길이, 두께 */
  const footprint = (mode, yaw) => {
    if (mode === 'open') return { ux: Math.sin(yaw), uz: Math.cos(yaw), half: hl + O.wing * 0.8, thick: W };
    return { ux: Math.cos(yaw), uz: -Math.sin(yaw), half: hw, thick: mode === 'lean' ? R.leanDepth : 0.08 };
  };

  function settle() {
    const held = state.mode === 'held';
    folded.visible = state.mode !== 'open';
    open.visible = state.mode === 'open';
    folded.userData.noRaycast = held;
    // 든 동안에는 그림자를 드리우지 않아요(그림자는 멈춘 것만 그려 두기 때문에, 들고 다니면 따라오지 못해요).
    folded.traverse((m) => { if (m.isMesh && !m.userData.hitPlate) m.castShadow = !held; });
    if (held) {
      ctx.collision.setDynamic('dryingRack', null);
      return;
    }
    const obj = state.mode === 'open' ? open : folded;
    obj.position.set(state.x, state.y, state.z);
    obj.rotation.set(state.mode === 'lean' ? lean : 0, state.yaw, 0, 'YXZ');
    const f = footprint(state.mode, state.yaw);
    // 기대어 세운 것은 아래가 벽에서 떨어져 있어요: 막는 자리는 가운데쯤으로 잡아요.
    const off = state.mode === 'lean' ? R.leanDepth / 2 : 0;
    const cx = state.x + Math.sin(state.yaw) * off, cz = state.z + Math.cos(state.yaw) * off;
    ctx.collision.setDynamic('dryingRack', {
      type: 'segment', thickness: f.thick, above: state.y - 0.5, below: state.y + 1.2,
      x0: cx - f.ux * f.half, z0: cz - f.uz * f.half, x1: cx + f.ux * f.half, z1: cz + f.uz * f.half,
    });
  }

  /** 내 앞에 놓을 자리. 막혀 있으면 null이에요. */
  function spot(mode) {
    const p = ctx.player.getPose(), feet = ctx.player.bodyState.feet;
    const ahead = mode === 'open' ? R.place.open : R.place.folded;
    const x = p.x - Math.sin(p.yaw) * ahead, z = p.z - Math.cos(p.yaw) * ahead;
    const yaw = mode === 'open' ? p.yaw + Math.PI / 2 : p.yaw;
    const f = footprint(mode, yaw), r = f.thick / 2 + 0.04, level = feet + 0.3;
    const n = Math.max(1, Math.ceil(f.half / 0.25));
    for (let i = -n; i <= n; i++) {
      const px = x + (f.ux * f.half * i) / n, pz = z + (f.uz * f.half * i) / n;
      if (!ctx.collision.isFree(px, pz, r, level)) return null;
      const ground = ctx.collision.groundAt(px, pz, level);
      if (!(Math.abs(ground - feet) < 0.06)) return null; // 계단이나 턱에는 못 놓아요
    }
    return { mode, x, z, y: feet, yaw };
  }

  function pickUp() {
    if (state.mode === 'held' || ctx.player.resting) return;
    state.mode = 'held';
    settle();
    refreshActions(true);
    ctx.invalidate('shadows');
  }
  function place(mode) {
    if (state.mode !== 'held') return false;
    const s = spot(mode);
    if (!s) return false;
    Object.assign(state, s);
    settle();
    save();
    refreshActions(true);
    ctx.invalidate('shadows');
    return true;
  }

  let can = { open: false, folded: false }, checkIn = 0;
  function refreshActions(now) {
    if (state.mode !== 'held') { ctx.hud.setActions?.(null, 'dryingRack'); return; }
    if (now) can = { open: !!spot('open'), folded: !!spot('folded') };
    ctx.hud.setActions?.([
      { text: '펼쳐 놓기', label: '건조대를 펼쳐 놓기', onPress: () => place('open'), disabled: !can.open },
      { text: '접어 놓기', label: '건조대를 접어 세워 놓기', onPress: () => place('folded'), disabled: !can.folded },
    ], 'dryingRack');
  }

  const use = { label: () => (state.mode === 'held' ? null : '건조대 들기'), onUse: pickUp };
  ctx.interact.add(folded, { id: 'dryingRack', ...use });
  ctx.interact.add(open, { id: 'dryingRack.open', ...use });
  settle();

  // 시험과 화면 찍기에서 써요.
  ctx.dryingRack = {
    state: () => ({ ...state }),
    pickUp,
    place,
    canPlace: (mode) => !!spot(mode),
    /** 처음 자리로 되돌려요(시험용). */
    reset() { Object.assign(state, start); settle(); save(); refreshActions(false); ctx.invalidate('shadows'); },
  };

  const C = R.carry;
  return {
    object3d: g,
    update(dt) {
      if (state.mode !== 'held') return;
      // 든 건조대: 접힌 채 오른쪽 앞에 세워 들어요(폭이 앞뒤로 가게, 조금 기울여서).
      const p = ctx.player.getPose(), feet = ctx.player.bodyState.feet;
      const fx = -Math.sin(p.yaw), fz = -Math.cos(p.yaw), rx = Math.cos(p.yaw), rz = -Math.sin(p.yaw);
      folded.position.set(p.x + fx * C.ahead + rx * C.side, feet + C.lift, p.z + fz * C.ahead + rz * C.side);
      folded.rotation.set(0, p.yaw + Math.PI / 2, C.tilt, 'YXZ');
      checkIn -= dt;
      if (checkIn <= 0) {
        checkIn = 0.25;
        refreshActions(true);
      }
    },
  };
}
