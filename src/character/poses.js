// 자세(뼈마다 돌리는 각도, 라디안). 여러 사람이 함께 써요.
// 서기·수그리기·앉기·눕기의 멈춘 자세와, 그 위에 얹는 간단한 걷기 흔들림이 있어요. 몸의 움직임은 6단계에서 다듬어요.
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

/**
 * 여러 자세를 무게(weights: { stand, crouch, sit, lie }, 합이 1)만큼 섞어 뼈에 매겨요.
 * look: { pitch, yaw } 고개를 위아래(+는 위)·좌우로 돌리는 각도
 */
export function applyPose(bones, weights, look = {}) {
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
  bones.neck.rotation.x += pitch * 0.35;
  bones.head.rotation.x += pitch * 0.65;
  bones.neck.rotation.y += yaw * 0.4;
  bones.head.rotation.y += yaw * 0.6;

  // 걷기와 달리기: 다리와 팔이 번갈아 앞뒤로 흔들려요.
  // walk = { phase(한 걸음 두 번에 2π), amount(0~1), run(0 걷기 ~ 1 달리기) }
  const wk = look.walk;
  if (wk && wk.amount > 0.001) {
    const a = wk.amount, run = wk.run || 0, s = Math.sin(wk.phase), c = Math.cos(wk.phase);
    const leg = (0.36 + 0.24 * run) * a, knee = (0.6 + 0.6 * run) * a, arm = (0.26 + 0.34 * run) * a;
    bones.thighR.rotation.x += leg * s;
    bones.thighL.rotation.x -= leg * s;
    // 무릎은 다리가 앞으로 나가는 동안 굽어요.
    bones.shinR.rotation.x -= 0.06 * a + knee * Math.max(0, c) ** 1.5;
    bones.shinL.rotation.x -= 0.06 * a + knee * Math.max(0, -c) ** 1.5;
    bones.upperArmR.rotation.x -= arm * s;
    bones.upperArmL.rotation.x += arm * s;
    bones.foreArmR.rotation.x += (0.12 + 1.0 * run) * a;
    bones.foreArmL.rotation.x += (0.12 + 1.0 * run) * a;
    bones.spine.rotation.x += 0.12 * run * a;
  }
}
