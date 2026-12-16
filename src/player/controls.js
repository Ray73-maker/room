// 걷고 둘러보는 조작이에요.
//   키보드·마우스: 화면을 누르면 마우스가 잡혀요. W A S D로 걷고, Shift로 달리고, C로 수그리고, 스페이스로 뛰어올라요. E나 누르기로 물건을 써요.
//   터치: 왼쪽 아래에 늘 보이는 이동 막대를 끌면 걷고, 그 밖의 화면을 끌면 둘러보고, 톡 누르면 물건을 써요.
//         달리기는 오른쪽 아래의 달리기 버튼으로 켜고 꺼요. 걷는 중인지 달리는 중인지는 이동 막대 아래 글에 나와요.
//         걷기와 둘러보기가 헷갈리지 않도록, 걷기는 이동 막대에서만 시작돼요.
//   앉기·눕기: 의자를 누르면 앉고(둘러보면 의자가 함께 돌아요), 침대를 누르면 누워요. 누워서는 A·D(←·→)나
//         화면 아래 버튼으로 돌아눕고, W·스페이스·「일어나기」로 일어나요. 앉아서 이동하면 의자째 굴러가고,
//         스페이스·「일어나기」로 일어나요. 몸(src/character/self.js)이 자세를 따라가요. 움직임은 6단계에서 다듬어요.
import { Euler, Matrix4, Quaternion, Vector3 } from 'three';
import { isTouchDevice } from '../ui/hud.js';
import { zoomFov } from '../ui/telescope.js';

const CROUCH_EYE = 0.95;
const JUMP_HEIGHT = 0.4;
const GRAVITY = 9.8;
const PITCH_LIMIT = (85 * Math.PI) / 180;
const STICK_RADIUS = 64;
const STICK_REACH = 1.7; // 막대 가운데에서 이 배수 안쪽을 눌러야 걷기가 시작돼요
const STICK_DEAD = 0.14; // 가운데 근처의 작은 떨림은 무시해요
const LOOK_TOUCH = 0.003; // 손가락으로 끈 1픽셀당 도는 각도(라디안). 사용자가 너무 잘 돈다고 해서 0.0045에서 낮췄어요(2026-12-13).
const LOOK_MOUSE = 0.0022;
const TAP_MOVE = 12; // 톡 누르기로 보는 손가락 흔들림(px)
const TAP_MS = 450; // 톡 누르기로 보는 시간(ms). 마우스와 같아요.

const POSE_KEY = 'room-pose';
const EASE_SEC = 0.75; // 앉고 눕고 일어나는 데 걸리는 시간(초)
const LIE_YAW = 1.25; // 누워서 고개를 좌우로 돌리는 한계(라디안)
const LIE_PITCH_UP = 0.7, LIE_PITCH_DOWN = 1.25; // 누워서 머리 쪽·발 쪽으로 보는 한계
const MIN_HFOV = 64; // 세로 화면에서도 이만큼(도)은 옆으로 보이게 해요

/** 이 기기에 적어 둔 마지막 자리. 없거나 읽을 수 없으면 null이에요. */
function loadPose() {
  try {
    const p = JSON.parse(localStorage.getItem(POSE_KEY) || 'null');
    if (p && [p.x, p.z, p.yaw, p.pitch].every(Number.isFinite)) return { x: p.x, z: p.z, yaw: p.yaw, pitch: p.pitch, feet: Number.isFinite(p.feet) ? p.feet : 0 };
  } catch { /* 저장소를 쓸 수 없는 브라우저 */ }
  return null;
}

/** 화면 비율에 맞춘 세로 시야각. 가로 화면에서는 base 그대로예요. */
export function fovForAspect(base, aspect) {
  const rad = Math.PI / 180;
  const h = 2 * Math.atan(Math.tan((base * rad) / 2) * aspect) / rad;
  if (!(aspect > 0) || h >= MIN_HFOV) return base;
  return (2 * Math.atan(Math.tan((MIN_HFOV * rad) / 2) / aspect)) / rad;
}

export function createPlayer(ctx) {
  const P = ctx.layout.PLAYER;
  const canvas = ctx.canvas;
  const start = P.start;
  const pose = { x: start.x, z: start.z, yaw: (start.yawDeg * Math.PI) / 180, pitch: (start.pitchDeg * Math.PI) / 180 };
  // 다시 열면 이 기기에서 마지막으로 서 있던 자리에서 시작해요(사용자가 고름, 2026-12-13). 주소에 cam이 있으면 그쪽이 먼저예요.
  const saved = ctx.params.cam || ctx.params.capture ? null : loadPose();
  // 저장된 자리가 지금은 설 수 없는 곳(물, 걸을 수 있는 범위 밖)이면 처음 자리에서 시작해요.
  // 그 사이에 길·잔교·걸을 수 있는 범위가 바뀌면 옛 자리에 갇힐 수 있어요(2026-12-16, 사용자가 숲에 갇힘).
  const standable = (x, z) => !ctx.collision?.canStand || ctx.collision.canStand(x, z);
  let saveTimer = 0;
  let savedText = '';
  const vel = { x: 0, z: 0 };
  let eye = P.eyeHeight;
  let crouching = false;
  let runOn = false; // 달리기 버튼으로 켠 상태
  let fovNow = ctx.camera.fov;
  let lookFactor = 1; // 망원경으로 확대하면 1보다 작아져요
  const baseFov = ctx.camera.fov; // 가로 화면에서의 세로 시야각(도)
  // 발 높이(바닥 0)와 위아래 빠르기. 침대처럼 낮은 가구 위에 올라서 있으면 발이 그 윗면에 있어요.
  let feet = 0;
  let feetV = 0;
  let ground = 0;
  const onGround = () => feet <= ground + 1e-4 && feetV <= 0;
  // 서서 걸을 때 그냥 넘는 턱 높이와, 공중에서 무릎을 끌어올려 올라서는 높이
  const STEP_UP = 0.06, CLIMB = 0.3;
  const SNAP_DOWN = 0.25; // 이보다 낮게 꺼진 곳은 걸어 내려가고(계단·비탈), 더 높으면 떨어져요(침대 가장자리)
  const MAX_DROP = 0.6; // 이보다 깊은 곳(계단실 난간 너머, 높은 문턱 밖)으로는 걸어 나가지 않아요
  // 발밑 높이. 디딜 곳이 없는 자리(처음 열 때 바깥이 아직 준비되지 않았을 때 등)면 fallback을 써요.
  const groundOr = (x, z, below, fallback) => {
    const g = ctx.collision.groundAt(x, z, below);
    return Number.isFinite(g) ? g : fallback;
  };
  const passBelow = () => feet + (onGround() ? STEP_UP : CLIMB);
  // 마지막 자리는 발 높이까지 되살려요(1·2층 빈 집이나 바깥 땅에서 나갔다 와도 그 층에서 시작해요. 2026-12-16 점검 문제 1).
  // 이때는 바깥(빈 집·계단실·땅)이 아직 준비되지 않았으므로, 그 층에서 막힌 자리인지는 바깥이 준비된 뒤 한 번 더 봐요(checkSaved).
  // 건물 밖의 자리(계단실, 강가, 배를 대고 내린 뭍)는 바깥이 준비되기 전에는 디딜 곳을 알 수 없으니, 그때까지 판단을 미뤄요.
  let checkSaved = false;
  let checkWait = 0;
  const outsideLater = !!ctx.collision && !ctx.collision.outsideReady;
  if (saved && ctx.collision?.isFree(saved.x, saved.z, P.radius, saved.feet + STEP_UP) && (outsideLater || standable(saved.x, saved.z))) {
    pose.x = saved.x; pose.z = saved.z; pose.yaw = saved.yaw; pose.pitch = saved.pitch;
    feet = ground = saved.feet;
    checkSaved = true;
  }

  const keys = new Set();
  let locked = false;
  let lockFailed = false;
  let mouseDrag = null; // 마우스가 잡히지 않을 때 끌어서 둘러보기
  let stick = null; // { id, ox, oy, dx, dy }
  const looks = new Map(); // 터치로 둘러보는 손가락들
  const pens = new Set(); // 필기가 가져간 누르기(손에 든 책의 쪽 위, ctx.pen)
  let hoverTimer = 0;
  let crouchBtn = null;
  let runBtn = null;
  let sitBtn = null;
  let stickEl = null;
  let moveLabel = null;
  // 배에서 힘껏 저을 때 남은 힘을 보여 주는 막대(2026-12-15). 터치 화면은 이동 막대 아래 글 옆에, 컴퓨터는 아래 가운데에 떠요.
  let staminaEl = null, staminaFill = null, staminaText = null, staminaKey = '';
  function showStamina(sp) {
    if (!staminaEl) { staminaKey = ''; return; }
    const shown = !!sp && (sp.on || sp.value < 0.995);
    const key = shown ? `${sp.on ? 1 : 0}${sp.tired ? 1 : 0}${Math.round(sp.value * 200)}` : '';
    if (key === staminaKey) return;
    staminaKey = key;
    staminaEl.classList.toggle('is-shown', shown);
    if (!shown) return;
    staminaEl.classList.toggle('is-on', !!sp.on);
    staminaEl.classList.toggle('is-tired', !!sp.tired);
    staminaText.textContent = sp.tired ? '숨 고르는 중' : '힘';
    staminaFill.style.transform = `scaleX(${sp.value.toFixed(3)})`;
  }
  // 터치 기기면 화면 글을 숨겨도(hud=0) 왼쪽 아래를 끌어 걸을 수 있어요. 막대와 버튼은 글을 보일 때만 그려요.
  const touchDevice = typeof document !== 'undefined' && isTouchDevice() && !ctx.params.capture;
  const touchUi = touchDevice && ctx.params.hud !== false;
  const home = { x: 0, y: 0 }; // 이동 막대의 가운데(화면 좌표)

  // ── 앉기와 눕기
  // rest: null(서 있음) | { kind: 'sit', x, z, eyeY, onYaw, standAt, before }
  //                     | { kind: 'lie', x, z, eyeY, head, side, body, headYaw, headPitch, standAt, standYaw, before }
  let rest = null;
  let ease = null; // 자세를 바꾸는 동안: 바꾸기 시작할 때의 카메라 { pos, quat, t }
  const tmpE = new Euler(0, 0, 0, 'YXZ'), tmpQ = new Quaternion(), tmpQ2 = new Quaternion(), tmpM = new Matrix4();
  const vUp = new Vector3(0, 1, 0), vF = new Vector3(), vR = new Vector3(), vB = new Vector3();

  /** 누운 몸의 방향. side: 0 바로 누움(얼굴이 위), -1 왼쪽으로 돌아누움, 1 오른쪽으로 돌아누움 */
  function lyingBody(head, side, out) {
    // 바로 누우면 얼굴은 위, 머리끝은 머리맡 쪽이에요. 돌아누우면 얼굴이 그쪽 손 방향을 봐요.
    vR.crossVectors(vUp, head); // 바로 누웠을 때의 오른손 쪽
    if (side === 0) vF.copy(vUp);
    else vF.copy(vR).multiplyScalar(side);
    vR.crossVectors(vF, head);
    vB.copy(vF).negate();
    return out.setFromRotationMatrix(tmpM.makeBasis(vR, head, vB));
  }

  function apply(dt = 0) {
    const pos = ctx.camera.position, quat = ctx.camera.quaternion;
    if (!rest) {
      // 천장은 건물 안에만 있어요(현관문 밖 계단과 땅에서는 막지 않아요).
      const top = ctx.collision.inside?.(pose.x, pose.z) === false ? Infinity : ctx.layout.CEILING_H - 0.12;
      pos.set(pose.x, Math.min(feet + eye, top), pose.z);
      quat.setFromEuler(tmpE.set(pose.pitch, pose.yaw, 0, 'YXZ'));
    } else if (rest.kind === 'sit') {
      pos.set(rest.x, rest.eyeY, rest.z);
      quat.setFromEuler(tmpE.set(pose.pitch, pose.yaw, rest.camRoll || 0, 'YXZ')); // camRoll: 배가 흔들리는 만큼
    } else {
      // 돌아누우면 머리가 베개에서 조금 높아져요.
      const turned = 1 - Math.abs(rest.body.dot(lyingBody(rest.head, 0, tmpQ2)));
      pos.set(rest.x, rest.eyeY + Math.min(1, turned * 3) * 0.07, rest.z);
      quat.copy(rest.body).multiply(tmpQ.setFromEuler(tmpE.set(rest.headPitch, rest.headYaw, 0, 'YXZ')));
    }
    if (ease) {
      ease.t = Math.min(1, ease.t + dt / EASE_SEC);
      const k = ease.t * ease.t * (3 - 2 * ease.t);
      pos.lerpVectors(ease.pos, pos, k);
      tmpQ.copy(quat);
      quat.copy(ease.quat).slerp(tmpQ, k);
      if (ease.t >= 1) ease = null;
    }
  }
  apply();

  /** 지금 카메라 자리에서 다음 자세로 부드럽게 옮겨 가요. */
  function startEase() {
    ease = { pos: ctx.camera.position.clone(), quat: ctx.camera.quaternion.clone(), t: 0 };
  }

  function refreshRest() {
    const list = !rest ? null : rest.kind === 'sit'
      ? [{ text: rest.standText || '일어나기', onPress: standUp, disabled: rest.canStand === false }]
      : [
        { text: '◀ 돌아눕기', label: '왼쪽으로 돌아눕기', onPress: () => roll(-1), disabled: rest.side < 0 },
        { text: '돌아눕기 ▶', label: '오른쪽으로 돌아눕기', onPress: () => roll(1), disabled: rest.side > 0 },
        { text: '일어나기', onPress: standUp },
      ];
    ctx.hud.setActions?.(list, 'rest');
    refreshMoveLabel();
  }

  /** 이동 막대 아래 글: 걷기·달리기·수그려 걷기, 앉음·누움, 배에서는 노 젓기·힘껏 젓기 */
  function refreshMoveLabel() {
    if (!moveLabel) return;
    const text = !rest ? (crouching ? '수그려 걷기' : runOn ? '달리기' : '걷기')
      : rest.kind !== 'sit' ? '누움' : rest.sprinting ? '힘껏 젓기' : rest.moveText || '앉음';
    moveLabel.textContent = text;
    moveLabel.classList.toggle('is-running', rest ? !!rest.sprinting : runOn && !crouching);
  }

  function beginRest(next) {
    if (!active()) return;
    startEase();
    keys.clear();
    stick = null;
    vel.x = vel.z = 0;
    crouching = false;
    runOn = false;
    rest = { ...next, before: { x: pose.x, z: pose.z } };
    refreshButtons();
    refreshRest();
  }

  // 앉은 채 이동하면 의자째 굴러가요(사용자 요청, 2026-12-14). 벽과 가구에 막혀요.
  function rollChair(dt, f, r) {
    const sin = Math.sin(pose.yaw), cos = Math.cos(pose.yaw);
    const tx = (-sin * f + cos * r) * rest.roll, tz = (-cos * f - sin * r) * rest.roll;
    const k = 1 - Math.exp(-dt * (f || r ? 4 : 6)); // 바퀴라 천천히 출발하고 천천히 멈춰요
    vel.x += (tx - vel.x) * k;
    vel.z += (tz - vel.z) * k;
    if (Math.hypot(vel.x, vel.z) < 1e-3) return;
    const radius = Math.max(P.radius, rest.radius || 0);
    const steps = Math.max(1, Math.ceil((Math.hypot(vel.x, vel.z) * dt) / 0.05));
    let x = rest.x, z = rest.z;
    for (let i = 0; i < steps; i++) {
      const p = ctx.collision.resolve(x + (vel.x * dt) / steps, z + (vel.z * dt) / steps, radius);
      // 의자는 건물 밖(계단참)으로 굴러 나가지 않아요.
      if (ctx.collision.inside && !ctx.collision.inside(p.x, p.z)) break;
      x = p.x; z = p.z;
    }
    rest.x = pose.x = x;
    rest.z = pose.z = z;
    rest.onMove?.(x, z);
  }

  function standUp() {
    if (!rest) return;
    const r = rest;
    if (r.canStand === false) return; // 배에서 내릴 곳(잔교·뭍)이 가까이 없어요
    const spots = r.standAt ? r.standAt(pose.yaw) : [];
    const spot = spots.find((c) => ctx.collision.isFree(c.x, c.z, P.radius)) || (r.drive ? null : r.before);
    if (!spot) return; // 배가 그새 물가에서 멀어졌어요
    r.onStand?.();
    startEase();
    pose.x = spot.x;
    pose.z = spot.z;
    if (r.kind === 'lie') {
      pose.yaw = Number.isFinite(r.standYaw) ? r.standYaw : pose.yaw;
      pose.pitch = -0.08;
    }
    // 내릴 자리가 높이(y)를 알려 주면 그 높이에 서요(배에서 잔교·뭍으로 내릴 때).
    feet = ground = Number.isFinite(spot.y) ? spot.y : groundOr(pose.x, pose.z, feet + STEP_UP, 0);
    feetV = 0;
    vel.x = vel.z = 0;
    eye = P.eyeHeight;
    rest = null;
    keys.clear();
    stick = null;
    refreshRest();
    drawStick();
  }

  /** 누운 채 좌우로 돌아눕기(dir: -1 왼쪽, 1 오른쪽) */
  function roll(dir) {
    if (rest?.kind !== 'lie') return;
    const side = Math.max(-1, Math.min(1, rest.side + dir));
    if (side === rest.side) return;
    rest.side = side;
    rest.headYaw *= 0.3;
    rest.headPitch = side === 0 ? -0.3 : 0;
    refreshRest();
  }

  const api = {
    enabled: true,
    get crouching() { return crouching; },
    get running() { return isRunning(); },
    /** 생활 수치(src/ui/status.js)가 읽는 지금 하는 일 */
    get activity() {
      const v = Math.hypot(vel.x, vel.z);
      return {
        rest: rest ? rest.kind : null,
        sprint: !!rest?.sprinting,
        moving: !rest && v > 0.2,
        running: !rest && isRunning() && v > P.walkSpeed * 1.1,
      };
    },
    get airborne() { return !onGround(); },
    /** 발 높이(바닥이면 0, 침대 위면 침대 윗면) */
    get feet() { return feet; },
    update,
    get stickHome() { return touchUi ? { ...home } : null; },
    getPose: () => ({ ...pose }),
    /** 앉거나 누운 채로도 보는 방향만 바꿔요(시험·화면 찍기용). */
    look(yaw, pitch) {
      if (Number.isFinite(yaw)) pose.yaw = yaw;
      if (Number.isFinite(pitch)) pose.pitch = Math.max(-PITCH_LIMIT, Math.min(PITCH_LIMIT, pitch));
    },
    /** 거울에 비치는 몸(src/character/self.js)이 따라갈 자세 */
    get bodyState() {
      return {
        rest: rest ? rest.kind : null,
        x: pose.x, z: pose.z, feet, yaw: Number.isFinite(rest?.bodyYaw) ? rest.bodyYaw : pose.yaw, pitch: pose.pitch,
        crouch: Math.max(0, Math.min(1, (P.eyeHeight - eye) / (P.eyeHeight - CROUCH_EYE))),
        lieBody: rest?.kind === 'lie' ? rest.body : null,
        headYaw: rest?.kind === 'lie' ? rest.headYaw : 0,
        // 배처럼 몸이 앉은 방향에 묶여 있으면, 시선과 몸 방향의 차이만큼 고개와 윗몸이 돌아요.
        seatFixed: rest?.kind === 'sit' && !!rest.seatFixed,
        // 바닥에 책상다리로 앉았는지(의자에 앉은 자세와 다리 모양이 달라요)
        floorSit: rest?.kind === 'sit' && !!rest.floor,
        headPitch: rest?.kind === 'lie' ? rest.headPitch : 0,
      };
    },
    /** 앉거나 누워 있으면 'sit' 또는 'lie', 서 있으면 null */
    get resting() { return rest ? rest.kind : null; },
    /** 누운 방향: 0 바로 누움, -1 왼쪽, 1 오른쪽 */
    get lyingSide() { return rest?.kind === 'lie' ? rest.side : null; },
    /** 의자에 앉아요. { x, z, eyeY, onYaw(yaw, dt), standAt(yaw) → [{x, z}] } */
    sit(seat) { beginRest({ kind: 'sit', ...seat }); },
    /**
     * 서 있는 자리 바닥에 책상다리로 앉아요(2026-12-16, 사용자 요청 「어디서든 바닥에 앉기」). 앉아 있으면 일어나요.
     * 몸은 앉은 방향 그대로 두고, 둘러보면 고개가 먼저 돌고 더 돌면 윗몸이 비틀려요(배에 앉았을 때와 같아요).
     * 이동 막대를 밀거나 점프(스페이스)를 누르면 일어나요.
     */
    sitFloor() {
      if (rest) { if (rest.floor) standUp(); return; }
      if (!active() || !onGround()) return;
      const at = { x: pose.x, z: pose.z, y: feet };
      beginRest({
        kind: 'sit', floor: true, seatFixed: true, bodyYaw: pose.yaw, moveText: '바닥에 앉음',
        x: at.x, z: at.z, eyeY: feet + (P.floorSitEye ?? 0.81), standAt: () => [at],
      });
    },
    /** 침대에 누워요. { x, z, eyeY, head: 머리맡 쪽 방향(Vector3), standAt() → [{x, z}], standYaw } */
    lie(bed) {
      beginRest({ kind: 'lie', ...bed, side: 0, headYaw: 0, headPitch: -0.3, body: lyingBody(bed.head, 0, new Quaternion()) });
    },
    standUp,
    roll,
    /** 마우스로 끈 것처럼 둘러봐요(픽셀). 시험에서 써요. */
    lookBy(dx, dy) { if (active()) look(dx, dy, LOOK_MOUSE); },
    setPose(next) {
      if (rest) { const r = rest; rest = null; ease = null; r.onStand?.(); refreshRest(); }
      Object.assign(pose, next);
      vel.x = vel.z = 0;
      feet = ground = groundOr(pose.x, pose.z, Number.isFinite(next.feet) ? next.feet + STEP_UP : 0, 0);
      feetV = 0;
      apply();
    },
    jump,
    /**
     * 앉은 채 의자를 (x, z)로 천천히 옮겨요(노트북을 쓸 때 책상 쪽으로 당겨 앉고, 다 쓰면 물러나요). 벽·가구는 보지 않으니
     * 부르는 쪽이 갈 수 있는 자리를 정해요. 옮기기 전 자리를 돌려줘요(의자에 앉아 있지 않으면 null).
     */
    seatTo(x, z) {
      if (rest?.kind !== 'sit' || rest.drive) return null;
      const from = { x: rest.x, z: rest.z };
      rest.glide = { x, z };
      return from;
    },
    setCrouch(on) { if (rest) return; crouching = !!on; if (crouching) runOn = false; refreshButtons(); },
    setRun(on) { if (rest && !rest.drive) return; runOn = !!on; if (runOn) crouching = false; refreshButtons(); }, // 배에서는 힘껏 젓기
  };

  const active = () => api.enabled && !ctx.params.capture;
  // 손가락이나 마우스가 화면 밖으로 나가도 계속 따라오게 붙잡아요. 붙잡지 못해도 그냥 진행해요.
  const grab = (id) => { try { canvas.setPointerCapture(id); } catch { /* 괜찮아요 */ } };

  function look(dx, dy, scale) {
    scale *= lookFactor;
    if (rest?.kind === 'lie') {
      rest.headYaw = Math.max(-LIE_YAW, Math.min(LIE_YAW, rest.headYaw - dx * scale));
      rest.headPitch = Math.max(-LIE_PITCH_DOWN, Math.min(LIE_PITCH_UP, rest.headPitch - dy * scale));
      return;
    }
    pose.yaw -= dx * scale;
    pose.pitch = Math.max(-PITCH_LIMIT, Math.min(PITCH_LIMIT, pose.pitch - dy * scale));
  }

  function jump() {
    if (rest) { standUp(); return; }
    if (!active() || !onGround()) return;
    if (crouching) { crouching = false; refreshButtons(); return; }
    feetV = Math.sqrt(2 * GRAVITY * JUMP_HEIGHT);
  }

  function isRunning() {
    if (crouching) return false;
    if (ctx.life && !ctx.life.canRun()) return false; // 체력이 바닥나 숨이 찬 동안(생활 수치)
    if (keys.has('ShiftLeft') || keys.has('ShiftRight')) return true;
    return runOn;
  }

  function wish() {
    let f = 0, r = 0;
    if (keys.has('KeyW') || keys.has('ArrowUp')) f += 1;
    if (keys.has('KeyS') || keys.has('ArrowDown')) f -= 1;
    if (keys.has('KeyD') || keys.has('ArrowRight')) r += 1;
    if (keys.has('KeyA') || keys.has('ArrowLeft')) r -= 1;
    if (stick) {
      const sx = stick.dx / STICK_RADIUS, sy = stick.dy / STICK_RADIUS;
      if (Math.hypot(sx, sy) > STICK_DEAD) {
        r += sx;
        f -= sy;
      }
    }
    const len = Math.hypot(f, r);
    if (len > 1) { f /= len; r /= len; }
    return { f, r };
  }

  // 앉은 채 의자를 정한 자리로 천천히 옮겨요(seatTo). 노트북을 쓰는 동안처럼 조작이 꺼져 있어도 움직여요.
  function glideSeat(dt) {
    const gl = rest.glide, dx = gl.x - rest.x, dz = gl.z - rest.z, d = Math.hypot(dx, dz);
    const step = Math.min(d, dt * 0.6);
    if (d < 1e-3) { delete rest.glide; return; }
    rest.x = pose.x = rest.x + (dx / d) * step;
    rest.z = pose.z = rest.z + (dz / d) * step;
    rest.onMove?.(rest.x, rest.z);
  }

  // 시야각을 정해요. 앉거나 눕거나 배에 타 있어도 돌아야 해서(배 위에서 망원경을 쓸 수 있게) update의 맨 앞에서 불러요.
  // 화면 찍기에서는 찍는 자리가 시야각을 정하므로 건드리지 않아요.
  function updateFov(dt) {
    // 아이패드를 세로로 들면 가로 시야가 좁아져 답답해서, 가로 시야가 MIN_HFOV보다 좁아지지 않게 세로 시야를 넓혀요.
    const fit = fovForAspect(baseFov, ctx.camera.aspect);
    // 망원경(src/ui/telescope.js)을 켜면 배율만큼 시야를 좁혀 확대해요.
    const zoom = ctx.telescope?.zoom ?? 1;
    // 달리는 동안에는 시야가 살짝 넓어져서 빠르게 움직이는 느낌이 나요.
    const running = !rest && isRunning() && Math.hypot(vel.x, vel.z) > P.walkSpeed * 1.1;
    const fovWanted = zoom > 1 ? zoomFov(fit, zoom) : fit + (running ? 5 : 0);
    if (Math.abs(fovWanted - fovNow) > 0.02) {
      fovNow += (fovWanted - fovNow) * (1 - Math.exp(-dt * 7));
      ctx.camera.fov = fovNow;
      ctx.camera.updateProjectionMatrix();
    }
    // 확대한 만큼 둘러보는 빠르기를 늦춰서, 손가락을 같은 만큼 끌면 화면 속 물체가 같은 만큼 움직여요.
    lookFactor = Math.min(1, Math.tan((fovNow * Math.PI) / 360) / Math.tan((fit * Math.PI) / 360));
  }

  function update(dt) {
    if (!ctx.params.capture) updateFov(dt);
    if (!rest?.drive && staminaKey) showStamina(null);
    if (rest?.glide) glideSeat(dt);
    if (!active()) { apply(); return; }
    if (rest) { updateRest(dt); return; }
    const { f, r } = wish();
    const speed = (crouching ? P.crouchSpeed : isRunning() ? P.runSpeed : P.walkSpeed) * (ctx.life?.speed() ?? 1);
    const sin = Math.sin(pose.yaw), cos = Math.cos(pose.yaw);
    // 앞은 (-sin, -cos), 오른쪽은 (cos, -sin)이에요. (yaw 0이 북쪽)
    const tx = (-sin * f + cos * r) * speed;
    const tz = (-cos * f - sin * r) * speed;
    const k = 1 - Math.exp(-dt * (f || r ? 9 : 12));
    vel.x += (tx - vel.x) * k;
    vel.z += (tz - vel.z) * k;

    // 큰 걸음은 잘게 나눠서 벽을 뚫고 지나가지 않게 해요.
    const dist = Math.hypot(vel.x, vel.z) * dt;
    const steps = Math.max(1, Math.ceil(dist / 0.08));
    // 한 걸음(8 cm 이하)마다 발밑을 다시 재요. 계단은 한 걸음에 5 cm쯤만 오르내려서, 화면이 느리게 그려져도
    // 계단을 놓치고 아래층 계단참으로 떨어지지 않아요.
    const walking = onGround();
    for (let i = 0; i < steps; i++) {
      const nx = pose.x + (vel.x * dt) / steps;
      const nz = pose.z + (vel.z * dt) / steps;
      const below = walking ? feet + STEP_UP : feet + CLIMB;
      // 디딜 곳이 없거나(물, 너무 먼 곳) 낭떠러지(MAX_DROP보다 깊음)면 그쪽으로 가지 않아요. 한 축으로라도 갈 수 있으면 미끄러져요.
      // 발밑에 디딜 곳이 없는 자리에 놓였으면(갇힘) 디딜 곳이 있는 쪽이나 집에 가까워지는 쪽으로는 걸어 나가게 해요.
      const stranded = !Number.isFinite(ctx.collision.groundAt(pose.x, pose.z, Infinity));
      const fine = (p) => {
        const g = ctx.collision.groundAt(p.x, p.z, below);
        if (g >= ground - MAX_DROP) return true;
        return stranded && (Number.isFinite(g) || Math.hypot(p.x, p.z) < Math.hypot(pose.x, pose.z));
      };
      let fixed = ctx.collision.resolve(nx, nz, P.radius, below);
      if (!fine(fixed)) {
        const a = ctx.collision.resolve(nx, pose.z, P.radius, below);
        const b = ctx.collision.resolve(pose.x, nz, P.radius, below);
        fixed = fine(a) ? a : fine(b) ? b : null;
      }
      if (!fixed) break;
      pose.x = fixed.x;
      pose.z = fixed.z;
      if (walking) {
        const g = ctx.collision.groundAt(pose.x, pose.z, below);
        ground = g;
        // 계단과 비탈은 발이 붙어 따라가요(오를 때는 STEP_UP, 내릴 때는 SNAP_DOWN까지). 더 깊으면 떨어져요.
        if (g >= feet - SNAP_DOWN) feet = g;
      }
    }

    // 발밑: 침대 위로 넘어가면 그 윗면에 올라서고, 가장자리 밖으로 나가면 바닥으로 떨어져요.
    ground = groundOr(pose.x, pose.z, passBelow(), ground);
    if (feet < ground) { feet = ground; feetV = 0; }
    if (feet > ground || feetV > 0) {
      feetV -= GRAVITY * dt;
      feet += feetV * dt;
      if (feet <= ground) { feet = ground; feetV = 0; }
    }
    const targetEye = crouching ? CROUCH_EYE : P.eyeHeight;
    eye += (targetEye - eye) * (1 - Math.exp(-dt * 9));
    apply(dt);

    updateHover(dt);

    // 바깥이 끝내 준비되지 않으면(만들다 실패) 4초 뒤에 그대로 판단해요: 건물 밖에 저장된 자리는 처음 자리로 돌아가요.
    if (checkSaved && !ctx.collision.outsideReady) checkWait += dt;
    if (checkSaved && (ctx.collision.outsideReady || checkWait > 4)) {
      checkSaved = false;
      // 되살린 자리가 그 층에서 막힌 곳이거나 디딜 곳이 없으면(그 사이에 집이 바뀜) 처음 자리로 돌아가요.
      const below = feet + STEP_UP;
      if (!ctx.collision.isFree(pose.x, pose.z, P.radius, below) || !Number.isFinite(ctx.collision.groundAt(pose.x, pose.z, below))) {
        pose.x = start.x; pose.z = start.z;
        pose.yaw = (start.yawDeg * Math.PI) / 180; pose.pitch = (start.pitchDeg * Math.PI) / 180;
        feet = ground = 0; feetV = 0; vel.x = vel.z = 0;
      }
    }

    saveTimer -= dt;
    if (saveTimer <= 0 && !ctx.params.capture) {
      saveTimer = 2;
      // 배 위처럼 설 수 없는 자리는 적어 두지 않아요(다시 열면 그 자리 물 위에 서서 갇혀요).
      if (!standable(pose.x, pose.z)) return;
      const text = JSON.stringify({ x: +pose.x.toFixed(3), z: +pose.z.toFixed(3), yaw: +pose.yaw.toFixed(3), pitch: +pose.pitch.toFixed(3), feet: +ground.toFixed(2) });
      if (text !== savedText) {
        savedText = text;
        try { localStorage.setItem(POSE_KEY, text); } catch { /* 저장할 수 없으면 그냥 넘어가요 */ }
      }
    }
  }

  /** 앉거나 누워 있는 동안: 걷지 않고 둘러봐요. 앉아서 이동하면 의자째 굴러가요. */
  function updateRest(dt) {
    const { f, r } = wish();
    if (rest.kind === 'sit' && rest.drive) {
      // 배: 앞뒤로 노를 젓고 좌우로 돌아요. 배가 돌면 보는 쪽도 함께 돌아요.
      const d = rest.drive(dt, f, r, pose.yaw, isRunning());
      rest.x = pose.x = d.x;
      rest.z = pose.z = d.z;
      rest.eyeY = d.eyeY;
      rest.camRoll = d.roll || 0;
      rest.bodyYaw = d.bodyYaw;
      rest.seatFixed = !!d.seatFixed;
      pose.yaw += d.dYaw || 0;
      if (d.canStand !== rest.canStand) { rest.canStand = d.canStand; refreshRest(); }
      // 힘껏 젓기: 글과 힘 막대를 바꾸고, 힘을 다 쓰면 「달리기」 버튼을 저절로 꺼요.
      const sp = d.sprint ?? null;
      if (!!sp?.on !== !!rest.sprinting) { rest.sprinting = !!sp?.on; refreshMoveLabel(); }
      if (sp?.tired && runOn) { runOn = false; refreshButtons(); }
      showStamina(sp);
    } else if (rest.kind === 'sit') {
      // 바닥에 앉아 있을 때 이동 막대나 이동 키를 밀면 일어나요.
      if (rest.floor && Math.hypot(f, r) > 0.6) { standUp(); apply(dt); return; }
      rest.onYaw?.(pose.yaw, dt);
      if (rest.roll) rollChair(dt, f, r);
    } else {
      // 이동 막대를 앞으로 밀면 일어나요(돌아눕기는 화면 아래 버튼으로 해요).
      if (stick && f > 0.6) { standUp(); apply(dt); return; }
      lyingBody(rest.head, rest.side, tmpQ2);
      rest.body.slerp(tmpQ2, 1 - Math.exp(-dt * 5));
    }
    apply(dt);
    updateHover(dt);
  }

  // 화면 가운데에 손이 닿는 물건이 있으면 이름표('불 켜기' 같은)를 띄워요. 터치 화면에서도 띄워서,
  // 손이 닿는 거리 안에 들어왔는지 알 수 있게 해요(사용자 요청, 2026-12-13).
  function updateHover(dt) {
    hoverTimer -= dt;
    if ((locked || touchUi) && hoverTimer <= 0) {
      hoverTimer = locked ? 0.12 : 0.2;
      const label = ctx.interact.hoverCenter();
      ctx.hud.setPrompt(label);
      // 터치 화면에서는 이름표가 뜰 때만 가운데 점을 보여서, 어디를 누르면 되는지 알게 해요.
      if (!locked) ctx.hud.setCrosshair(!!label);
    }
  }

  if (ctx.params.capture || typeof document === 'undefined') return api;

  // ── 힘 막대(배에서 힘껏 저을 때만 보여요)
  {
    const style = document.createElement('style');
    style.textContent = `
      .room-stamina { position: fixed; left: 50%; bottom: calc(78px + env(safe-area-inset-bottom, 0px)); transform: translateX(-50%); z-index: 6; display: none; align-items: center; gap: 7px; padding: 4px 10px; border-radius: 10px; background: rgba(20,22,26,0.42); color: #f4f3ef; font: 600 12px/1.2 -apple-system, 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif; pointer-events: none; white-space: nowrap; }
      .room-stamina.is-shown { display: inline-flex; }
      .room-stamina-bar { width: 92px; height: 6px; border-radius: 3px; background: rgba(255,255,255,0.22); overflow: hidden; }
      .room-stamina-bar i { display: block; width: 100%; height: 100%; border-radius: 3px; background: rgba(244,243,239,0.92); transform-origin: left center; }
      .room-stamina.is-on .room-stamina-bar i { background: rgba(255,205,96,0.95); }
      .room-stamina.is-tired .room-stamina-bar i { background: rgba(232,124,104,0.92); }
    `;
    document.head.appendChild(style);
    staminaEl = document.createElement('div');
    staminaEl.className = 'room-stamina';
    staminaEl.setAttribute('aria-hidden', 'true');
    staminaText = document.createElement('span');
    staminaText.textContent = '힘';
    const bar = document.createElement('span');
    bar.className = 'room-stamina-bar';
    staminaFill = document.createElement('i');
    bar.appendChild(staminaFill);
    staminaEl.append(staminaText, bar);
    (document.getElementById('ui') ?? document.body).appendChild(staminaEl);
  }

  // ── 이동 막대 (터치 화면에서만, 왼쪽 아래에 늘 보여요)
  function drawStick() {
    if (!touchUi) { ctx.hud.setStick(null); return; }
    ctx.hud.setStick({ x: home.x, y: home.y, dx: stick ? stick.dx : 0, dy: stick ? stick.dy : 0, radius: STICK_RADIUS });
    stickEl?.classList.toggle('is-moving', !!stick);
    stickEl?.classList.toggle('is-running', isRunning());
  }
  function moveStick(clientX, clientY) {
    let dx = clientX - home.x, dy = clientY - home.y;
    const len = Math.hypot(dx, dy);
    if (len > STICK_RADIUS) { dx *= STICK_RADIUS / len; dy *= STICK_RADIUS / len; }
    stick.dx = dx;
    stick.dy = dy;
    drawStick();
  }
  function placeStick() {
    // 화면 가장자리의 안전 영역(둥근 모서리, 홈 막대)을 피해서 놓아요.
    const probe = document.createElement('div');
    probe.style.cssText = 'position:fixed;left:0;bottom:0;width:0;height:0;visibility:hidden;padding-left:env(safe-area-inset-left,0px);padding-bottom:env(safe-area-inset-bottom,0px)';
    document.body.appendChild(probe);
    const cs = getComputedStyle(probe);
    const left = parseFloat(cs.paddingLeft) || 0, bottom = parseFloat(cs.paddingBottom) || 0;
    probe.remove();
    home.x = left + 44 + STICK_RADIUS;
    home.y = window.innerHeight - bottom - 58 - STICK_RADIUS;
    if (moveLabel) {
      moveLabel.style.left = `${home.x}px`;
      moveLabel.style.top = `${home.y + STICK_RADIUS + 10}px`;
      // 터치 화면: 힘 막대는 이동 막대 아래 글(「노 젓기」, 「힘껏 젓기」) 바로 오른쪽에 둬요.
      if (staminaEl) {
        staminaEl.style.left = `${home.x + 42}px`;
        staminaEl.style.top = `${home.y + STICK_RADIUS + 9}px`;
        staminaEl.style.bottom = 'auto';
        staminaEl.style.transform = 'none';
      }
    }
    drawStick();
  }
  if (touchUi) {
    const style = document.createElement('style');
    style.textContent = `
      .room-hud-stick.is-on { opacity: 0.6; }
      .room-hud-stick.is-on.is-moving { opacity: 1; }
      .room-hud-stick.is-running .room-hud-stick-knob { background: rgba(255, 205, 96, 0.95); }
      .room-move-label.is-running { background: rgba(255, 205, 96, 0.92); color: #17181b; }
      .room-move-label { position: fixed; transform: translateX(-50%); padding: 3px 9px; border-radius: 10px; background: rgba(20,22,26,0.42); color: #f4f3ef; font: 600 12px/1.2 -apple-system, 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif; pointer-events: none; white-space: nowrap; }
    `;
    document.head.appendChild(style);
    moveLabel = document.createElement('div');
    moveLabel.className = 'room-move-label';
    moveLabel.textContent = '걷기';
    (document.getElementById('ui') ?? document.body).appendChild(moveLabel);
    stickEl = document.querySelector('.room-hud-stick');
    placeStick();
    window.addEventListener('resize', placeStick);
    window.addEventListener('orientationchange', () => setTimeout(placeStick, 250));
  } else if (touchDevice) {
    // 글을 숨긴 터치 화면: 막대는 그리지 않지만 걷는 자리는 같아요.
    placeStick();
    window.addEventListener('resize', placeStick);
  }

  // ── 수그리기와 뛰어오르기 버튼 (터치 화면에서만 보여요)
  // 버튼과 이동 막대 아래 글을 지금 상태에 맞춰요.
  function refreshButtons() {
    if (crouchBtn) crouchBtn.classList.toggle('is-on', crouching);
    if (sitBtn) sitBtn.classList.toggle('is-on', !!rest?.floor);
    if (runBtn) runBtn.classList.toggle('is-on', runOn);
    refreshMoveLabel();
    if (touchUi) drawStick();
  }
  if (touchUi) {
    const style = document.createElement('style');
    style.textContent = `
      .room-actions { position: absolute; right: calc(18px + env(safe-area-inset-right, 0px)); bottom: calc(22px + env(safe-area-inset-bottom, 0px)); display: flex; flex-direction: column; gap: 12px; pointer-events: none; }
      .room-actions button { pointer-events: auto; touch-action: none; width: 68px; height: 68px; border-radius: 50%; white-space: nowrap; padding: 0; border: 1px solid rgba(255,255,255,0.35); background: rgba(20,22,26,0.42); color: #f4f3ef; font: 600 12.5px/1 -apple-system, 'Apple SD Gothic Neo', 'Noto Sans KR', sans-serif; -webkit-backdrop-filter: blur(8px); backdrop-filter: blur(8px); -webkit-user-select: none; user-select: none; }
      .room-actions button.is-on { background: rgba(244,243,239,0.86); color: #17181b; }
    `;
    document.head.appendChild(style);
    const wrap = document.createElement('div');
    wrap.className = 'room-actions';
    const make = (text, label, onPress) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.textContent = text;
      b.setAttribute('aria-label', label);
      b.addEventListener('pointerdown', (e) => { e.preventDefault(); e.stopPropagation(); ctx.hud.noteInput(); onPress(); });
      wrap.appendChild(b);
      return b;
    };
    make('점프', '뛰어오르기', jump);
    crouchBtn = make('수그리기', '수그리기', () => api.setCrouch(!crouching));
    runBtn = make('달리기', '달리기 켜고 끄기', () => api.setRun(!runOn));
    sitBtn = make('앉기', '바닥에 앉기와 일어나기', () => api.sitFloor());
    (document.getElementById('ui') ?? document.body).appendChild(wrap);
  }

  // ── 키보드
  const MOVE_KEYS = new Set(['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ShiftLeft', 'ShiftRight']);
  window.addEventListener('keydown', (e) => {
    if (!active() || e.metaKey || e.ctrlKey || e.altKey) return;
    // 누워 있을 때: 왼쪽·오른쪽 키로 돌아눕고, 앞 키로 일어나요.
    if (rest?.kind === 'lie' && MOVE_KEYS.has(e.code)) {
      e.preventDefault();
      if (e.repeat) return;
      if (e.code === 'KeyA' || e.code === 'ArrowLeft') roll(-1);
      else if (e.code === 'KeyD' || e.code === 'ArrowRight') roll(1);
      else if (e.code === 'KeyW' || e.code === 'ArrowUp') standUp();
      return;
    }
    if (MOVE_KEYS.has(e.code)) { keys.add(e.code); ctx.hud.noteInput(); e.preventDefault(); return; }
    if (e.repeat) return;
    if (e.code === 'KeyC') { api.setCrouch(!crouching); e.preventDefault(); }
    else if (e.code === 'KeyX') { api.sitFloor(); e.preventDefault(); }
    else if (e.code === 'Space') { jump(); e.preventDefault(); }
    else if (e.code === 'KeyE') { ctx.interact.useCenter(); e.preventDefault(); }
  });
  window.addEventListener('keyup', (e) => keys.delete(e.code));
  const release = () => {
    keys.clear();
    stick = null;
    looks.clear();
    mouseDrag = null;
    drawStick();
  };
  window.addEventListener('blur', release);
  document.addEventListener('visibilitychange', () => { if (document.hidden) release(); });

  // ── 마우스 잡기
  document.addEventListener('pointerlockchange', () => {
    locked = document.pointerLockElement === canvas;
    ctx.hud.setCrosshair(locked);
    if (!locked) ctx.hud.setPrompt(null);
  });
  document.addEventListener('pointerlockerror', () => { lockFailed = true; });
  document.addEventListener('mousemove', (e) => {
    if (locked && active()) look(e.movementX, e.movementY, LOOK_MOUSE);
  });

  // ── 누르기와 끌기 (마우스, 터치, 펜)
  canvas.addEventListener('pointerdown', (e) => {
    if (!active()) return;
    ctx.hud.noteInput();
    // 필기 중에 쪽 위를 누르면 필기가 가져가요(src/furniture/bookHold.js).
    if (!(e.pointerType === 'mouse' && locked) && ctx.pen?.down(e)) {
      e.preventDefault();
      grab(e.pointerId);
      pens.add(e.pointerId);
      return;
    }
    if (e.pointerType === 'mouse') {
      if (e.button !== 0) return;
      if (locked) { ctx.interact.useCenter(); return; }
      mouseDrag = { id: e.pointerId, x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, t: performance.now() };
      grab(e.pointerId);
      return;
    }
    e.preventDefault();
    grab(e.pointerId);
    // 걷기는 이동 막대 위나 그 둘레를 눌렀을 때만 시작돼요. 그 밖의 화면은 모두 둘러보기예요.
    if (touchDevice && !stick && Math.hypot(e.clientX - home.x, e.clientY - home.y) <= STICK_RADIUS * STICK_REACH) {
      stick = { id: e.pointerId, dx: 0, dy: 0 };
      moveStick(e.clientX, e.clientY);
    } else {
      looks.set(e.pointerId, { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, t: performance.now() });
    }
  });

  canvas.addEventListener('pointermove', (e) => {
    if (!active()) return;
    if (pens.has(e.pointerId)) {
      ctx.pen.move(e);
      return;
    }
    if (mouseDrag && e.pointerId === mouseDrag.id) {
      look(e.clientX - mouseDrag.x, e.clientY - mouseDrag.y, LOOK_MOUSE * 1.6);
      mouseDrag.x = e.clientX;
      mouseDrag.y = e.clientY;
      return;
    }
    if (stick && e.pointerId === stick.id) {
      moveStick(e.clientX, e.clientY);
      return;
    }
    const l = looks.get(e.pointerId);
    if (l) {
      look(e.clientX - l.x, e.clientY - l.y, LOOK_TOUCH);
      l.x = e.clientX;
      l.y = e.clientY;
    }
  });

  const end = (e) => {
    if (pens.has(e.pointerId)) {
      pens.delete(e.pointerId);
      ctx.pen?.up(e);
      return;
    }
    if (mouseDrag && e.pointerId === mouseDrag.id) {
      const still = Math.hypot(e.clientX - mouseDrag.sx, e.clientY - mouseDrag.sy) < TAP_MOVE;
      const quick = performance.now() - mouseDrag.t < 450;
      mouseDrag = null;
      if (e.type === 'pointerup' && still && quick && active()) {
        // 가만히 누른 것: 물건이 있으면 쓰고, 없으면 마우스를 잡아 둘러보기를 시작해요.
        const used = ctx.interact.useAt(e.clientX, e.clientY);
        if (!used && !lockFailed && canvas.requestPointerLock) {
          try {
            const p = canvas.requestPointerLock();
            if (p && p.catch) p.catch(() => { lockFailed = true; });
          } catch { lockFailed = true; }
        }
      }
      return;
    }
    if (stick && e.pointerId === stick.id) {
      stick = null;
      drawStick();
      return;
    }
    const l = looks.get(e.pointerId);
    if (l) {
      looks.delete(e.pointerId);
      const still = Math.hypot(e.clientX - l.sx, e.clientY - l.sy) < TAP_MOVE;
      if (e.type === 'pointerup' && still && performance.now() - l.t < TAP_MS && active()) ctx.interact.useAt(e.clientX, e.clientY, 14);
    }
  };
  canvas.addEventListener('pointerup', end);
  canvas.addEventListener('pointercancel', end);

  // 화면이 움직이거나 커지지 않게 막아요.
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());
  for (const type of ['gesturestart', 'gesturechange', 'gestureend']) document.addEventListener(type, (e) => e.preventDefault());
  canvas.addEventListener('touchmove', (e) => e.preventDefault(), { passive: false });
  let lastTouchEnd = 0;
  document.addEventListener('touchend', (e) => {
    const now = performance.now();
    if (now - lastTouchEnd < 320) e.preventDefault();
    lastTouchEnd = now;
  }, { passive: false });

  return api;
}
