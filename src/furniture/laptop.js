// 책상 위 노트북. 사용자가 고름(2026-12-13): 반쯤 연 채 꺼져 있어요. 자판이 의자(남쪽) 쪽이에요.
// 2026-12-15 사용자 요청 「노트북 쓸래요」: 손이 닿는 거리(PLAYER.reach)에서 누르면 켜지고, 켜진 노트북을 누르면 화면이 크게 떠서
// 써요(src/ui/laptop.js). 화면 그림은 코드로 그려요. 의자에 앉아 쓰면 두 손이 자판에 올라가요(src/character/self.js).
import { CanvasTexture, Group, MathUtils, Mesh, MeshStandardMaterial, PlaneGeometry, SRGBColorSpace, Vector3 } from 'three';
import { box } from '../world/util.js';
import { createLaptopStore } from '../ui/laptopStore.js';
import { createLaptopUI, paintScreen } from '../ui/laptop.js';
import { deviceStorage } from './bookNotes.js';

export function create(ctx) {
  const L = ctx.layout;
  const p = L.FURNITURE.laptop;
  if (!p) return null;
  const shell = ctx.materials.get('laptopBody');
  const dark = ctx.materials.get('laptopKeys');
  const pad = ctx.materials.clone('laptopBody');
  pad.color.multiplyScalar(0.9);
  const g = new Group();
  g.name = p.name;
  g.position.set(p.x, L.FURNITURE.desk.h, p.z);
  const hw = p.w / 2, hd = p.d / 2, base = 0.015;
  // 몸체, 자판(경첩 쪽), 터치패드(앞쪽)
  box(g, -hw, hw, 0, base, -hd, hd, shell, { r: 0.004 });
  box(g, -hw + 0.02, hw - 0.02, base, base + 0.0012, -hd + 0.015, -hd + 0.115, dark, { cast: false });
  box(g, -0.055, 0.055, base, base + 0.0006, -hd + 0.13, hd - 0.012, pad, { cast: false });
  // 화면: 뒤쪽 끝의 경첩에서 열려요. 안쪽 면이 검은 테두리와 꺼진 화면이에요.
  const lid = new Group();
  lid.position.set(0, base, -hd);
  lid.rotation.x = -MathUtils.degToRad(p.openDeg);
  g.add(lid);
  box(lid, -hw, hw, 0.001, 0.006, 0, p.d, shell, { r: 0.003 });
  box(lid, -hw + 0.002, hw - 0.002, 0, 0.001, 0.002, p.d - 0.002, dark, { cast: false });
  box(lid, -hw + 0.012, hw - 0.012, -0.0004, 0, 0.014, p.d - 0.01, ctx.materials.get('laptopScreen'), { cast: false });

  // 켜진 화면: 꺼진 화면 바로 앞에 붙인 판에 코드로 그린 바탕화면을 비춰요(빛을 내요).
  const sw = p.w - 0.024, sh = p.d - 0.024;
  const canvas = document.createElement('canvas');
  canvas.width = p.screenPx;
  canvas.height = Math.round((p.screenPx * sh) / sw);
  const tex = new CanvasTexture(canvas);
  tex.colorSpace = SRGBColorSpace;
  tex.anisotropy = 4;
  const glowMat = new MeshStandardMaterial({ color: 0x000000, roughness: 0.25, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: p.screenGlow });
  const display = new Mesh(new PlaneGeometry(sw, sh), glowMat);
  display.name = '노트북 화면';
  display.rotation.x = Math.PI / 2; // 판의 앞면이 뚜껑 안쪽(-y)을 보고, 그림의 위쪽이 뚜껑 끝(+z)으로 가요.
  display.position.set(0, -0.0007, 0.014 + (p.d - 0.024) / 2);
  display.visible = false;
  lid.add(display);

  const store = createLaptopStore(deviceStorage());
  let on = false, dirty = true, timer = 0;
  const g2 = canvas.getContext('2d');
  function paint() {
    dirty = false;
    if (!on || !ui) return;
    paintScreen(g2, canvas.width, canvas.height, ui.screenInfo());
    glowMat.emissiveIntensity = p.screenGlow * Math.max(0.4, Math.min(1, store.settings().bright));
    tex.needsUpdate = true;
  }
  const repaint = () => {
    if (dirty) return;
    dirty = true;
    requestAnimationFrame(paint);
  };
  function setPower(v) {
    on = !!v;
    display.visible = on;
    clearInterval(timer);
    if (on) {
      dirty = false;
      paint();
      timer = setInterval(paint, 20000); // 아래 줄 시계
    } else ui?.close();
  }
  // 의자에 앉아 노트북 앞에서 화면을 띄우면, 실제처럼 의자를 책상 쪽으로 당겨 앉아요(자판에 손이 닿게). 다 쓰면 원래 자리로 물러나요.
  let seatBack = null;
  const homeAt = () => ({ x: p.x, z: p.z - hd + p.homeRow + p.typeDist });
  const ui = createLaptopUI(ctx, {
    store,
    onChange: repaint,
    onPowerOff: () => setPower(false),
    onOpen() {
      const pl = ctx.player;
      if (pl?.resting !== 'sit') return;
      const at = homeAt(), now = pl.getPose();
      if (Math.hypot(now.x - at.x, now.z - at.z) > p.pullFrom) return;
      seatBack = pl.seatTo?.(at.x, at.z) ?? null;
    },
    onClose() {
      if (seatBack && ctx.player?.resting === 'sit') ctx.player.seatTo(seatBack.x, seatBack.z);
      seatBack = null;
    },
  });

  ctx.interact?.add(g, {
    id: 'laptop',
    label: () => (on ? '노트북 쓰기' : '노트북 켜기'),
    onUse: () => {
      if (!on) setPower(true);
      else ui?.open();
    },
  });

  // 자판 위 두 손 자리(왼손·오른손 둘째 줄 가운데쯤). 화면을 쓰는 동안만 알려 줘요.
  const keyAxis = new Vector3(1, 0, 0), keyFwd = new Vector3(0, 0, -1);
  const keys = [new Vector3(), new Vector3()].map((pos) => ({ pos, axis: keyAxis }));
  const homeZ = -hd + p.homeRow, keyY = base + 0.004;
  const api = {
    get on() { return on; },
    setPower,
    ui,
    store,
    /** 쓰는 중이면 { list: [{ pos, axis }], fwd } (월드 좌표), 아니면 null */
    keys() {
      if (!on || !ui?.typing) return null;
      g.updateWorldMatrix(true, false);
      g.localToWorld(keys[0].pos.set(p.handGap / 2, keyY, homeZ));
      g.localToWorld(keys[1].pos.set(-p.handGap / 2, keyY, homeZ));
      return { list: keys, fwd: keyFwd };
    },
    state: () => ({ on, ui: ui?.debug() ?? null, docs: store.allDocs().length, files: store.files().length }),
  };
  ctx.laptop = api;
  return { object3d: g };
}
