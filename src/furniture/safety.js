// 안전 용품(2026-12-16, 3단계 5번). 자리와 크기는 src/layout.js의 SAFETY예요.
// - 방마다 천장의 화재 감지기(흰 원반, 빨간 불).
// - 현관 옆(신발장과 문 사이 구석) 바닥의 소화기: 빨간 몸통, 손잡이, 압력계, 호스.
// - 책장 위의 구급함: 흰 상자에 초록 십자.
import { Group, MeshStandardMaterial } from 'three';
import { box, cylinder } from '../world/util.js';

export function create(ctx) {
  const S = ctx.layout.SAFETY;
  if (!S) return {};
  const mat = (n) => ctx.materials.get(n);
  const pw = mat('plasticWhite'), dark = mat('plasticDark');
  const g = new Group();
  g.name = '안전 용품';
  const H = ctx.layout.CEILING_H;

  // ── 화재 감지기
  const ledRed = new MeshStandardMaterial({ color: 0x551111, emissive: 0xff3020, emissiveIntensity: 1.2 });
  for (const d of S.detectors) {
    cylinder(g, 0.062, 0.058, 0.012, pw, d.x, H - 0.006, d.z, { segments: 32, cast: false });
    cylinder(g, 0.046, 0.038, 0.028, pw, d.x, H - 0.026, d.z, { segments: 32, cast: false });
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      box(g, d.x + Math.cos(a) * 0.048 - 0.004, d.x + Math.cos(a) * 0.048 + 0.004, H - 0.03, H - 0.013, d.z + Math.sin(a) * 0.048 - 0.004, d.z + Math.sin(a) * 0.048 + 0.004, mat('lampFrame'), { cast: false });
    }
    cylinder(g, 0.004, 0.004, 0.003, ledRed, d.x + 0.02, H - 0.041, d.z, { cast: false });
  }

  // ── 소화기
  const X = S.extinguisher;
  const red = new MeshStandardMaterial({ color: 0xc2251d, roughness: 0.32, metalness: 0.25 });
  const body = X.h * 0.74;
  cylinder(g, X.r, X.r, body, red, X.x, body / 2 + 0.01, X.z, { segments: 28 });
  cylinder(g, X.r * 1.04, X.r * 1.04, 0.012, dark, X.x, 0.006, X.z, { segments: 28 });
  cylinder(g, X.r * 0.55, X.r, 0.05, red, X.x, body + 0.035, X.z, { segments: 28 });
  cylinder(g, 0.016, 0.02, 0.04, mat('chrome'), X.x, body + 0.08, X.z);
  box(g, X.x - 0.012, X.x + 0.07, X.h - 0.03, X.h - 0.015, X.z - 0.012, X.z + 0.012, dark, { r: 0.005 });
  box(g, X.x - 0.012, X.x + 0.06, X.h - 0.065, X.h - 0.052, X.z - 0.01, X.z + 0.01, dark, { r: 0.004 });
  cylinder(g, 0.014, 0.014, 0.008, pw, X.x, body + 0.085, X.z + 0.022).rotation.x = Math.PI / 2;
  // 호스: 옆으로 나와 몸통을 따라 내려가요
  box(g, X.x - X.r - 0.012, X.x - 0.01, body + 0.07, body + 0.085, X.z - 0.007, X.z + 0.007, dark, { r: 0.006 });
  box(g, X.x - X.r - 0.014, X.x - X.r, body * 0.35, body + 0.08, X.z - 0.007, X.z + 0.007, dark, { r: 0.006 });
  // 흰 딱지(글씨 자리)
  box(g, X.x - 0.035, X.x + 0.035, body * 0.38, body * 0.66, X.z + X.r - 0.004, X.z + X.r + 0.001, pw, { cast: false });

  // ── 구급함
  const K = S.firstAid;
  const green = new MeshStandardMaterial({ color: 0x1f9d57, roughness: 0.5 });
  box(g, K.x - K.d / 2, K.x + K.d / 2, K.y, K.y + K.h, K.z - K.w / 2, K.z + K.w / 2, pw, { r: 0.012 });
  const fx = K.x + K.d / 2; // 방 쪽을 보는 면(−x 쪽이 방이면 아래에서 뒤집어요)
  const face = K.face < 0 ? K.x - K.d / 2 - 0.001 : fx;
  const cy = K.y + K.h / 2, arm = K.h * 0.3, th = K.h * 0.1;
  box(g, face, face + 0.001, cy - arm, cy + arm, K.z - th, K.z + th, green, { cast: false });
  box(g, face, face + 0.001, cy - th, cy + th, K.z - arm, K.z + arm, green, { cast: false });
  box(g, K.x - 0.012, K.x + 0.012, K.y + K.h, K.y + K.h + 0.012, K.z - 0.05, K.z + 0.05, dark, { r: 0.005 });

  ctx.scene.add(g);
  return { object3d: g };
}
