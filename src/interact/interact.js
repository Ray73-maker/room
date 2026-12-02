// 눌러서 쓰는 물건(문, 스위치). 지금은 자리만 잡아 둔 빈 구현이에요.

export function createInteract(ctx) {
  return {
    add(object3d, options) {
      return () => {};
    },
    useAt(clientX, clientY) {
      return false;
    },
    useCenter() {
      return false;
    },
    hoverAt(clientX, clientY) {
      return null;
    },
    hoverCenter() {
      return null;
    },
    update(dt) {},
  };
}
