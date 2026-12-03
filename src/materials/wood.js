// 밝은 나무 바닥의 무늬를 코드로 그려요. 한 장이 가로세로 2 m이고, 널 한 장의 폭은 12.5 cm예요.
import { CanvasTexture, RepeatWrapping, SRGBColorSpace } from 'three';

/**
 * 바닥에 쓰는 무늬 세 장을 같은 널 배치로 그려요.
 * map: 색, bump: 이음매의 골과 나뭇결(밝을수록 높음), roughness: 윤기(밝을수록 거칢)
 */
export function woodFloorMaps() {
  const make = () => {
    const c = document.createElement('canvas');
    c.width = c.height = 1024;
    return c;
  };
  const cc = make(), cb = make(), cr = make();
  const g = cc.getContext('2d'), gb = cb.getContext('2d'), gr = cr.getContext('2d');
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const pw = 64;
  gb.fillStyle = '#b4b4b4';
  gb.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 16; i++) {
    let y = -rnd() * 400;
    while (y < 1024) {
      const len = 420 + rnd() * 260;
      g.fillStyle = `hsl(${33 + rnd() * 4} ${30 + rnd() * 7}% ${71 + rnd() * 6}%)`;
      g.fillRect(i * pw, y, pw, len);
      const h = 170 + rnd() * 20, r = 100 + rnd() * 36; // 널마다 높이와 윤기가 조금 달라요
      gb.fillStyle = `rgb(${h},${h},${h})`;
      gb.fillRect(i * pw, y, pw, len);
      gr.fillStyle = `rgb(${r},${r},${r})`;
      gr.fillRect(i * pw, y, pw, len);
      for (let k = 0; k < 16; k++) {
        const x = i * pw + rnd() * pw, w = 1 + rnd() * 2, a = 0.02 + rnd() * 0.03;
        g.fillStyle = `rgba(120,80,40,${a})`;
        g.fillRect(x, y, w, len);
        gb.fillStyle = `rgba(0,0,0,${a * 2.2})`;
        gb.fillRect(x, y, w, len);
      }
      g.fillStyle = 'rgba(70,45,20,0.28)';
      g.fillRect(i * pw, y + len - 1.5, pw, 1.5);
      gb.fillStyle = 'rgb(40,40,40)';
      gb.fillRect(i * pw, y + len - 2, pw, 2.5);
      gr.fillStyle = 'rgb(215,215,215)';
      gr.fillRect(i * pw, y + len - 2, pw, 2.5);
      y += len;
    }
    g.fillStyle = 'rgba(70,45,20,0.24)';
    g.fillRect(i * pw, 0, 1.3, 1024);
    gb.fillStyle = 'rgb(40,40,40)';
    gb.fillRect(i * pw - 0.8, 0, 2.2, 1024);
    gr.fillStyle = 'rgb(215,215,215)';
    gr.fillRect(i * pw - 0.8, 0, 2.2, 1024);
  }
  const tex = (canvas, color) => {
    const t = new CanvasTexture(canvas);
    t.wrapS = t.wrapT = RepeatWrapping;
    if (color) t.colorSpace = SRGBColorSpace;
    t.anisotropy = 8;
    return t;
  };
  return { map: tex(cc, true), bump: tex(cb, false), roughness: tex(cr, false) };
}

export function woodFloorTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 1024;
  const g = c.getContext('2d');
  let seed = 7;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const pw = 64;
  for (let i = 0; i < 16; i++) {
    let y = -rnd() * 400;
    while (y < 1024) {
      const len = 420 + rnd() * 260;
      g.fillStyle = `hsl(${33 + rnd() * 4} ${30 + rnd() * 7}% ${71 + rnd() * 6}%)`;
      g.fillRect(i * pw, y, pw, len);
      for (let k = 0; k < 16; k++) {
        g.fillStyle = `rgba(120,80,40,${0.02 + rnd() * 0.03})`;
        g.fillRect(i * pw + rnd() * pw, y, 1 + rnd() * 2, len);
      }
      g.fillStyle = 'rgba(70,45,20,0.28)';
      g.fillRect(i * pw, y + len - 1.5, pw, 1.5);
      y += len;
    }
    g.fillStyle = 'rgba(70,45,20,0.24)';
    g.fillRect(i * pw, 0, 1.3, 1024);
  }
  const t = new CanvasTexture(c);
  t.wrapS = t.wrapT = RepeatWrapping;
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}
