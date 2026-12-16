// 난방과 냉방(2026-12-16, 3단계 3번).
// 보일러 조절기: 책상 방 북쪽 벽, 불 스위치 바로 위. 누르면 난방이 켜지고 꺼져요(화면에 「난방 22°C」가 켜져요).
// 벽걸이 에어컨: 책상 방 남쪽 벽, 창 동쪽 위. 누르면 켜지고(바람 날개가 열리고 초록 불), 다시 누르면 꺼져요.
// 손이 닿는 거리(PLAYER.reach)는 바닥에서 잰 거리라 높이 달린 에어컨도 아래에 서면 써져요.
// 자리와 크기는 src/layout.js의 CLIMATE, 상태 값은 climate.boiler.on·climate.ac.on이에요.
import { CanvasTexture, Group, Mesh, MeshBasicMaterial, MeshStandardMaterial, PlaneGeometry, SRGBColorSpace } from 'three';
import { box, cylinder } from '../world/util.js';
import { kstParts } from '../sun.js';
import { feelOf, seasonalOutside, shownTemp, stepRoomTemp } from '../life/roomTemp.js';

const STORE_KEY = 'room.climate.v1'; // 방 온도와 난방·냉방 켬(이 기기 안에만)

function drawScreen(c, { on, setC, now }) {
  const g = c.getContext('2d');
  g.fillStyle = on ? '#1d2a26' : '#151617';
  g.fillRect(0, 0, 128, 72);
  g.textBaseline = 'alphabetic';
  if (on) {
    g.fillStyle = '#ffb35c';
    g.font = 'bold 30px sans-serif';
    g.textAlign = 'right';
    g.fillText(`${setC}°C`, 120, 42);
    g.font = '15px sans-serif';
    g.textAlign = 'left';
    g.fillText('난방', 8, 22);
    g.fillRect(8, 48, 112, 2);
    g.font = '14px sans-serif';
    g.fillText(`지금 ${now}°`, 8, 66);
  } else {
    // 꺼져 있어도 지금 방 온도는 흐리게 보여요(실제 조절기처럼).
    g.fillStyle = '#8d9aa0';
    g.font = '14px sans-serif';
    g.textAlign = 'left';
    g.fillText('실내', 8, 22);
    g.font = 'bold 28px sans-serif';
    g.textAlign = 'right';
    g.fillText(`${now}°`, 120, 52);
  }
}

export function create(ctx) {
  const C = ctx.layout.CLIMATE;
  if (!C) return {};
  const mat = (n) => ctx.materials.get(n);
  const pw = mat('plasticWhite'), dark = mat('plasticDark');
  const root = new Group();
  root.name = '난방과 냉방';

  // ── 보일러 조절기(북쪽 벽 z = 0, 앞이 +z)
  const B = C.boiler;
  const boiler = new Group();
  boiler.name = '보일러 조절기';
  const bw = B.w / 2, bh = B.h / 2;
  box(boiler, B.x - bw, B.x + bw, B.y - bh, B.y + bh, 0, B.depth, pw, { r: 0.006 });
  const lcd = new Mesh(new PlaneGeometry(B.w * 0.68, B.h * 0.38), new MeshBasicMaterial({ toneMapped: false }));
  lcd.position.set(B.x, B.y + B.h * 0.16, B.depth + 0.0005);
  boiler.add(lcd);
  const btn = cylinder(boiler, 0.011, 0.011, 0.006, mat('lampFrame'), B.x, B.y - B.h * 0.28, B.depth + 0.002);
  btn.rotation.x = Math.PI / 2;
  const boilerKey = 'climate.boiler.on';
  const acKey = 'climate.ac.on';

  // ── 방 온도(점검 문제 6): 난방·냉방·열린 창·바깥 기온에 따라 실제 시간으로 바뀌어요. 값은 CLIMATE.room.
  // 시각을 바꿔 보는 중(?t=)과 화면 찍기에서는 기기에 적지 않아요.
  const R = { ...C.room, boilerSet: B.setC };
  const frozen = ctx.params?.capture === true || ctx.params?.time != null;
  const outside = () => {
    const live = ctx.weather?.temp;
    if (Number.isFinite(live)) return live;
    const p = kstParts(ctx.time.now());
    return seasonalOutside(p.month, p.hour + p.minute / 60);
  };
  const openWindows = () => (ctx.layout.WINDOWS ?? []).filter((w) => ctx.state.get(`window.${w.id}.open`)).length;
  const env = () => ({ out: outside(), boiler: !!ctx.state.get(boilerKey), ac: !!ctx.state.get(acKey), open: openWindows() });
  let temp = R.start;
  if (!frozen) {
    try {
      const saved = JSON.parse(localStorage.getItem(STORE_KEY) ?? 'null');
      if (saved && Number.isFinite(saved.temp)) {
        temp = saved.temp;
        if (saved.boiler) ctx.state.set(boilerKey, true);
        if (saved.ac) ctx.state.set(acKey, true);
        // 자리를 비운 동안에도 방은 식거나 데워져요(창은 닫힌 것으로 쳐요).
        const gone = Number.isFinite(saved.at) ? Math.max(0, (Date.now() - saved.at) / 1000) : 0;
        temp = stepRoomTemp(temp, R, gone, { ...env(), open: 0 });
      }
    } catch { /* 저장소를 쓸 수 없는 브라우저 */ }
  }
  const save = () => {
    if (frozen) return;
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify({ temp: +temp.toFixed(2), at: Date.now(), boiler: !!ctx.state.get(boilerKey), ac: !!ctx.state.get(acKey) }));
    } catch { /* 저장할 수 없으면 그냥 넘어가요 */ }
  };
  ctx.climate = {
    get temp() { return temp; },
    get outside() { return outside(); },
    describe: () => ({ temp, text: `${shownTemp(temp)}°C`, word: feelOf(temp, R), outside: `${Math.round(outside())}°C` }),
    set(v) { if (Number.isFinite(v)) temp = v; },
  };

  const canvas = document.createElement('canvas');
  canvas.width = 128; canvas.height = 72;
  const lcdTex = new CanvasTexture(canvas);
  lcdTex.colorSpace = SRGBColorSpace;
  lcd.material.map = lcdTex;
  let lcdKey = '';
  const applyBoiler = () => {
    const on = !!ctx.state.get(boilerKey), now = shownTemp(temp);
    const k = `${on}|${now}`;
    if (k === lcdKey) return;
    lcdKey = k;
    drawScreen(canvas, { on, setC: B.setC, now });
    lcdTex.needsUpdate = true;
    lcd.material.color.setScalar(on ? 1 : 0.75);
    lcd.material.needsUpdate = true;
  };
  applyBoiler();
  ctx.state.on(boilerKey, () => { applyBoiler(); save(); });
  ctx.interact.add(boiler, {
    id: 'boiler',
    label: () => (ctx.state.get(boilerKey) ? '난방 끄기' : '난방 켜기'),
    onUse: () => ctx.state.set(boilerKey, !ctx.state.get(boilerKey)),
  });
  root.add(boiler);

  // ── 벽걸이 에어컨(남쪽 벽 안쪽 면 z = A.wall, 앞이 −z)
  const A = C.ac;
  const ac = new Group();
  ac.name = '벽걸이 에어컨';
  const zf = A.wall - A.depth; // 앞면
  box(ac, A.x0, A.x1, A.y0 + 0.03, A.y1, zf, A.wall, pw, { r: 0.02 });
  // 아래쪽: 바람 나오는 곳(짙은 틈)을 감싸는 몸통 아래판
  box(ac, A.x0, A.x1, A.y0, A.y0 + 0.032, zf + 0.06, A.wall, pw, { r: 0.012 });
  box(ac, A.x0 + 0.05, A.x1 - 0.05, A.y0 + 0.004, A.y0 + 0.03, zf + 0.008, zf + 0.06, dark, { cast: false });
  // 윗면 바람 들어가는 살
  for (let x = A.x0 + 0.06; x < A.x1 - 0.05; x += 0.03) box(ac, x, x + 0.012, A.y1 - 0.001, A.y1 + 0.001, zf + 0.04, A.wall - 0.03, mat('lampFrame'), { cast: false });
  // 바람 날개: 앞 아래 모서리를 축으로 아래로 열려요
  const flapPivot = new Group();
  flapPivot.position.set(0, A.y0 + 0.03, zf + 0.002);
  const flap = new Group();
  box(flap, A.x0 + 0.045, A.x1 - 0.045, -0.004, 0.0, 0, 0.065, pw);
  flapPivot.add(flap);
  ac.add(flapPivot);
  // 켜짐 불
  const ledMat = new MeshStandardMaterial({ color: 0x223322, emissive: 0x000000, roughness: 0.4 });
  const led = cylinder(ac, 0.004, 0.004, 0.002, ledMat, A.x1 - 0.08, A.y0 + 0.065, zf - 0.001, { cast: false });
  led.rotation.x = Math.PI / 2;
  let flapT = ctx.state.get(acKey) ? 1 : 0;
  const applyAc = (on) => {
    ledMat.emissive.setHex(on ? 0x3bff7a : 0x000000);
    ledMat.emissiveIntensity = on ? 1.6 : 0;
  };
  applyAc(!!ctx.state.get(acKey));
  ctx.state.on(acKey, (v) => { applyAc(!!v); save(); });
  const setFlap = (t) => { flapPivot.rotation.x = -t * A.flapDeg * (Math.PI / 180); };
  setFlap(flapT);
  ctx.interact.add(ac, {
    id: 'aircon',
    label: () => (ctx.state.get(acKey) ? '에어컨 끄기' : '에어컨 켜기'),
    onUse: () => ctx.state.set(acKey, !ctx.state.get(acKey)),
  });
  root.add(ac);

  ctx.scene.add(root);
  let saveIn = R.saveEvery;
  if (typeof document !== 'undefined') document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') save(); });
  return {
    object3d: root,
    update(dt) {
      // 방 온도: 화면이 멈췄다 돌아와도 한 번에 너무 많이 가지 않게 dt는 그대로(프레임 시간), 비운 시간은 열 때 따로 셈해요.
      temp = stepRoomTemp(temp, R, dt, env());
      applyBoiler();
      saveIn -= dt;
      if (saveIn <= 0) { saveIn = R.saveEvery; save(); }
      const goal = ctx.state.get(acKey) ? 1 : 0;
      if (flapT === goal) return;
      flapT = goal > flapT ? Math.min(goal, flapT + dt / 1.2) : Math.max(goal, flapT - dt / 1.2);
      setFlap(flapT);
    },
  };
}
