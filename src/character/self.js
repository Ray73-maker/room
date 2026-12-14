// 거울에 비치는 나(사용자 결정 21번). 키 173 cm, 얼굴 없는 기본 모형이에요.
// 눈(카메라)이 있는 자리에 몸을 맞춰 세우고, 서기·수그리기·앉기·눕기 자세를 따라가요.
// 몸은 내 눈으로 보는 화면에도 보여요(아래를 보면 몸과 발이 보여요). 머리와 머리카락은 눈이 그 속에 있어서 거울에만 그려요.
// 걸으면 다리와 팔이 흔들려요. 앉고 눕고 돌아눕는 몸의 움직임은 6단계에서 다듬어요. 지금은 자세 사이를 부드럽게 옮겨 가요.
import { Quaternion, Vector3 } from 'three';
import { createBody } from './body.js';
import { applyPose } from './poses.js';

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

  const w = { stand: 1, crouch: 0, sit: 0, lie: 0 };
  const qYaw = new Quaternion(), up = new Vector3(0, 1, 0), eye = new Vector3(), delta = new Vector3();
  let first = true;
  // 걷기: 지난 프레임 자리에서 빠르기를 재서 걸음 흔들림을 정해요.
  let lastX = null, lastZ = null, speed = 0, phase = 0;
  const walk = { phase: 0, amount: 0, run: 0 };

  function update(dt) {
    const player = ctx.player;
    const s = player?.bodyState;
    if (!s) return;
    // 자세 무게: 지금 자세 쪽으로 0.6초쯤에 걸쳐 옮겨 가요.
    const target = {
      sit: s.rest === 'sit' ? 1 : 0,
      lie: s.rest === 'lie' ? 1 : 0,
      crouch: s.rest ? 0 : s.crouch,
    };
    target.stand = Math.max(0, 1 - target.sit - target.lie - target.crouch);
    const k = first ? 1 : 1 - Math.exp(-dt * 5);
    for (const key of Object.keys(w)) w[key] += (target[key] - w[key]) * k;
    const lie = w.lie;
    if (dt > 0 && lastX !== null) {
      const d = Math.hypot(s.x - lastX, s.z - lastZ);
      const v = d > 0.5 ? 0 : Math.min(3, d / dt); // 순간 이동(자리 옮기기)은 걸음으로 안 쳐요
      speed += (v - speed) * (1 - Math.exp(-dt * 8));
    }
    lastX = s.x; lastZ = s.z;
    walk.run = Math.max(0, Math.min(1, (speed - 1.3) / 0.8));
    phase += (speed / (C.stride.walk + (C.stride.run - C.stride.walk) * walk.run)) * Math.PI * 2 * dt;
    walk.phase = phase;
    walk.amount = Math.min(1, speed / 0.45) * Math.max(0, 1 - w.sit - w.lie);
    const look = s.rest === 'lie' ? { pitch: s.headPitch, yaw: s.headYaw } : { pitch: s.pitch };
    look.walk = walk;
    applyPose(body.bones, w, look);

    // 몸의 방향: 서고 앉을 때는 보는 쪽, 누우면 누운 몸의 방향
    qYaw.setFromAxisAngle(up, s.yaw);
    if (lie > 0.001 && s.lieBody) root.quaternion.copy(qYaw).slerp(s.lieBody, lie);
    else root.quaternion.copy(qYaw);

    // 자리: 먼저 발을 바닥(또는 침대 위)에 딛게 세우고, 눈이 카메라와 같은 자리에 오게 옮겨요.
    // 서 있거나 수그릴 때는 높이는 발에 맞추고, 앉거나 누우면 높이도 눈에 맞춰요.
    root.position.set(s.x, s.feet, s.z);
    root.updateMatrixWorld(true);
    const ankle = Math.min(body.bones.footR.getWorldPosition(eye).y, body.bones.footL.getWorldPosition(delta).y);
    root.position.y += s.feet + body.ankle - ankle;
    root.updateMatrixWorld(true);
    body.bones.head.localToWorld(eye.copy(body.eye));
    delta.subVectors(ctx.camera.position, eye);
    const a = Math.min(1, w.sit + w.lie);
    root.position.x += delta.x;
    root.position.z += delta.z;
    root.position.y += delta.y * a;
    // 서거나 수그려 아래를 내려다볼 때는 몸을 조금 뒤로 물려요. 카메라가 가슴 바로 위에 있으면
    // 내 몸이 화면 아래를 크게 덮는 덩어리로 보였어요(2026-12-14 사용자 영상). 거울 속 모습은 거의 그대로예요.
    const back = 0.09 * (1 - a) * Math.min(1, Math.max(0, (-(s.pitch || 0) - 0.5) / 0.9));
    root.position.x += Math.sin(s.yaw) * back;
    root.position.z += Math.cos(s.yaw) * back;
    first = false;
  }
  update(0);
  return { object3d: root, update };
}
