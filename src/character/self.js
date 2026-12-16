// 거울에 비치는 나(사용자 결정 21번). 키 173 cm, 얼굴 없는 기본 모형이에요.
// 서 있을 때는 발로 선 자리에 몸을 고정하고 카메라가 몸의 눈을 따라가요. 앉거나 누우면 몸을 카메라에 맞춰요.
// 서기·수그리기·앉기·눕기 자세를 따라가요.
// 몸은 내 눈으로 보는 화면에도 보여요(아래를 보면 몸과 발이 보여요). 머리와 머리카락은 눈이 그 속에 있어서 거울에만 그려요.
// 걸으면 다리와 팔이 흔들려요. 앉고 눕고 돌아눕는 몸의 움직임은 6단계에서 다듬어요. 지금은 자세 사이를 부드럽게 옮겨 가요.
import { Quaternion, Vector3 } from 'three';
import { createBody } from './body.js';
import { applyPose } from './poses.js';
import { orientHand, reachArm } from './reach.js';

export function create(ctx) {
  const C = ctx.layout.CHARACTER;
  const body = createBody(C.self);
  const root = body.root;
  root.name = '나(거울에 비치는 몸)';
  root.userData.skipGI = true; // 방 안 반사광 계산에서 빼요
  root.userData.noRaycast = true; // 누르기 광선에 걸리지 않게 해요
  root.userData.noAO = true;
  root.traverse((o) => o.layers.set(o.isSkinnedMesh ? C.layer : C.headLayer));
  ctx.camera.layers.enable(C.layer);

  const w = { stand: 1, crouch: 0, sit: 0, sitFloor: 0, lie: 0 };
  // 서 있을 때 몸은 발로 서 있는 자리에 고정하고, 카메라가 몸의 눈을 따라가요(2026-12-14 사용자 영상: 몸이 눈을
  // 축으로 돌아서 제자리에서 돌기만 해도 발이 바닥에서 원을 그리며 미끄러졌어요).
  // 고개를 똑바로 든 눈의 자리(몸 기준)를 서기·수그리기 자세마다 재 두어요. 이 눈이 서 있는 자리 위에 오게 몸을 놓아요.
  const neutralEye = {};
  for (const pose of ['stand', 'crouch']) {
    applyPose(body.bones, { stand: 0, crouch: 0, sit: 0, lie: 0, [pose]: 1 }, { pitch: 0 });
    root.position.set(0, 0, 0);
    root.quaternion.identity();
    root.updateMatrixWorld(true);
    neutralEye[pose] = body.bones.head.localToWorld(body.eye.clone());
  }
  // 다리 방향: 조금 둘러볼 때는 허리와 목만 돌고 발은 그대로예요. 많이 돌면 발이 작은 걸음으로 따라 돌아요.
  const TWIST_START = 0.9, TWIST_MAX = 1.4, TURN_RATE = 2.8, TURN_STEP = 0.15, FOLLOW_MAX = 0.1;
  let legYaw = null, turning = false, turnSpeed = 0, turnV = 0;
  const anchor = new Vector3();
  const qYaw = new Quaternion(), up = new Vector3(0, 1, 0), eye = new Vector3(), delta = new Vector3();
  let first = true;

  // 배에서 노 쥐기(2026-12-15 사용자 영상: 손이 노를 쥐지 않고 들려 있었어요). 두 손이 노 손잡이를 위에서 덮어
  // 쥐고, 노를 저으면 팔이 손잡이를 따라 밀고 당겨요. 뒤를 돌아볼 만큼 윗몸이 비틀리면 손을 놓아요.
  // 손의 처음 방향: 손가락은 아래팔에서 손목으로 가는 쪽, 손바닥은 몸 쪽(src/character/mannequin.js와 같아요).
  const hands = [['R', 1], ['L', -1]].map(([n, sg]) => {
    const finger = body.bones[`hand${n}`].position.clone().normalize();
    const palm = new Vector3(finger.y * sg, -finger.x * sg, 0).normalize();
    const bones = [body.bones[`upperArm${n}`], body.bones[`foreArm${n}`], body.bones[`hand${n}`]];
    return { n, sg, finger, palm, bones, keep: bones.map(() => new Quaternion()), solved: bones.map(() => new Quaternion()) };
  });
  const GRIP_TILT = 0.6; // 손가락이 앞에서 아래로 기운 각(라디안). 손잡이를 위에서 덮어 앞쪽으로 감싸요.
  const hR = new Vector3(), hL = new Vector3(), mid = new Vector3(), fwdV = new Vector3(), side = new Vector3();
  const Fh = new Vector3(), Fv = new Vector3(), Nv = new Vector3(), target = new Vector3(), pole = new Vector3();
  let gripW = 0, keyW = 0;
  const boatFwd = new Vector3(), kmid = new Vector3();
  const KEY_TILT = 0.3, KEYS_REACH = 0.62; // 자판 칠 때 손가락 기울기, 어깨 가운데에서 자판까지 닿는 거리(m)
  // 두 손으로 무언가를 쥐거나 짚어요(노 손잡이, 노트북 자판). grips: [{ pos, axis }](월드 좌표), fwd: 손가락이 향할 앞쪽,
  // tilt: 손가락이 아래로 기우는 각도, palm: 손바닥에서 손목까지 높이, reach: 손바닥 길이(손목이 grip보다 뒤로 오는 만큼)
  function holdAt(grips, wgt, fwd, tilt, palm, reach) {
    body.bones.upperArmR.getWorldPosition(hR);
    body.bones.upperArmL.getWorldPosition(hL);
    mid.addVectors(hR, hL).multiplyScalar(0.5);
    side.subVectors(hR, hL).setY(0).normalize(); // 몸의 오른쪽
    fwdV.copy(fwd);
    const dR = target.subVectors(grips[0].pos, mid).dot(side), dL = target.subVectors(grips[1].pos, mid).dot(side);
    const byHand = dR >= dL ? { R: grips[0], L: grips[1] } : { R: grips[1], L: grips[0] };
    for (const H of hands) {
      const g = byHand[H.n];
      // 손가락: 손잡이에 수직으로 앞을 보다가 아래로 기울어요. 손바닥: 그에 수직으로 아래(조금 뒤)를 봐요.
      Fh.copy(fwdV).addScaledVector(g.axis, -fwdV.dot(g.axis)).normalize();
      Fv.copy(Fh).multiplyScalar(Math.cos(tilt)).addScaledVector(up, -Math.sin(tilt)).normalize();
      Nv.copy(up).multiplyScalar(-Math.cos(tilt)).addScaledVector(Fh, -Math.sin(tilt)).normalize();
      // 손목 자리: 손가락 뿌리가 손잡이 위에 오게(손바닥 두께와 손잡이 반지름만큼 위, 손바닥 길이만큼 뒤)
      target.copy(g.pos).addScaledVector(Nv, -palm).addScaledVector(Fv, -reach);
      // 팔꿈치는 아래·뒤로, 조금 바깥으로 굽어요(어깨 높이로 들리지 않게).
      pole.copy(side).multiplyScalar(0.5 * H.sg).addScaledVector(up, -0.85).addScaledVector(fwdV, -0.4).normalize();
      H.bones.forEach((b, i) => H.keep[i].copy(b.quaternion));
      reachArm(H.bones[0], H.bones[1], H.bones[2], target, pole);
      orientHand(H.bones[2], H.finger, H.palm, Fv, Nv);
      if (wgt < 0.999) {
        H.bones.forEach((b, i) => H.solved[i].copy(b.quaternion));
        H.bones.forEach((b, i) => b.quaternion.copy(H.keep[i]).slerp(H.solved[i], wgt));
        H.bones[0].updateWorldMatrix(false, true);
      }
    }
  }
  // 배에 앉았을 때(몸이 이물 쪽에 묶여 있을 때): 고개가 먼저 HEAD_MAX까지 돌고, 남는 만큼 윗몸(허리·가슴)이 비틀어요.
  // 바로 뒤를 지나 계속 돌면 반대쪽으로 넘어가는데, 툭 튀지 않게 빠르게 따라가요.
  const HEAD_MAX = 1.3, SEAT_SWAP = Math.PI + 0.6;
  let seatRel = 0, seatPrev = null, seatNow = 0;
  const wrapA = (r) => Math.atan2(Math.sin(r), Math.cos(r));
  // 걷기: 지난 프레임 자리에서 빠르기를 재서 걸음 흔들림을 정해요.
  let lastX = null, lastZ = null, speed = 0, phase = 0;
  const walk = { phase: 0, amount: 0, run: 0 };

  function update(dt) {
    const player = ctx.player;
    const s = player?.bodyState;
    if (!s) return;
    // 자세 무게: 지금 자세 쪽으로 0.6초쯤에 걸쳐 옮겨 가요.
    const target = {
      sit: s.rest === 'sit' && !s.floorSit ? 1 : 0,
      sitFloor: s.rest === 'sit' && s.floorSit ? 1 : 0,
      lie: s.rest === 'lie' ? 1 : 0,
      crouch: s.rest ? 0 : s.crouch,
    };
    target.stand = Math.max(0, 1 - target.sit - target.sitFloor - target.lie - target.crouch);
    const k = first ? 1 : 1 - Math.exp(-dt * 5);
    for (const key of Object.keys(w)) w[key] += (target[key] - w[key]) * k;
    const lie = w.lie;
    const a = Math.min(1, w.sit + w.sitFloor + w.lie);
    let v = 0;
    let jumped = false;
    if (dt > 0 && lastX !== null) {
      const d = Math.hypot(s.x - lastX, s.z - lastZ);
      jumped = d > 0.5; // 순간 이동(자리 옮기기)은 걸음으로 안 쳐요
      v = jumped ? 0 : Math.min(3, d / dt);
    }
    lastX = s.x; lastZ = s.z;
    // 다리 방향 정하기
    const wrap = (r) => Math.atan2(Math.sin(r), Math.cos(r));
    if (legYaw === null || jumped || s.rest) { legYaw = s.yaw; turning = false; turnSpeed = 0; }
    else {
      const before = legYaw;
      if (v > 0.15) legYaw += wrap(s.yaw - legYaw) * (1 - Math.exp(-dt * 6)); // 걸으면 다리가 보는 쪽으로 곧 따라가요
      else {
        const t = wrap(s.yaw - legYaw);
        if (Math.abs(t) > TWIST_START) turning = true;
        if (turning) {
          const step = Math.sign(t) * Math.min(Math.abs(t), TURN_RATE * dt);
          legYaw += step;
          if (Math.abs(t - step) < 0.08) turning = false;
        }
      }
      const t = wrap(s.yaw - legYaw);
      if (Math.abs(t) > TWIST_MAX) legYaw = s.yaw - Math.sign(t) * TWIST_MAX; // 허리가 이보다 더 비틀리지는 않아요
      turnSpeed = dt > 0 ? Math.abs(wrap(legYaw - before)) / dt : 0;
    }
    // 제자리에서 돌 때는 발을 작게 옮겨 딛어요(보폭은 걸을 때의 3분의 1쯤).
    if (dt > 0) {
      const k8 = 1 - Math.exp(-dt * 8);
      speed += (v - speed) * k8;
      turnV += (Math.min(0.5, turnSpeed * TURN_STEP) - turnV) * k8;
    }
    walk.run = Math.max(0, Math.min(1, (speed - 1.3) / 0.8));
    phase += (Math.max(speed, turnV) / (C.stride.walk + (C.stride.run - C.stride.walk) * walk.run)) * Math.PI * 2 * dt;
    walk.phase = phase;
    walk.amount = Math.max(Math.min(1, speed / 0.45), Math.min(0.3, turnV)) * Math.max(0, 1 - w.sit - w.sitFloor - w.lie);
    const look = s.rest === 'lie' ? { pitch: s.headPitch, yaw: s.headYaw } : { pitch: s.pitch };
    look.walk = walk;
    applyPose(body.bones, w, look);
    // 다리와 보는 쪽의 차이만큼 허리, 가슴, 목이 나눠 비틀어요.
    const twist = wrap(s.yaw - legYaw) * (1 - a);
    body.bones.spine.rotation.y += twist * 0.25;
    body.bones.chest.rotation.y += twist * 0.35;
    body.bones.neck.rotation.y += twist * 0.4;

    // 몸의 방향: 서고 앉을 때는 보는 쪽, 누우면 누운 몸의 방향
    qYaw.setFromAxisAngle(up, legYaw);
    if (lie > 0.001 && s.lieBody) root.quaternion.copy(qYaw).slerp(s.lieBody, lie);
    else root.quaternion.copy(qYaw);

    // 자리: 먼저 발을 바닥(또는 침대 위)에 딛게 세워요.
    // 서 있거나 수그릴 때는 고개를 똑바로 든 눈이 서 있는 자리 위에 오게 몸을 고정해요(돌아도 발이 그대로예요).
    // 앉거나 누우면 눈이 카메라와 같은 자리에 오게 몸을 옮겨요(의자와 침대의 카메라 자리에 맞춰요).
    const ws = w.stand + w.crouch;
    anchor.copy(neutralEye.stand).multiplyScalar(ws > 0 ? w.stand / ws : 1).addScaledVector(neutralEye.crouch, ws > 0 ? w.crouch / ws : 0);
    anchor.y = 0;
    anchor.applyQuaternion(qYaw);
    root.position.set(s.x - anchor.x * (1 - a), s.feet, s.z - anchor.z * (1 - a));
    root.updateMatrixWorld(true);
    const ankle = Math.min(body.bones.footR.getWorldPosition(eye).y, body.bones.footL.getWorldPosition(delta).y);
    root.position.y += s.feet + body.ankle - ankle;
    root.updateMatrixWorld(true);
    body.bones.head.localToWorld(eye.copy(body.eye));
    delta.subVectors(ctx.camera.position, eye);
    root.position.x += delta.x * a;
    root.position.z += delta.z * a;
    root.position.y += delta.y * a;
    // 서 있을 때는 카메라가 몸의 눈을 따라가요(가로로만, 서 있는 자리에서 10 cm 안). 아래를 보면 고개가 숙여져
    // 눈이 앞으로 나가서 가슴과 발이 보이고, 둘러보면 눈이 목을 축으로 돌아요.
    if (a < 1) {
      root.updateMatrixWorld(true);
      body.bones.head.localToWorld(eye.copy(body.eye));
      let ox = eye.x - s.x, oz = eye.z - s.z;
      const len = Math.hypot(ox, oz);
      if (len > FOLLOW_MAX) { ox *= FOLLOW_MAX / len; oz *= FOLLOW_MAX / len; }
      const cam = ctx.camera.position;
      cam.x += (s.x + ox - cam.x) * (1 - a);
      cam.z += (s.z + oz - cam.z) * (1 - a);
    }
    // 배에 앉아 둘러볼 때: 다리와 엉덩이는 그대로 두고 고개와 윗몸만 돌려요. 몸은 고개를 똑바로 든 눈이
    // 자리(카메라)에 오게 놓았으니, 돌린 뒤의 눈으로 카메라를 옮겨요(몸이 자리에서 미끄러지지 않게).
    if (s.seatFixed && a > 0.5 && dt > 0) {
      const raw = wrapA(ctx.player.getPose().yaw - s.yaw);
      if (seatPrev === null) seatRel = raw;
      else seatRel += wrapA(raw - seatPrev);
      seatPrev = raw;
      if (seatRel > SEAT_SWAP) seatRel -= Math.PI * 2;
      if (seatRel < -SEAT_SWAP) seatRel += Math.PI * 2;
      const want = Math.max(-Math.PI, Math.min(Math.PI, seatRel));
      seatNow += (want - seatNow) * (1 - Math.exp(-dt * 14));
      const head = Math.max(-HEAD_MAX, Math.min(HEAD_MAX, seatNow));
      const torso = seatNow - head;
      body.bones.neck.rotation.y += head * 0.4;
      body.bones.head.rotation.y += head * 0.6;
      body.bones.spine.rotation.y += torso * 0.4;
      body.bones.chest.rotation.y += torso * 0.6;
      root.updateMatrixWorld(true);
      body.bones.head.localToWorld(eye.copy(body.eye));
      ctx.camera.position.copy(eye);
      // 노 쥐기: 윗몸이 0.3에서 0.8 라디안 사이로 비틀리는 동안 손을 서서히 놓아요.
      const grips = ctx.boat?.grips?.();
      const tw = Math.min(1, Math.max(0, (Math.abs(torso) - 0.3) / 0.5));
      const wantGrip = grips ? 1 - tw * tw * (3 - 2 * tw) : 0;
      gripW += (wantGrip - gripW) * (1 - Math.exp(-dt * 8));
      if (grips && gripW > 0.01) {
        const h = ctx.boat.state().heading;
        holdAt(grips, gripW, boatFwd.set(-Math.sin(h), 0, -Math.cos(h)), GRIP_TILT, 0.035, 0.072);
      }
    } else {
      seatPrev = null;
      seatNow = 0;
      gripW = 0;
    }
    // 노트북을 쓰는 동안 의자에 앉아 있고 자판이 몸 앞 손 닿는 곳에 있으면, 두 손을 자판에 올려요.
    const kb = s.rest === 'sit' && !s.seatFixed && a > 0.5 ? ctx.laptop?.keys?.() : null;
    let wantKeys = 0;
    if (kb) {
      body.bones.upperArmR.getWorldPosition(hR);
      body.bones.upperArmL.getWorldPosition(hL);
      mid.addVectors(hR, hL).multiplyScalar(0.5);
      kmid.addVectors(kb.list[0].pos, kb.list[1].pos).multiplyScalar(0.5).sub(mid).setY(0);
      const ahead = -Math.sin(s.yaw) * kmid.x - Math.cos(s.yaw) * kmid.z;
      if (ahead > 0.12 && kmid.length() < KEYS_REACH) wantKeys = 1;
    }
    keyW += (wantKeys - keyW) * (dt > 0 ? 1 - Math.exp(-dt * 6) : 1);
    if (kb && keyW > 0.01) holdAt(kb.list, keyW, kb.fwd, KEY_TILT, 0.03, 0.075);
    first = false;
  }
  update(0);
  // 플레이어가 이번 프레임의 자리와 카메라를 정한 뒤에 불러요(src/main.js). 그래야 카메라가 몸의 눈을 따라가요.
  return { object3d: root, afterPlayer: update };
}
