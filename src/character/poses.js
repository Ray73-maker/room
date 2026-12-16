// 자세(뼈마다 돌리는 각도, 라디안). 여러 사람이 함께 써요.
// 서기·수그리기·앉기·눕기의 멈춘 자세와, 그 위에 얹는 걸음새(참고 영상처럼 뒤꿈치부터 닿는 걸음)가 있어요.
// 앉고 눕고 뛰어오르는 몸의 움직임은 6단계에서 다듬어요.
// 각도는 [x, y, z]예요. x를 +로 돌리면 팔다리가 앞으로 들려요(얼굴이 -Z 쪽이라서요). R은 오른쪽(+X), L은 왼쪽이에요.

const mirrorLR = (table) => {
  const out = { ...table };
  for (const [name, [x, y, z]] of Object.entries(table)) {
    if (name.endsWith('R')) out[name.slice(0, -1) + 'L'] = [x, -y, -z];
  }
  return out;
};

export const POSES = {
  // 선 자세: 팔에 힘을 빼서 팔꿈치가 조금 굽고, 손이 넓적다리 옆에 와요.
  stand: mirrorLR({
    upperArmR: [0.04, 0, 0.07],
    foreArmR: [0.22, 0, 0],
    handR: [0.06, 0, -0.08],
  }),
  // 쪼그려 앉아 낮춘 자세(눈높이가 0.95 m쯤)
  crouch: mirrorLR({
    spine: [-0.35, 0, 0],
    chest: [-0.12, 0, 0],
    neck: [0.2, 0, 0],
    head: [0.2, 0, 0],
    upperArmR: [0.55, 0, 0.12],
    foreArmR: [0.75, 0, 0],
    thighR: [1.75, 0, 0.18],
    shinR: [-2.25, 0, 0],
    footR: [0.5, 0, 0],
  }),
  // 의자에 앉은 자세: 넓적다리는 앞으로 눕고 정강이는 아래로, 팔은 무릎 위나 책상 쪽으로
  sit: mirrorLR({
    spine: [0.04, 0, 0],
    upperArmR: [0.32, 0, 0.06],
    foreArmR: [0.95, 0, 0],
    handR: [0.1, 0, 0],
    thighR: [1.57, 0, 0.07],
    shinR: [-1.5, 0, 0],
    footR: [-0.05, 0, 0],
  }),
  // 바닥에 책상다리로 앉은 자세(2026-12-16, 사용자 요청 「어디서든 바닥에 앉기」): 무릎을 옆으로 벌리고 정강이를 안으로
  // 접어, 오른 정강이가 몸 가까이, 왼 정강이가 그 앞에 놓여요. 두 손은 무릎 위에 얹어요. 다리 각도는 뼈 길이로 계산한 값이에요.
  sitFloor: {
    ...mirrorLR({
      spine: [-0.1, 0, 0],
      chest: [-0.05, 0, 0],
      neck: [0.07, 0, 0],
      head: [0.08, 0, 0],
      upperArmR: [0.5, 0, 0.3],
      foreArmR: [0.22, 0, 0],
      handR: [0.1, 0, 0],
      footR: [-1.0, 0, 0], // 발등을 펴서 발이 정강이를 따라 눕게
    }),
    thighR: [2.942, -0.79, 1.53],
    shinR: [-2.532, 0, 0],
    thighL: [3.032, 0.79, -1.594],
    shinL: [-2.245, 0, 0],
  },
  // 누운 자세: 몸 전체는 바깥에서 눕혀요. 팔다리만 힘을 빼요.
  lie: mirrorLR({
    upperArmR: [0.05, 0, 0.1],
    foreArmR: [0.2, 0, 0],
    thighR: [0.05, 0, 0.04],
    shinR: [-0.08, 0, 0],
    footR: [-0.5, 0, 0],
  }),
};

const NAMES = [...new Set(Object.values(POSES).flatMap((p) => Object.keys(p)))];

const D = Math.PI / 180, TAU = Math.PI * 2;
/** 위상 q가 mu 둘레(너비 w)에 있을 때 1에 가까운 종 모양(한 바퀴를 넘어가도 이어져요) */
function bump(q, mu, w) {
  let d = (q - mu) % TAU;
  if (d > Math.PI) d -= TAU;
  if (d < -Math.PI) d += TAU;
  return Math.exp(-(d * d) / (2 * w * w));
}
/**
 * 다리 하나의 걸음 각도(도). q: 그 다리의 위상(0 = 뒤꿈치가 닿는 때), r: 달리기 정도.
 * hip: 넓적다리가 앞으로 들린 각, knee: 무릎이 굽은 각, foot: 발바닥이 땅과 이루는 각(+는 발끝이 위)
 * 걷기: 뒤꿈치로 닿고(발끝이 들림) → 발바닥을 붙이고 → 뒤꿈치를 들어 발끝으로 밀고 → 무릎을 크게 굽혀 앞으로 가져와요.
 */
export function gait(q, r = 0) {
  // 엉덩이: 실제 걸음 자료처럼 뒤로 미는 동안은 천천히, 앞으로 가져올 때는 빠르게(평균은 몸이 곧게 서도록 낮췄어요)
  const hipW = 5.5 + 17.7 * Math.cos(q) - 3.8 * Math.sin(q) - 3.4 * Math.cos(2 * q) - 0.9 * Math.sin(2 * q);
  const kneeW = 5 + 15 * bump(q, 0.95, 0.45) + 58 * bump(q, 4.5, 0.7);
  const footW = 18 * bump(q, 0, 0.3) - 32 * bump(q, 3.7, 0.4) + 10 * bump(q, 5.7, 0.45);
  if (r <= 0) return { hip: hipW, knee: kneeW, foot: footW };
  const hipR = 10 + 32 * Math.cos(q + 0.4);
  const kneeR = 12 + 30 * bump(q, 0.7, 0.45) + 95 * bump(q, 4.2, 0.8);
  const footR = 8 * bump(q, 0, 0.3) - 30 * bump(q, 2.6, 0.5) + 6 * bump(q, 5.6, 0.5);
  return { hip: hipW + (hipR - hipW) * r, knee: kneeW + (kneeR - kneeW) * r, foot: footW + (footR - footW) * r };
}

/**
 * 여러 자세를 무게(weights: { stand, crouch, sit, lie }, 합이 1)만큼 섞어 뼈에 매겨요.
 * look: { pitch, yaw } 고개를 위아래(+는 위)·좌우로 돌리는 각도
 */
export function applyPose(bones, weights, look = {}) {
  // 자세 표에 없는 뼈(엉덩이 등)도 매번 처음 자세로 되돌려요. 걸음의 엉덩이 흔들림을 += 로 더하는데,
  // 되돌리지 않으면 프레임마다 쌓여서 몸 전체가 기울고 비틀렸어요(2026-12-14 사용자 영상: 다리가 노 젓듯 돌았어요).
  for (const b of Object.values(bones)) b?.rotation?.set(0, 0, 0);
  for (const name of NAMES) {
    const b = bones[name];
    if (!b) continue;
    let x = 0, y = 0, z = 0;
    for (const [pose, w] of Object.entries(weights)) {
      const a = w && POSES[pose]?.[name];
      if (!a) continue;
      x += a[0] * w; y += a[1] * w; z += a[2] * w;
    }
    b.rotation.set(x, y, z);
  }
  // 고개: 목과 머리가 나눠 돌려요.
  const pitch = Math.max(-1.1, Math.min(1.0, look.pitch || 0));
  const yaw = Math.max(-1.3, Math.min(1.3, look.yaw || 0));
  // 아래를 볼 때 고개는 반쯤만 숙이고 나머지는 눈을 내려요(사람도 그래요). 고개를 끝까지 숙이면 눈이 카메라보다
  // 한참 아래로 내려가, 카메라가 어깨 바로 위에 떠서 내 몸이 크게 덩어리로 보였어요.
  const bend = pitch < 0 ? 0.55 : 1;
  bones.neck.rotation.x += pitch * 0.35 * bend;
  bones.head.rotation.x += pitch * 0.65 * bend;
  bones.neck.rotation.y += yaw * 0.4;
  bones.head.rotation.y += yaw * 0.6;

  // 걷기와 달리기(참고 영상의 걸음새): 한 걸음 두 번(오른발 뒤꿈치가 닿는 때가 위상 0)을 한 바퀴로 봐요.
  // walk = { phase(한 걸음 두 번에 2π), amount(0~1), run(0 걷기 ~ 1 달리기) }
  const wk = look.walk;
  if (wk && wk.amount > 0.001) {
    const a = wk.amount, r = wk.run || 0, p = wk.phase;
    for (const [n, q] of [['R', p], ['L', p + Math.PI]]) {
      const g = gait(q, r);
      bones[`thigh${n}`].rotation.x += g.hip * D * a;
      bones[`shin${n}`].rotation.x -= g.knee * D * a;
      // 발목: 발바닥이 땅과 이루는 각(g.foot)이 되게 넓적다리·정강이 각을 빼 줘요.
      bones[`foot${n}`].rotation.x += (g.foot - g.hip + g.knee) * D * a;
    }
    // 골반은 앞으로 나간 다리 쪽이 앞으로 돌고, 디딘 다리 쪽이 올라가요. 가슴은 반대로 돌아 어깨가 엇갈려요.
    const yawP = (4 + 2 * r) * Math.cos(p) * D * a;
    const yawC = -(3 + 4 * r) * Math.cos(p) * D * a;
    const roll = 3.5 * Math.sin(p + 0.6) * D * a;
    bones.hips.rotation.y += yawP;
    bones.spine.rotation.y -= yawP * 0.6;
    bones.chest.rotation.y += yawC - yawP * 0.4;
    bones.neck.rotation.y -= yawC; // 머리는 앞을 봐요
    bones.hips.rotation.z += roll;
    bones.spine.rotation.z -= roll;
    // 몸통은 조금 앞으로 기울어요(달리면 더).
    bones.spine.rotation.x -= (1.5 + 6 * r) * D * a;
    bones.neck.rotation.x += (1 + 4 * r) * D * a;
    // 팔은 같은 쪽 다리와 반대로 흔들려요. 앞으로 갈 때 팔꿈치가 더 굽어요.
    const fwd = -Math.cos(p + 0.25); // 오른팔이 앞이면 1
    const amp = 13 + 25 * r, mean = 2 + 6 * r;
    for (const [n, f] of [['R', fwd], ['L', -fwd]]) {
      bones[`upperArm${n}`].rotation.x += (mean + amp * f) * D * a;
      const elbow = (4 + 8 * (f + 1) / 2) * (1 - r) + (72 + 16 * (f + 1) / 2) * r;
      bones[`foreArm${n}`].rotation.x += elbow * D * a;
    }
  }
}
