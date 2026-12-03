// 이름표가 붙은 값들을 모아 두는 곳이에요. 값이 바뀌면 듣고 있던 쪽에 알려 줘요.
//
//   state.get('light.desk-ceiling.on')
//   state.set('door.between.open', false)      값이 실제로 바뀔 때만 알려요
//   const off = state.on('light.*', (value, key) => { ... })   별표(*)로 끝나면 그 말로 시작하는 이름 전부

export function createState(initial = {}) {
  const values = new Map(Object.entries(initial));
  const exact = new Map(); // 이름 → 듣는 함수들
  const prefixes = []; // { prefix, fn }

  function notify(key, value) {
    const fns = exact.get(key);
    // 듣는 도중에 구독이 바뀌어도 안전하게 복사본을 돌아요.
    if (fns) for (const fn of [...fns]) fn(value, key);
    for (const entry of [...prefixes]) {
      if (key.startsWith(entry.prefix)) entry.fn(value, key);
    }
  }

  return {
    get(key) {
      return values.get(key);
    },

    has(key) {
      return values.has(key);
    },

    set(key, value) {
      if (values.has(key) && Object.is(values.get(key), value)) return false;
      values.set(key, value);
      notify(key, value);
      return true;
    },

    /** 듣기를 시작해요. 돌려받은 함수를 부르면 그만 들어요. */
    on(keyOrPrefix, fn) {
      if (keyOrPrefix.endsWith('*')) {
        const entry = { prefix: keyOrPrefix.slice(0, -1), fn };
        prefixes.push(entry);
        return () => {
          const i = prefixes.indexOf(entry);
          if (i >= 0) prefixes.splice(i, 1);
        };
      }
      let fns = exact.get(keyOrPrefix);
      if (!fns) exact.set(keyOrPrefix, (fns = new Set()));
      fns.add(fn);
      return () => fns.delete(fn);
    },

    /** 그 말로 시작하는 이름들 (진단 화면용) */
    keys(prefix = '') {
      return [...values.keys()].filter((k) => k.startsWith(prefix));
    },
  };
}

/** 해 고도가 이 값보다 낮으면 불을 켠 채로 시작해요. */
export const LIGHTS_ON_BELOW_DEG = 3;

/**
 * layout과 주소 값에서 처음 상태를 만들어요.
 * @param {object} layout src/layout.js
 * @param {object} params parseParams의 결과
 * @param {number} sunElevationDeg 시작할 때의 해 고도(도)
 */
export function initialState(layout, params = {}, sunElevationDeg = 90) {
  const values = {};

  for (const door of layout.DOORS) {
    let open = !!door.open;
    // 주소의 door 값은 두 방 사이 문(바깥벽이 아닌 벽에 달린 문)에만 적용해요.
    const wall = layout.WALLS.find((w) => w.id === door.wall);
    if (params.door && wall && !wall.exterior && !door.locked) open = params.door === 'open';
    values[`door.${door.id}.open`] = open;
    values[`door.${door.id}.locked`] = !!door.locked;
    values[`door.${door.id}.t`] = open ? 1 : 0;
  }

  // 해가 낮게(약 3° 아래) 있으면 불을 켜고 시작해요. 주소의 lights 값이 있으면 그 값을 따라요.
  const dark = sunElevationDeg < LIGHTS_ON_BELOW_DEG;
  const lightsOn = params.lights ? params.lights === 'on' : dark;
  for (const light of layout.LIGHTS) {
    values[`light.${light.id}.on`] = lightsOn;
  }

  for (const win of layout.WINDOWS) {
    if (!win.blind) continue;
    // 주소의 blinds 값이 있으면 그 자리에서 시작해요.
    const asked = { open: 1, half: 0.5, closed: 0 }[params.blinds];
    values[`blind.${win.id}.raised`] = asked ?? win.blind.raised;
    values[`blind.${win.id}.tiltDeg`] = win.blind.tiltDeg;
  }

  return values;
}
