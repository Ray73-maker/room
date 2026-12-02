// 밝은 나무 바닥의 무늬를 코드로 그려요. 한 장이 가로세로 2 m이고, 널 한 장의 폭은 12.5 cm예요.
import { CanvasTexture, RepeatWrapping, SRGBColorSpace } from 'three';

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
