// 걷고 둘러보는 조작. 지금은 자리만 잡아 둔 빈 구현이에요(시작 자리에 서 있기만 해요).

export function createPlayer(ctx) {
  const start = ctx.layout.PLAYER.start;
  const pose = {
    x: start.x,
    z: start.z,
    yaw: (start.yawDeg * Math.PI) / 180,
    pitch: (start.pitchDeg * Math.PI) / 180,
  };

  function apply() {
    ctx.camera.position.set(pose.x, ctx.layout.PLAYER.eyeHeight, pose.z);
    ctx.camera.rotation.set(pose.pitch, pose.yaw, 0, 'YXZ');
  }
  apply();

  return {
    enabled: true,
    update(dt) {},
    getPose() {
      return { ...pose };
    },
    setPose(next) {
      Object.assign(pose, next);
      apply();
    },
  };
}
