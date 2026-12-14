// 길(OUTSIDE.roads): 아직 포장하지 않은 흙길이에요(2026-12-14, 사용자가 여의도 지도에 그림).
// 길은 따로 판을 깔지 않고 땅 색에 칠해요. 멀리서 땅과 겹쳐 깜빡이지 않고, 땅의 빛과 공기 원근을 그대로 받아요.
// 길 가운데에서 잰 거리를 한 장의 무늬(2 m 칸)에 담아 두고, 땅 셰이더가 그 거리로 흙, 바퀴 자국, 가운데 풀을 그려요.
import { ClampToEdgeWrapping, DataTexture, LinearFilter, LinearMipmapLinearFilter, RedFormat, UnsignedByteType, Vector2 } from 'three';
import { toLocal } from './terrain.js';

/** 길 가운데 선들. 점은 장면 좌표 [x, z]예요(방이 원점, 땅을 옮긴 만큼 뺐어요). */
export function roadLines(O, site, shift = { x: 0, z: 0 }) {
  const R = O.roads;
  if (!R) return [];
  const conv = ([lat, lon]) => {
    const p = toLocal(site, lat, lon);
    return [p.x - shift.x, p.z - shift.z];
  };
  const lines = R.paths.map(([name, closed, pts]) => {
    const l = pts.map(conv);
    if (closed) l.push(l[0]);
    return { name, pts: l };
  });
  for (const [name, lat, lon, r] of R.circles ?? []) {
    const [cx, cz] = conv([lat, lon]);
    const n = Math.max(24, Math.ceil((2 * Math.PI * r) / 8));
    const l = [];
    for (let k = 0; k <= n; k++) {
      const a = (k / n) * Math.PI * 2;
      l.push([cx + Math.cos(a) * r, cz + Math.sin(a) * r]);
    }
    lines.push({ name, pts: l });
  }
  return lines;
}

/** 길 거리 무늬: 칸마다 (1 - 길 가운데까지 거리 / reach)를 0~255로 담아요. 길이 없으면 null이에요. */
export function createRoadMask(lines, width, res = 2) {
  if (!lines.length) return null;
  const reach = width / 2 + 1; // 길섶 1 m까지 담아요
  let x0 = Infinity, z0 = Infinity, x1 = -Infinity, z1 = -Infinity;
  for (const { pts } of lines) for (const [x, z] of pts) {
    x0 = Math.min(x0, x); x1 = Math.max(x1, x); z0 = Math.min(z0, z); z1 = Math.max(z1, z);
  }
  x0 -= reach + res; z0 -= reach + res; x1 += reach + res; z1 += reach + res;
  const W = Math.ceil((x1 - x0) / res) + 1, H = Math.ceil((z1 - z0) / res) + 1;
  const dist = new Float32Array(W * H).fill(reach);
  for (const { pts } of lines) {
    for (let k = 1; k < pts.length; k++) {
      const [ax, az] = pts[k - 1], [bx, bz] = pts[k];
      const ex = bx - ax, ez = bz - az, ee = ex * ex + ez * ez || 1;
      const i0 = Math.max(0, Math.floor((Math.min(ax, bx) - reach - x0) / res));
      const i1 = Math.min(W - 1, Math.ceil((Math.max(ax, bx) + reach - x0) / res));
      const j0 = Math.max(0, Math.floor((Math.min(az, bz) - reach - z0) / res));
      const j1 = Math.min(H - 1, Math.ceil((Math.max(az, bz) + reach - z0) / res));
      for (let j = j0; j <= j1; j++) {
        const z = z0 + j * res;
        for (let i = i0; i <= i1; i++) {
          const x = x0 + i * res;
          const t = Math.max(0, Math.min(1, ((x - ax) * ex + (z - az) * ez) / ee));
          const d = Math.hypot(x - ax - ex * t, z - az - ez * t);
          const at = j * W + i;
          if (d < dist[at]) dist[at] = d;
        }
      }
    }
  }
  const data = new Uint8Array(W * H);
  for (let i = 0; i < data.length; i++) data[i] = Math.round(255 * (1 - dist[i] / reach));
  const texture = new DataTexture(data, W, H, RedFormat, UnsignedByteType);
  texture.wrapS = texture.wrapT = ClampToEdgeWrapping;
  texture.magFilter = LinearFilter;
  texture.minFilter = LinearMipmapLinearFilter;
  texture.generateMipmaps = true;
  texture.needsUpdate = true;
  // 칸 가운데가 무늬 칸 가운데에 오게, 시작점을 반 칸 당겨요.
  return { texture, min: new Vector2(x0 - res / 2, z0 - res / 2), size: new Vector2(W * res, H * res), reach, half: width / 2 };
}
