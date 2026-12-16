// 건물에 붙어 있는 것들: 천장 등, 벽 스위치, 콘센트.
import { Group } from 'three';
import { box, cylinder } from './util.js';

// 켠 천장 등 판의 밝기. 1.6이면 아이패드에서 하얀 덩어리로 크게 번져서 낮췄어요(2026-12-13).
// 화면에서 1을 넘으면 빛 번짐이 생기는데, 등을 켠 방의 노출(0.4~0.8)에서 1을 넘지 않는 값이에요.
const CEILING_PANEL_GLOW = 1.15;
const PANEL_FRAME = 0.015; // 천장 등 테의 폭(m)
const OFF_PANEL_SHADE = 0.93; // 꺼진 등 판의 밝기(천장보다 조금 어둡게)

export function create(ctx) {
  const L = ctx.layout;
  const H = L.CEILING_H;
  const group = new Group();
  group.name = '등과 스위치';

  // 천장 등: 켜면 판이 밝게 빛나요. (빛 자체는 src/lighting 에서 만들어요)
  for (const def of L.LIGHTS.filter((x) => x.kind === 'ceiling')) {
    const s = def.size / 2;
    const material = ctx.materials.clone('ledDiffuser');
    const lit = material.color.clone();
    // 빛나지 않는 흰 테(폭 1.5 cm, 높이 4 cm)를 두르고, 빛나는 판은 그 안쪽에 얇게 넣어요.
    const frame = ctx.materials.get('lampFrame');
    const t = PANEL_FRAME, low = H - 0.04;
    box(group, def.x - s, def.x + s, low, H - 0.001, def.z - s, def.z - s + t, frame, { cast: false });
    box(group, def.x - s, def.x + s, low, H - 0.001, def.z + s - t, def.z + s, frame, { cast: false });
    box(group, def.x - s, def.x - s + t, low, H - 0.001, def.z - s + t, def.z + s - t, frame, { cast: false });
    box(group, def.x + s - t, def.x + s, low, H - 0.001, def.z - s + t, def.z + s - t, frame, { cast: false });
    box(group, def.x - s + t, def.x + s - t, H - 0.032, H - 0.002, def.z - s + t, def.z + s - t, material, { cast: false, name: def.name });
    // 꺼져 있으면 판을 천장보다 조금 어둡게 해서, 낮에도 등이 어디 있는지 보여요.
    const apply = (on) => {
      material.emissiveIntensity = on ? CEILING_PANEL_GLOW : 0;
      material.color.copy(lit);
      if (!on) material.color.multiplyScalar(OFF_PANEL_SHADE);
    };
    apply(ctx.state.get(`light.${def.id}.on`));
    ctx.state.on(`light.${def.id}.on`, apply);
  }

  // 스위치: 누르면 불을 켜고 꺼요.
  for (const sw of L.SWITCHES) {
    const node = new Group();
    node.name = '스위치';
    node.position.set(sw.x, sw.y, sw.z);
    node.rotation.y = Math.atan2(sw.face[0], sw.face[2]); // 판의 앞면(+z)이 방 안을 보게 돌려요
    group.add(node);
    box(node, -0.035, 0.035, -0.06, 0.06, 0, 0.008, ctx.materials.get('switchPlate'), { cast: false, moving: true, r: 0.003 });
    // 한국 집에 흔한 넓적한 누름판이에요. 아래의 주황 표시등 자리는 비워 둬요.
    const rocker = box(node, -0.028, 0.028, -0.037, 0.037, 0.006, 0.014, ctx.materials.get('plasticWhite'), { cast: false, moving: true, r: 0.002 });
    // 위치 표시등: 실제 스위치처럼, 등이 꺼져 있을 때만 작은 불빛이 켜져요(불 꺼진 밤에 스위치를 찾는 표시).
    const led = ctx.materials.clone('switchLed');
    box(node, -0.004, 0.004, -0.05, -0.04, 0.008, 0.0095, led, { cast: false, moving: true });
    const key = sw.key ?? `light.${sw.light}.on`; // key가 있으면 그 상태 값을 바로 켜고 꺼요(화장실 불)
    const what = sw.label ?? '불';
    const apply = (on) => { rocker.rotation.x = on ? -0.14 : 0.14; led.emissiveIntensity = on ? 0 : 0.7; };
    apply(ctx.state.get(key));
    ctx.state.on(key, apply);
    ctx.interact.add(node, {
      id: sw.id,
      label: () => (ctx.state.get(key) ? `${what} 끄기` : `${what} 켜기`),
      // 반사광은 basic.js가 등이 켜지고 꺼지는 것을 보고 처음부터 다시 계산해요.
    onUse: () => ctx.state.set(key, !ctx.state.get(key)),
    });
  }

  // 콘센트
  for (const o of L.OUTLETS) {
    const node = new Group();
    node.name = '콘센트';
    node.position.set(o.x, o.y, o.z);
    node.rotation.y = Math.atan2(o.face[0], o.face[2]);
    group.add(node);
    box(node, -0.035, 0.035, -0.06, 0.06, 0, 0.008, ctx.materials.get('switchPlate'), { cast: false, moving: true, r: 0.003 });
    // 한국 콘센트: 오목한 둥근 자리 둘레에 짙은 고리, 가운데에 둥근 핀 구멍 두 개
    const socket = (r, h, z, mat, x = 0, y = 0) => {
      const c = cylinder(node, r, r, h, mat, x, y, z, { cast: false, moving: true, segments: 24 });
      c.rotation.x = Math.PI / 2;
    };
    for (const y of [-0.026, 0.026]) {
      socket(0.019, 0.002, 0.0085, ctx.materials.get('gasket'), 0, y);
      socket(0.0165, 0.002, 0.0089, ctx.materials.get('plasticWhite'), 0, y);
      for (const x of [-0.0095, 0.0095]) socket(0.0025, 0.0012, 0.0097, ctx.materials.get('plasticDark'), x, y);
    }
  }

  return { object3d: group };
}
