// 나무를 코드로 키워요: 줄기에서 가지가 갈라지고, 가지 끝에 잎 뭉치·잔가지·솔잎·버들가지 판을 달아요.
// 잎 모양 그림(그림 묶음)도 캔버스에 코드로 그려요. 사진이나 모형 파일은 쓰지 않아요.
// 만든 모양은 여러 그루가 함께 써요(src/outside/trees.js에서 자리·크기·방향만 바꿔 그려요).
import { BufferGeometry, CanvasTexture, Float32BufferAttribute, SRGBColorSpace, Vector3 } from 'three';

function rng(seed) {
  let s = (seed * 2654435761) >>> 0 || 1;
  return () => {
    s ^= s << 13; s >>>= 0;
    s ^= s >>> 17;
    s ^= s << 5; s >>>= 0;
    return s / 4294967296;
  };
}

// 종류별 생김새. 길이는 미터예요.
export const TREE_KINDS = {
  // 둥글고 넓은 갓의 활엽수(참나무·느릅나무 같은 들판의 나무)
  broad: { trunk: 3.0, radius: 0.27, depth: 3, kids: [3, 4], spread: 40, ratio: 0.72, up: 0.22, bend: 0.18, leaf: 2, leafSize: 1.9, twig: 1, twigSize: 2.4, bark: [0.33, 0.29, 0.25] },
  // 위로 퍼지는 부채꼴(느티나무 같은 나무)
  vase: { trunk: 2.4, radius: 0.3, depth: 3, kids: [3, 4], spread: 30, ratio: 0.74, up: 0.38, bend: 0.14, leaf: 2, leafSize: 1.8, twig: 1, twigSize: 2.3, bark: [0.36, 0.33, 0.29] },
  // 소나무(한국 소나무): 붉은 줄기가 S자로 굽고, 가운데 높이부터 층층이 뻗은 가지 끝에 구름 같은 솔잎 뭉치가 달려요.
  pine: { trunk: 7.2, radius: 0.24, pine: true, bark: [0.45, 0.27, 0.18] },
  // 오리나무: 곧은 줄기에 좁고 둥근 갓, 검은 회색 껍질
  alder: { trunk: 3.6, radius: 0.24, depth: 3, kids: [3, 3], spread: 30, ratio: 0.66, up: 0.34, bend: 0.14, leaf: 2, leafSize: 1.6, twig: 1, twigSize: 2.0, bark: [0.3, 0.28, 0.26] },
  // 단풍나무: 낮게 갈라져 옆으로 퍼지는 작은 나무, 매끈한 회색 껍질
  maple: { trunk: 2.0, radius: 0.2, depth: 3, kids: [3, 4], spread: 44, ratio: 0.7, up: 0.2, bend: 0.2, leaf: 2, leafSize: 1.5, twig: 1, twigSize: 2.0, bark: [0.4, 0.38, 0.34] },
  // 산벚나무: 옆으로 넓게 퍼진 갓, 붉은 갈색 껍질
  cherry: { trunk: 2.6, radius: 0.25, depth: 3, kids: [3, 4], spread: 46, ratio: 0.72, up: 0.18, bend: 0.2, leaf: 2, leafSize: 1.7, twig: 1, twigSize: 2.2, bark: [0.36, 0.26, 0.24] },
  // 버드나무: 짧고 굵은 줄기에서 가지가 솟고, 끝에서 가는 가지가 길게 늘어져요.
  willow: { trunk: 2.6, radius: 0.34, depth: 3, kids: [3, 4], spread: 38, ratio: 0.7, up: 0.3, bend: 0.22, willow: true, bark: [0.34, 0.31, 0.26] },
};

const up = new Vector3(0, 1, 0);

/** 한 그루의 모양을 만들어요. { bark: 줄기·가지, cards: 잎 판 } */
export function buildTree(kindName, seed) {
  const K = TREE_KINDS[kindName];
  const r = rng(seed + kindName.length * 101);
  const bark = { pos: [], nor: [], col: [] };
  const cards = { pos: [], nor: [], uv: [], card: [] };
  const tips = [];

  const tmpA = new Vector3(), tmpB = new Vector3(), side = new Vector3(), fwd = new Vector3();
  /** a에서 b까지 가늘어지는 원기둥(옆면만) */
  function tube(a, b, ra, rb, sides, shade) {
    fwd.subVectors(b, a).normalize();
    side.copy(Math.abs(fwd.y) < 0.9 ? up : tmpA.set(1, 0, 0)).cross(fwd).normalize();
    const other = tmpB.copy(fwd).cross(side).normalize();
    const ring = (c, rad, k) => {
      const a0 = (k / sides) * Math.PI * 2;
      const nx = side.x * Math.cos(a0) + other.x * Math.sin(a0);
      const ny = side.y * Math.cos(a0) + other.y * Math.sin(a0);
      const nz = side.z * Math.cos(a0) + other.z * Math.sin(a0);
      return [c.x + nx * rad, c.y + ny * rad, c.z + nz * rad, nx, ny, nz];
    };
    for (let k = 0; k < sides; k++) {
      const p0 = ring(a, ra, k), p1 = ring(a, ra, k + 1), q0 = ring(b, rb, k), q1 = ring(b, rb, k + 1);
      for (const v of [p0, q0, p1, p1, q0, q1]) {
        bark.pos.push(v[0], v[1], v[2]);
        bark.nor.push(v[3], v[4], v[5]);
        bark.col.push(K.bark[0] * shade, K.bark[1] * shade, K.bark[2] * shade);
      }
    }
  }

  /** 판 하나: 가운데 c, 크기 w×h, 두 방향 ax(가로), ay(세로), 그림 칸(cell), 종류 */
  function card(c, w, h, ax, ay, cell, kind, sway) {
    const cu = (cell % 2) * 0.5, cv = cell < 2 ? 0.5 : 0;
    const seedV = r();
    const corners = [[-0.5, -0.5, 0, 0], [0.5, -0.5, 1, 0], [0.5, 0.5, 1, 1], [-0.5, 0.5, 0, 1]];
    const v = corners.map(([x, y, u, vv]) => ({
      p: [c.x + ax.x * x * w + ay.x * y * h, c.y + ax.y * x * w + ay.y * y * h, c.z + ax.z * x * w + ay.z * y * h],
      uv: [cu + u * 0.5, cv + vv * 0.5],
    }));
    for (const i of [0, 1, 2, 0, 2, 3]) {
      cards.pos.push(...v[i].p);
      cards.uv.push(...v[i].uv);
      cards.nor.push(0, 0, 0); // 나중에 갓 가운데에서 바깥쪽으로 채워요
      cards.card.push(kind, seedV, sway);
    }
  }

  function randomAxes() {
    const a = new Vector3(r() - 0.5, r() - 0.5, r() - 0.5).normalize();
    const b = new Vector3(r() - 0.5, r() - 0.5, r() - 0.5).cross(a).normalize();
    return [a, b];
  }

  function grow(start, dir, len, rad, depth) {
    // 가지 하나를 두 마디로 나눠 살짝 휘게 해요.
    const segs = depth <= 1 ? 2 : 1;
    let p = start.clone(), d = dir.clone();
    const sides = depth === 0 ? 7 : depth === 1 ? 5 : 4;
    for (let s = 0; s < segs; s++) {
      d.add(new Vector3((r() - 0.5) * K.bend, K.up * 0.5, (r() - 0.5) * K.bend)).normalize();
      const q = p.clone().addScaledVector(d, len / segs);
      const r0 = rad * (1 - 0.35 * (s / segs)), r1 = rad * (1 - 0.35 * ((s + 1) / segs));
      tube(p, q, r0, r1, sides, 0.85 + 0.3 * r());
      p = q;
    }
    if (depth >= K.depth) {
      tips.push({ p, d });
      return;
    }
    const n = K.kids[0] + Math.floor(r() * (K.kids[1] - K.kids[0] + 1));
    for (let i = 0; i < n; i++) {
      // 가지 끝 언저리에서 갈라져요. 둘레로 고르게(황금각) 돌려요.
      const t = depth === 0 ? 1 : 0.55 + 0.45 * r();
      const from = start.clone().lerp(p, t);
      const az = i * 2.39996 + r() * 0.6;
      const tilt = ((K.spread + (r() - 0.5) * 16) * Math.PI) / 180;
      const base = d.clone();
      const s1 = new Vector3().copy(Math.abs(base.y) < 0.9 ? up : new Vector3(1, 0, 0)).cross(base).normalize();
      const s2 = base.clone().cross(s1).normalize();
      const nd = base.clone().multiplyScalar(Math.cos(tilt))
        .addScaledVector(s1, Math.sin(tilt) * Math.cos(az)).addScaledVector(s2, Math.sin(tilt) * Math.sin(az)).normalize();
      grow(from, nd, len * (K.ratio + (r() - 0.5) * 0.12), rad * 0.62, depth + 1);
    }
  }

  if (K.pine) {
    // 한국 소나무: 줄기가 한쪽으로 기울었다가 다시 서는 S자로 굽어요. 아래는 검은 갈색, 위로 갈수록 붉어요.
    const az0 = r() * Math.PI * 2;
    const bend1 = new Vector3(Math.cos(az0), 0, Math.sin(az0));
    const bend2 = new Vector3(Math.cos(az0 + 2.2 + r()), 0, Math.sin(az0 + 2.2 + r()));
    let p = new Vector3(0, -0.3, 0), d = new Vector3(0, 1, 0).addScaledVector(bend1, 0.28 + r() * 0.2).normalize();
    const n = 7;
    const H = K.trunk + 1.2;
    for (let s = 0; s < n; s++) {
      const f = s / n;
      d.addScaledVector(f < 0.45 ? bend1 : bend2, 0.09).add(new Vector3((r() - 0.5) * 0.12, 0.12, (r() - 0.5) * 0.12)).normalize();
      const q = p.clone().addScaledVector(d, H / n);
      const shade = 0.62 + 0.55 * f; // 위로 갈수록 붉고 밝은 껍질
      tube(p, q, K.radius * (1 - 0.72 * f), K.radius * (1 - 0.72 * (s + 1) / n), s < 3 ? 7 : 5, shade);
      // 가지: 줄기 높이 40%쯤부터 층층이. 아래 가지는 길고 조금 처지고, 위로 갈수록 짧고 위를 향해요.
      if (s >= 3) {
        const m = s === n - 1 ? 3 : 2 + Math.floor(r() * 2);
        for (let i = 0; i < m; i++) {
          const az = (s * 2.39996 + i * ((Math.PI * 2) / m)) + (r() - 0.5) * 0.8;
          const hi = (s - 3) / (n - 4); // 0(아래)~1(위)
          const bd = new Vector3(Math.cos(az), -0.08 + hi * 0.55 + r() * 0.2, Math.sin(az)).normalize();
          const len = (2.6 + r() * 1.2) * (1.05 - hi * 0.6);
          const mid = q.clone().addScaledVector(bd, len * 0.6);
          tube(q, mid, K.radius * 0.32 * (1 - hi * 0.3), K.radius * 0.18, 4, 0.9);
          // 가지 끝은 두 갈래로 나뉘어 위로 살짝 휘어요.
          for (let k = 0; k < 2; k++) {
            const ka = az + (k ? 0.55 : -0.55) + (r() - 0.5) * 0.3;
            const kd = new Vector3(Math.cos(ka), bd.y + 0.25 + r() * 0.15, Math.sin(ka)).normalize();
            const end = mid.clone().addScaledVector(kd, len * (0.42 + r() * 0.15));
            tube(mid, end, K.radius * 0.16, 0.03, 4, 0.95);
            tips.push({ p: end, d: kd, w: 1.25 - hi * 0.35 });
          }
        }
      }
      p = q;
    }
    // 꼭대기: 둥근 지붕처럼 모인 뭉치
    for (let k = 0; k < 3; k++) {
      const a = az0 + k * 2.1;
      tips.push({ p: p.clone().add(new Vector3(Math.cos(a) * 0.7, 0.2 + r() * 0.3, Math.sin(a) * 0.7)), d: up.clone(), w: 0.85 });
    }
    for (const t of tips) {
      // 구름 같은 솔잎 뭉치: 누운 판 두 장이 위아래로 겹치고, 비스듬한 판 두 장이 옆에서 보이는 두께를 만들어요.
      const w = t.w || 1;
      const c = t.p.clone().add(new Vector3(0, 0.25, 0));
      for (let k = 0; k < 2; k++) {
        const ax = new Vector3(r() - 0.5, (r() - 0.5) * 0.25, r() - 0.5).normalize();
        const ay = new Vector3(r() - 0.5, 0.18 + r() * 0.2, r() - 0.5).cross(ax).normalize();
        card(c.clone().add(new Vector3((r() - 0.5) * 0.5, k * 0.35, (r() - 0.5) * 0.5)), (1.7 + r() * 0.6) * w, (1.3 + r() * 0.4) * w, ax, ay, 2, 2, 0.5);
      }
      for (let k = 0; k < 2; k++) {
        const az = r() * Math.PI;
        const ax = new Vector3(Math.cos(az), 0, Math.sin(az));
        const ay = new Vector3(-Math.sin(az) * 0.6, 0.8, Math.cos(az) * 0.6).normalize();
        card(c.clone().add(new Vector3(0, 0.1, 0)), (1.4 + r() * 0.5) * w, (0.8 + r() * 0.3) * w, ax, ay, 2, 2, 0.5);
      }
    }
  } else {
    // 줄기는 곧게 서다가 위에서 갈라져요.
    grow(new Vector3(0, -0.3, 0), new Vector3((r() - 0.5) * 0.12, 1, (r() - 0.5) * 0.12).normalize(), K.trunk + 0.3, K.radius, 0);
    for (const t of tips) {
      if (K.willow) {
        // 가는 가지가 끝에서 늘어져요(세운 판, 위쪽이 가지 끝). 갓 바깥쪽을 향하게 세워서 둥근 갓 둘레로 드리워요.
        const out = new Vector3(t.p.x, 0, t.p.z);
        const outLen = out.length();
        for (let k = 0; k < 2; k++) {
          const az = outLen > 0.1 ? Math.atan2(out.z, out.x) + Math.PI / 2 + (r() - 0.5) * 1.2 : r() * Math.PI * 2;
          const ax = new Vector3(Math.cos(az), 0, Math.sin(az));
          const h = 1.8 + r() * 1.4;
          const c = t.p.clone().add(new Vector3((r() - 0.5) * 0.6, -h / 2 + 0.3, (r() - 0.5) * 0.6));
          card(c, 0.9 + r() * 0.4, h, ax, up, 3, 3, 1.4);
        }
        continue;
      }
      for (let k = 0; k < K.twig; k++) {
        const [ax, ay] = randomAxes();
        card(t.p.clone().addScaledVector(t.d, 0.6), K.twigSize, K.twigSize, ax, ay, 1, 0, 0.6);
      }
      for (let k = 0; k < K.leaf; k++) {
        const [ax, ay] = randomAxes();
        const c = t.p.clone().add(new Vector3((r() - 0.5) * 1.2, (r() - 0.2) * 0.9, (r() - 0.5) * 1.2));
        card(c, K.leafSize * (0.85 + 0.3 * r()), K.leafSize * (0.85 + 0.3 * r()), ax, ay, 0, 1, 1);
      }
    }
  }

  // 판의 빛 방향은 갓 가운데에서 바깥쪽이에요(갓 전체가 둥글게 빛을 받아요).
  const center = new Vector3();
  for (const t of tips) center.add(t.p);
  center.divideScalar(Math.max(1, tips.length));
  center.y -= 0.8;
  const v = new Vector3();
  for (let i = 0; i < cards.pos.length; i += 3) {
    v.set(cards.pos[i] - center.x, cards.pos[i + 1] - center.y, cards.pos[i + 2] - center.z).normalize();
    v.y = v.y * 0.7 + 0.3;
    v.normalize();
    cards.nor[i] = v.x; cards.nor[i + 1] = v.y; cards.nor[i + 2] = v.z;
  }

  const barkGeo = new BufferGeometry();
  barkGeo.setAttribute('position', new Float32BufferAttribute(bark.pos, 3));
  barkGeo.setAttribute('normal', new Float32BufferAttribute(bark.nor, 3));
  barkGeo.setAttribute('color', new Float32BufferAttribute(bark.col, 3));
  const cardGeo = new BufferGeometry();
  cardGeo.setAttribute('position', new Float32BufferAttribute(cards.pos, 3));
  cardGeo.setAttribute('normal', new Float32BufferAttribute(cards.nor, 3));
  cardGeo.setAttribute('uv', new Float32BufferAttribute(cards.uv, 2));
  cardGeo.setAttribute('aCard', new Float32BufferAttribute(cards.card, 3));
  barkGeo.computeBoundingSphere();
  cardGeo.computeBoundingSphere();
  return { bark: barkGeo, cards: cardGeo };
}

/**
 * 잎 그림 묶음(512×512, 네 칸): 왼쪽 위 잎 뭉치, 오른쪽 위 잔가지, 왼쪽 아래 솔잎, 오른쪽 아래 버들가지.
 * 색은 흰색~회색으로 그리고, 철에 맞는 색은 셰이더에서 곱해요.
 */
export function createLeafAtlas() {
  if (typeof document === 'undefined') return null;
  const S = 256;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = S * 2;
  const g = canvas.getContext('2d');
  const r = rng(7);
  const shade = (k) => `rgb(${k},${k},${k})`;

  // 잎 뭉치: 둥근 뭉치 안에 작은 잎을 겹겹이
  g.save();
  g.translate(0, 0);
  for (let i = 0; i < 420; i++) {
    const a = r() * Math.PI * 2, rad = Math.sqrt(r()) * S * 0.44;
    const x = S / 2 + Math.cos(a) * rad, y = S / 2 + Math.sin(a) * rad * 0.9;
    const below = (y - S * 0.1) / (S * 0.8); // 아래쪽 잎은 그늘져요
    g.fillStyle = shade(Math.round(150 + 105 * (1 - below * 0.6) * (0.75 + 0.25 * r())));
    g.beginPath();
    g.ellipse(x, y, 4 + r() * 5, 2 + r() * 2.5, r() * Math.PI, 0, Math.PI * 2);
    g.fill();
  }
  g.restore();

  // 잔가지: 아래 가운데에서 갈라져 퍼지는 가는 선
  g.save();
  g.translate(S, 0);
  g.strokeStyle = shade(225);
  g.lineCap = 'round';
  const twig = (x, y, a, len, w, depth) => {
    const x2 = x + Math.cos(a) * len, y2 = y - Math.sin(a) * len;
    g.lineWidth = w;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x2, y2); g.stroke();
    if (depth >= 5) return;
    const n = 2 + (r() < 0.4 ? 1 : 0);
    for (let i = 0; i < n; i++) twig(x2, y2, a + (r() - 0.5) * 1.3, len * (0.62 + r() * 0.15), Math.max(0.6, w * 0.65), depth + 1);
  };
  for (let i = 0; i < 4; i++) twig(S / 2 + (r() - 0.5) * 30, S - 4, Math.PI / 2 + (r() - 0.5) * 0.9, S * 0.22, 3, 0);
  g.restore();

  // 솔잎: 짧은 바늘이 부채처럼 모인 다발 여럿
  g.save();
  g.translate(0, S);
  g.lineCap = 'round';
  for (let i = 0; i < 46; i++) {
    const cx = S * 0.12 + r() * S * 0.76, cy = S * 0.2 + r() * S * 0.6;
    g.strokeStyle = shade(Math.round(150 + r() * 100));
    g.lineWidth = 1.4;
    for (let k = 0; k < 26; k++) {
      const a = r() * Math.PI * 2, len = 10 + r() * 14;
      g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(a) * len, cy + Math.sin(a) * len * 0.6); g.stroke();
    }
  }
  g.restore();

  // 버들가지: 위에서 늘어지는 가는 줄기와 작은 잎
  g.save();
  g.translate(S, S);
  for (let i = 0; i < 64; i++) {
    // 시작 높이와 길이를 들쭉날쭉하게 해서 판의 네모난 테두리가 보이지 않게 해요.
    let x = 10 + r() * (S - 20), y = 2 + r() * S * 0.3;
    const len = (S - y) * (0.45 + r() * 0.5), drift = (r() - 0.5) * 0.25;
    g.strokeStyle = shade(Math.round(170 + r() * 80));
    g.fillStyle = g.strokeStyle;
    g.lineWidth = 2;
    g.beginPath(); g.moveTo(x, y);
    for (let s = 0; s < len; s += 6) {
      x += drift * 6 + (r() - 0.5) * 1.5; y += 6;
      g.lineTo(x, y);
    }
    g.stroke();
    const y0 = y - len;
    for (let s = 0; s < len; s += 5) g.fillRect(x - drift * (len - s) - 1.5 + (r() - 0.5) * 4, y0 + s, 2.5, 4);
  }
  g.restore();

  const tex = new CanvasTexture(canvas);
  tex.colorSpace = SRGBColorSpace;
  tex.anisotropy = 2;
  return tex;
}
