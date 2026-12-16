// 생활 수치(체력·졸림·배고픔, 결정 41번)의 계산이에요. 화면과 상관없는 순수한 함수라 시험할 수 있어요(tests/life.test.mjs).
// 값은 모두 0~1이에요. energy(체력)는 1이 가득, sleepy(졸림)는 1이 몹시 졸림, hunger(배고픔)는 1이 많이 배고픔이에요.
// 벌은 없어요: 수치는 끝에서 멈추고, 끝에 닿으면 걸음이 조금 느려지기만 해요. 숫자는 src/layout.js의 LIFE에 있어요.

const clamp01 = (v) => Math.max(0, Math.min(1, v));
const HOUR = 3600, MIN = 60;

/** 처음 상태(또는 저장해 둔 값을 고쳐 읽은 상태) */
export function createLife(L, saved) {
  const ok = saved && ['energy', 'sleepy', 'hunger'].every((k) => Number.isFinite(saved[k]));
  const s = ok ? saved : L.start;
  return { energy: clamp01(s.energy), sleepy: clamp01(s.sleepy), hunger: clamp01(s.hunger), winded: !!(ok && saved.winded) };
}

/**
 * 화면을 보고 있는 동안 seconds초가 흘렀어요.
 * act: { rest: null | 'sit' | 'lie', moving, running, sprint } (lie는 침대에 누운 것이라 잠으로 쳐요)
 */
export function tick(state, L, seconds, act = {}) {
  if (!(seconds > 0)) return state;
  const asleep = act.rest === 'lie';
  // 졸림: 깨어 있으면 늘고, 자면 줄어요.
  state.sleepy = clamp01(state.sleepy + (asleep ? -seconds / (L.sleepHours * HOUR) : seconds / (L.awakeHours * HOUR)));
  // 배고픔: 늘 조금씩 늘고, 자는 동안은 더 천천히 늘어요.
  state.hunger = clamp01(state.hunger + (seconds / (L.hungerHours * HOUR)) * (asleep ? L.hungerSleepFactor : 1));
  // 체력: 움직이면 줄고, 쉬면 차요.
  const E = L.energy;
  let perSecond;
  if (act.sprint) perSecond = -1 / (E.sprintMin * MIN);
  else if (act.running) perSecond = -1 / (E.runMin * MIN);
  else if (act.moving) perSecond = -1 / (E.walkMin * MIN);
  else if (act.rest === 'lie') perSecond = 1 / (E.lieMin * MIN);
  else if (act.rest === 'sit') perSecond = 1 / (E.sitMin * MIN);
  else perSecond = 1 / (E.standMin * MIN);
  state.energy = clamp01(state.energy + perSecond * seconds);
  // 체력이 바닥나면 숨이 차서, runAgain까지 찰 때까지 달리지 못해요.
  if (state.energy <= 0) state.winded = true;
  else if (state.energy >= L.runAgain) state.winded = false;
  return state;
}

/**
 * 자리를 비운 동안(화면이 가려진 동안) seconds초가 흘렀어요. asleep: 침대에 누운 채 나갔는지.
 * 누운 채 나갔으면 그 시간만큼 잔 것이고, 아니면 깨어서 쉰 것이에요(체력만 차고 졸림은 늘어요).
 */
export function away(state, L, seconds, asleep) {
  if (!(seconds > 0)) return state;
  state.sleepy = clamp01(state.sleepy + (asleep ? -seconds / (L.sleepHours * HOUR) : seconds / (L.awakeHours * HOUR)));
  state.hunger = clamp01(state.hunger + (seconds / (L.hungerHours * HOUR)) * (asleep ? L.hungerSleepFactor : 1));
  state.energy = clamp01(state.energy + seconds / ((asleep ? L.energy.lieMin : L.energy.awayMin) * MIN));
  if (state.energy >= L.runAgain) state.winded = false;
  return state;
}

/** 먹어요. kind는 LIFE.food의 이름이에요. 배가 불러서 못 먹으면 false를 돌려줘요. */
export function eat(state, L, kind) {
  const amount = L.food[kind];
  if (!(amount > 0) || state.hunger < L.fullBelow) return false;
  state.hunger = clamp01(state.hunger - amount);
  return true;
}

/** 걸음이 느려지는 정도(1이면 그대로). 많이 배고프거나 몹시 졸리거나 체력이 바닥났을 때만 조금 느려져요. */
export function slowFactor(state, L) {
  return state.hunger >= 1 || state.sleepy >= 1 || state.winded ? L.slow : 1;
}

export const canRun = (state) => !state.winded;

/** 화면에 보여 줄 말과 막대 길이(막대는 모두 '좋을수록 길게'). bad는 눈여겨봐야 할 만큼 나쁜지예요. */
export function describe(state) {
  const pick = (v, words) => words[Math.min(words.length - 1, Math.floor(v * words.length))];
  return [
    { key: 'energy', name: '체력', level: state.energy, word: state.winded ? '숨이 참' : pick(1 - state.energy, ['기운참', '보통', '조금 지침', '지침']), bad: state.winded || state.energy < 0.25 },
    { key: 'sleepy', name: '졸림', level: 1 - state.sleepy, word: pick(state.sleepy, ['말똥말똥', '보통', '조금 졸림', '몹시 졸림']), bad: state.sleepy >= 0.75 },
    { key: 'hunger', name: '배고픔', level: 1 - state.hunger, word: pick(state.hunger, ['배부름', '보통', '조금 배고픔', '많이 배고픔']), bad: state.hunger >= 0.75 },
  ];
}
