// 벽과 가구에 부딪히는 계산. 지금은 자리만 잡아 둔 빈 구현이에요(어디든 지나가요).
// three나 화면에 기대지 않는 순수한 계산이라 Node에서 바로 시험할 수 있어요.

export function createCollision(layout) {
  return {
    setDynamic(id, shapeOrNull) {},
    resolve(x, z, radius) {
      return { x, z };
    },
    isFree(x, z, radius) {
      return true;
    },
  };
}
