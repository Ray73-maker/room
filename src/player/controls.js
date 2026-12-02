// 걷고 둘러보는 조작이에요.
//   키보드·마우스: 화면을 누르면 마우스가 잡혀요. W A S D로 걷고, Shift로 달리고, C로 수그리고, 스페이스로 뛰어올라요. E나 누르기로 물건을 써요.
//   터치: 화면 왼쪽을 끌면 걷고(끝까지 밀면 달려요), 다른 곳을 끌면 둘러보고, 톡 누르면 물건을 써요.
import { isTouchDevice } from '../ui/hud.js';

const RUN_SPEED = 3.5;
const CROUCH_SPEED = 0.8;
const CROUCH_EYE = 0.95;
const JUMP_HEIGHT = 0.4;
const GRAVITY = 9.8;
const PITCH_LIMIT = (85 * Math.PI) / 180;
const STICK_RADIUS = 56;
const LOOK_TOUCH = 0.0045;
const LOOK_MOUSE = 0.0022;
const TAP_MOVE = 9;
const TAP_MS = 320;

export function createPlayer(ctx) {
  const P = ctx.layout.PLAYER;
  const canvas = ctx.canvas;
  const start = P.start;
  const pose = { x: start.x, z: start.z, yaw: (start.yawDeg * Math.PI) / 180, pitch: (start.pitchDeg * Math.PI) / 180 };
  const vel = { x: 0, z: 0 };
  let eye = P.eyeHeight;
  let crouching = false;
  let jumpY = 0;
  let jumpV = 0;

  const keys = new Set();
  let locked = false;
  let lockFailed = false;
  let mouseDrag = null; // 마우스가 잡히지 않을 때 끌어서 둘러보기
  let stick = null; // { id, ox, oy, dx, dy }
  const looks = new Map(); // 터치로 둘러보는 손가락들
  let hoverTimer = 0;
  let crouchBtn = null;

  function apply() {
    const top = ctx.layout.CEILING_H - 0.12;
    ctx.camera.position.set(pose.x, Math.min(eye + jumpY, top), pose.z);
    ctx.camera.rotation.set(pose.pitch, pose.yaw, 0, 'YXZ');
  }
  apply();

  const api = {
    enabled: true,
    get crouching() { return crouching; },
    get running() { return isRunning(); },
    get airborne() { return jumpY > 0; },
    update,
    getPose: () => ({ ...pose }),
    setPose(next) {
      Object.assign(pose, next);
      vel.x = vel.z = 0;
      apply();
    },
    jump,
    setCrouch(on) { crouching = !!on; refreshButtons(); },
  };

  const active = () => api.enabled && !ctx.params.capture;
  // 손가락이나 마우스가 화면 밖으로 나가도 계속 따라오게 붙잡아요. 붙잡지 못해도 그냥 진행해요.
  const grab = (id) => { try { canvas.setPointerCapture(id); } catch { /* 괜찮아요 */ } };

  function look(dx, dy, scale) {
    pose.yaw -= dx * scale;
    pose.pitch = Math.max(-PITCH_LIMIT, Math.min(PITCH_LIMIT, pose.pitch - dy * scale));
  }

  function jump() {
    if (!active() || jumpY > 0) return;
    if (crouching) { crouching = false; refreshButtons(); return; }
    jumpV = Math.sqrt(2 * GRAVITY * JUMP_HEIGHT);
    jumpY = 1e-4;
  }

  function isRunning() {
    if (crouching) return false;
    if (keys.has('ShiftLeft') || keys.has('ShiftRight')) return true;
    return !!stick && Math.hypot(stick.dx, stick.dy) > STICK_RADIUS * 0.92;
  }

  function wish() {
    let f = 0, r = 0;
    if (keys.has('KeyW') || keys.has('ArrowUp')) f += 1;
    if (keys.has('KeyS') || keys.has('ArrowDown')) f -= 1;
    if (keys.has('KeyD') || keys.has('ArrowRight')) r += 1;
    if (keys.has('KeyA') || keys.has('ArrowLeft')) r -= 1;
    if (stick) {
      r += stick.dx / STICK_RADIUS;
      f -= stick.dy / STICK_RADIUS;
    }
    const len = Math.hypot(f, r);
    if (len > 1) { f /= len; r /= len; }
    return { f, r };
  }

  function update(dt) {
    if (!active()) { apply(); return; }
    const { f, r } = wish();
    const speed = crouching ? CROUCH_SPEED : isRunning() ? RUN_SPEED : P.walkSpeed;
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
    for (let i = 0; i < steps; i++) {
      const nx = pose.x + (vel.x * dt) / steps;
      const nz = pose.z + (vel.z * dt) / steps;
      const fixed = ctx.collision.resolve(nx, nz, P.radius);
      pose.x = fixed.x;
      pose.z = fixed.z;
    }

    if (jumpY > 0) {
      jumpV -= GRAVITY * dt;
      jumpY += jumpV * dt;
      if (jumpY <= 0) { jumpY = 0; jumpV = 0; }
    }
    const targetEye = crouching ? CROUCH_EYE : P.eyeHeight;
    eye += (targetEye - eye) * (1 - Math.exp(-dt * 9));
    apply();

    hoverTimer -= dt;
    if (locked && hoverTimer <= 0) {
      hoverTimer = 0.12;
      ctx.hud.setPrompt(ctx.interact.hoverCenter());
    }
  }

  if (ctx.params.capture || typeof document === 'undefined') return api;

  // ── 수그리기와 뛰어오르기 버튼 (터치 화면에서만 보여요)
  function refreshButtons() {
    if (crouchBtn) crouchBtn.classList.toggle('is-on', crouching);
  }
  if (isTouchDevice() && ctx.params.hud !== false) {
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
    make('뛰기', '뛰어오르기', jump);
    crouchBtn = make('수그리기', '수그리기', () => api.setCrouch(!crouching));
    (document.getElementById('ui') ?? document.body).appendChild(wrap);
  }

  // ── 키보드
  const MOVE_KEYS = new Set(['KeyW', 'KeyA', 'KeyS', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ShiftLeft', 'ShiftRight']);
  window.addEventListener('keydown', (e) => {
    if (!active() || e.metaKey || e.ctrlKey || e.altKey) return;
    if (MOVE_KEYS.has(e.code)) { keys.add(e.code); ctx.hud.noteInput(); e.preventDefault(); return; }
    if (e.repeat) return;
    if (e.code === 'KeyC') { api.setCrouch(!crouching); e.preventDefault(); }
    else if (e.code === 'Space') { jump(); e.preventDefault(); }
    else if (e.code === 'KeyE') { ctx.interact.useCenter(); e.preventDefault(); }
  });
  window.addEventListener('keyup', (e) => keys.delete(e.code));
  const release = () => {
    keys.clear();
    stick = null;
    looks.clear();
    mouseDrag = null;
    ctx.hud.setStick(null);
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
    if (e.pointerType === 'mouse') {
      if (e.button !== 0) return;
      if (locked) { ctx.interact.useCenter(); return; }
      mouseDrag = { id: e.pointerId, x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, t: performance.now() };
      grab(e.pointerId);
      return;
    }
    e.preventDefault();
    grab(e.pointerId);
    const rect = canvas.getBoundingClientRect();
    if (!stick && e.clientX - rect.left < rect.width * 0.4) {
      stick = { id: e.pointerId, ox: e.clientX, oy: e.clientY, dx: 0, dy: 0 };
      ctx.hud.setStick({ x: stick.ox, y: stick.oy, dx: 0, dy: 0, radius: STICK_RADIUS });
    } else {
      looks.set(e.pointerId, { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, t: performance.now() });
    }
  });

  canvas.addEventListener('pointermove', (e) => {
    if (!active()) return;
    if (mouseDrag && e.pointerId === mouseDrag.id) {
      look(e.clientX - mouseDrag.x, e.clientY - mouseDrag.y, LOOK_MOUSE * 1.6);
      mouseDrag.x = e.clientX;
      mouseDrag.y = e.clientY;
      return;
    }
    if (stick && e.pointerId === stick.id) {
      let dx = e.clientX - stick.ox, dy = e.clientY - stick.oy;
      const len = Math.hypot(dx, dy);
      if (len > STICK_RADIUS) { dx *= STICK_RADIUS / len; dy *= STICK_RADIUS / len; }
      stick.dx = dx;
      stick.dy = dy;
      ctx.hud.setStick({ x: stick.ox, y: stick.oy, dx, dy, radius: STICK_RADIUS });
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
      ctx.hud.setStick(null);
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
