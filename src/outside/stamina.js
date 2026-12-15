// 힘(2026-12-15, 사용자 요청 「배 속력을 잠시 빠르게, 오래는 체력 이슈」): 힘껏 저으면 줄고, 쉬면 다시 차요.
// 값은 0~1이에요. 다 쓰면 숨을 고르는 동안(restart까지 찰 때까지) 다시 힘껏 젓지 못해요.
// 배(src/outside/ferry.js)가 쓰지만, 나중에 달리기에도 같은 꼴로 쓸 수 있게 따로 뒀어요.

/**
 * @param {{ seconds: number, recover: number, restart?: number, delay?: number }} o
 *   seconds: 가득 찬 힘을 다 쓰는 데 걸리는 시간(초), recover: 빈 힘이 다시 가득 차는 데 걸리는 시간(초),
 *   restart: 다 쓴 뒤 다시 쓸 수 있게 되는 값(0~1), delay: 쉬기 시작하고 차오르기까지 기다리는 시간(초)
 */
export function createStamina({ seconds, recover, restart = 0.3, delay = 0.8 }) {
  let value = 1;
  let tired = false;
  let rested = delay;
  return {
    get value() {
      return value;
    },
    /** 다 써서 숨을 고르는 중이에요(다시 쓸 수 있을 때까지). */
    get tired() {
      return tired;
    },
    /**
     * 한 장면만큼 나아가요. want면 힘껏 젓고 싶은 거예요. 실제로 힘껏 저었는지 돌려줘요.
     * @param {number} dt
     * @param {boolean} want
     */
    step(dt, want) {
      if (want && !tired && value > 0) {
        value = Math.max(0, value - dt / seconds);
        rested = 0;
        if (value === 0) tired = true;
        return true;
      }
      rested += dt;
      if (rested >= delay) value = Math.min(1, value + dt / recover);
      if (tired && value >= restart) tired = false;
      return false;
    },
    /** 시험용: 값을 정해요. */
    set(v) {
      value = Math.max(0, Math.min(1, v));
      tired = false;
    },
  };
}
