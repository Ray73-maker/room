// 책의 겉모습을 코드로 그려요: 책등, 앞표지, 종이 단면, 그리고 노트 쪽(줄 친 종이와 필기).
// 표지 사진은 쓰지 않아요(CLAUDE.md 31번). 책 안쪽은 실제 책 내용이 아니라 필기할 수 있는 줄 노트예요.
import { CanvasTexture, LinearFilter, SRGBColorSpace } from 'three';

export const FONT = `'Apple SD Gothic Neo', 'Noto Sans KR', 'Noto Sans CJK KR', 'Malgun Gothic', 'WenQuanYi Zen Hei', sans-serif`;
const SPINE_PPM = 3200; // 책등 글씨는 작아서 1 m에 3200 화소로 그려요
const COVER_PPM = 1600;
export const PAPER = '#efebe2'; // 종이 단면
export const PAGE_PAPER = '#f8f6f0'; // 쪽 종이
export const PAGE_PX = 900; // 쪽 그림의 가로 화소. 세로는 책 비율대로예요.

// 시리즈마다의 꾸밈. 하이탑은 사용자가 보낸 물리학 표지, 자이스토리는 대수 표지를 보고 맞췄어요.
// 하이탑 화학·생명과학과 자이스토리 미적분은 표지를 못 봐서 같은 시리즈 꾸밈을 써요.
export const SERIES = {
  hightop: { name: '하이탑', cover: '#1e2a4c', accent: '#f0679a', roughness: 0.6, spine: hightopSpine, front: hightopFront },
  xistory: { name: '자이스토리', cover: '#f2f2ef', accent: '#1769c2', roughness: 0.32, spine: xistorySpine, front: xistoryFront },
};

export const bookTitle = (b) => `${SERIES[b.series]?.name ?? ''} ${b.subject}`.trim();

/** 책마다 그림(질감)을 한 번만 만들어 나눠 써요. */
export function createArt(ctx) {
  const aniso = Math.min(4, ctx.renderer?.capabilities?.getMaxAnisotropy?.() ?? 1);
  const cache = new Map();
  const tex = (canvas) => {
    const t = new CanvasTexture(canvas);
    t.colorSpace = SRGBColorSpace;
    t.anisotropy = aniso;
    return t;
  };
  const material = (map, roughness, color = null) => {
    const m = ctx.materials.clone('bookCover');
    m.map = map;
    m.roughness = roughness;
    if (color) m.color.set(color);
    return m;
  };
  function art(b) {
    let a = cache.get(b);
    if (!a) {
      const look = SERIES[b.series];
      a = {
        spine: tex(look.spine(b)),
        front: tex(look.front(b)),
        edge: tex(pages(b.d, b.h, look.cover, 'u')),
        top: tex(pages(b.w, b.d, look.cover, 'v')),
      };
      cache.set(b, a);
    }
    return a;
  }
  return {
    material,
    spine: (b) => art(b).spine,
    front: (b) => art(b).front,
    /** 책장에 꽂힌 책의 여섯 면(+x, -x, +y, -y, +z, -z): 앞마구리, 책등, 윗면, 아랫면, 앞표지, 뒤표지 */
    shelfMaterials(b) {
      const look = SERIES[b.series], a = art(b);
      return [
        material(a.edge, 0.85),
        material(a.spine, look.roughness),
        material(a.top, 0.85),
        material(a.top, 0.85),
        material(a.front, look.roughness),
        material(null, look.roughness, look.cover),
      ];
    },
    /** 노트 쪽 그림 하나. 필기를 더 그리면 texture.needsUpdate를 켜요. */
    pageCanvas(b) {
      const c = document.createElement('canvas');
      c.width = PAGE_PX;
      c.height = Math.round((PAGE_PX * b.h) / b.w);
      const t = new CanvasTexture(c);
      t.colorSpace = SRGBColorSpace;
      // 필기할 때마다 다시 올려서, 작은 그림(밉맵)은 만들지 않아요. 손에 든 책은 가까워서 괜찮아요.
      t.generateMipmaps = false;
      t.minFilter = LinearFilter;
      return { canvas: c, g: c.getContext('2d'), texture: t };
    },
  };
}

function canvas(wm, hm, ppm) {
  const c = document.createElement('canvas');
  c.width = Math.max(8, Math.round(wm * ppm));
  c.height = Math.max(8, Math.round(hm * ppm));
  return [c, c.getContext('2d')];
}

/** 종이 단면. 표지 두 장이 양 끝(두께 방향)에 얇은 띠로 보여요. side: 두께가 가로(u)인지 세로(v)인지 */
function pages(wm, hm, cover, side) {
  const [c, g] = canvas(wm, hm, 1600);
  g.fillStyle = PAPER;
  g.fillRect(0, 0, c.width, c.height);
  // 종이 결: 가는 줄을 옅게
  g.globalAlpha = 0.08;
  g.fillStyle = '#8a8070';
  const n = side === 'u' ? c.width : c.height;
  for (let i = 0; i < n; i += 2) (side === 'u' ? g.fillRect(i, 0, 1, c.height) : g.fillRect(0, i, c.width, 1));
  g.globalAlpha = 1;
  g.fillStyle = cover;
  const strip = 2;
  if (side === 'u') {
    g.fillRect(0, 0, strip, c.height);
    g.fillRect(c.width - strip, 0, strip, c.height);
  } else {
    g.fillRect(0, 0, c.width, strip);
    g.fillRect(0, c.height - strip, c.width, strip);
    g.fillRect(0, 0, strip, c.height); // 책등 쪽(왼쪽, -x)
  }
  return c;
}

/**
 * 노트 쪽의 바탕을 그려요. 짝수 쪽은 왼쪽 쪽(책등이 오른쪽), 홀수 쪽은 오른쪽 쪽(책등이 왼쪽)이에요.
 * 0쪽과 마지막 쪽은 표지 안쪽, 1쪽은 책 이름을 적은 첫 쪽이에요. 나머지는 줄 친 노트예요.
 */
export function drawPageBase(g, W, H, b, page, pageCount) {
  const look = SERIES[b.series];
  const left = page % 2 === 0;
  const inner = left ? W : 0, outerX = left ? W * 0.08 : W * 0.92;
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.globalAlpha = 1;
  g.fillStyle = PAGE_PAPER;
  g.fillRect(0, 0, W, H);
  // 책등 쪽으로 갈수록 살짝 그늘져요(펼친 책의 접힌 곳).
  const fold = g.createLinearGradient(inner, 0, left ? W * 0.9 : W * 0.1, 0);
  fold.addColorStop(0, 'rgba(90, 80, 60, 0.16)');
  fold.addColorStop(1, 'rgba(90, 80, 60, 0)');
  g.fillStyle = fold;
  g.fillRect(0, 0, W, H);
  if (page === 0 || page === pageCount - 1) {
    // 표지 안쪽: 줄 없이 연한 색
    g.fillStyle = 'rgba(120, 130, 150, 0.08)';
    g.fillRect(0, 0, W, H);
    return;
  }
  // 줄
  const top = H * 0.115, bottom = H * 0.93, gap = H * 0.0275;
  g.fillStyle = 'rgba(120, 150, 190, 0.45)';
  for (let y = top; y <= bottom; y += gap) g.fillRect(W * 0.06, Math.round(y), W * 0.88, Math.max(1, W / 600));
  // 머리줄과 쪽 번호
  g.fillStyle = 'rgba(120, 150, 190, 0.8)';
  g.fillRect(W * 0.06, Math.round(top - gap), W * 0.88, Math.max(1.5, W / 400));
  g.fillStyle = '#8a8f98';
  g.font = `500 ${H * 0.018}px ${FONT}`;
  g.textBaseline = 'alphabetic';
  g.textAlign = left ? 'left' : 'right';
  g.fillText(bookTitle(b), outerX, top - gap - H * 0.012);
  g.fillText(String(page), outerX, H * 0.965);
  g.textAlign = left ? 'right' : 'left';
  g.fillText('DATE  .    .', left ? W * 0.92 : W * 0.08, top - gap - H * 0.012);
  if (page === 1) {
    // 첫 쪽: 책 이름과 이름 쓰는 칸
    g.fillStyle = PAGE_PAPER;
    g.fillRect(W * 0.06, top - gap * 0.5, W * 0.88, gap * 6);
    g.textAlign = 'center';
    g.fillStyle = look.accent;
    g.font = `800 ${H * 0.045}px ${FONT}`;
    g.fillText(bookTitle(b), W * 0.5, top + gap * 2.2);
    g.fillStyle = '#5b6170';
    g.font = `500 ${H * 0.022}px ${FONT}`;
    g.fillText('필기 노트', W * 0.5, top + gap * 3.4);
    g.fillText('이름 ______________', W * 0.5, top + gap * 4.8);
  }
}

/** 필기 한 획을 그려요. from부터의 점만 이어 그리면 쓰는 중에 새로 더한 부분만 그릴 수 있어요. */
export function drawStroke(g, W, H, stroke, colors, widthRatio, from = 0) {
  const p = stroke.p, Q = 10000;
  if (p.length < 3) return;
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.strokeStyle = g.fillStyle = colors[stroke.c] ?? colors[0];
  g.lineCap = 'round';
  g.lineJoin = 'round';
  const base = widthRatio * W;
  if (p.length === 3) {
    g.beginPath();
    g.arc((p[0] / Q) * W, (p[1] / Q) * H, (base * (p[2] / 100)) / 2, 0, Math.PI * 2);
    g.fill();
    return;
  }
  for (let i = Math.max(3, from - (from % 3)); i < p.length; i += 3) {
    g.lineWidth = base * ((p[i - 1] + p[i + 2]) / 200);
    g.beginPath();
    g.moveTo((p[i - 3] / Q) * W, (p[i - 2] / Q) * H);
    g.lineTo((p[i] / Q) * W, (p[i + 1] / Q) * H);
    g.stroke();
  }
}

/** 책등 그리기를 돕는 함수: 위에서 아래로 읽는 글씨(머리를 오른쪽으로 기울여 읽어요) */
function spineCanvas(b, bg) {
  const [c, g] = canvas(b.d, b.h, SPINE_PPM);
  g.fillStyle = bg;
  g.fillRect(0, 0, c.width, c.height);
  g.translate(c.width / 2, 0);
  g.rotate(Math.PI / 2);
  g.textBaseline = 'middle';
  // 이제 x축이 책등의 위→아래, 글씨의 위쪽이 화면 오른쪽이에요.
  const measure = (parts, size, weight = 700) => {
    g.font = `${weight} ${size}px ${FONT}`;
    return parts.reduce((sum, [text]) => sum + g.measureText(text).width, 0);
  };
  // 글씨를 쓰고, 끝난 자리를 돌려줘요. 다음 글씨가 겹치지 않게 이어 쓸 때 써요.
  const write = (parts, at, size, weight = 700, align = 'left') => {
    const total = measure(parts, size, weight);
    let x = align === 'right' ? at - total : align === 'center' ? at - total / 2 : at;
    for (const [text, color] of parts) {
      g.fillStyle = color;
      g.fillText(text, x, 0);
      x += g.measureText(text).width;
    }
    return x;
  };
  return { c, g, write, measure, len: c.height, wide: c.width };
}

function hightopSpine(b) {
  const { c, write, len, wide } = spineCanvas(b, SERIES.hightop.cover);
  const pink = '#f0679a', white = '#f4f4f6';
  write([['HIGH TOP', pink]], wide * 0.5, wide * 0.36, 800);
  write([['하이탑 ', pink], [b.subject, white]], len * 0.5, wide * 0.42, 800, 'center');
  write([['동아출판', white]], len - wide * 0.5, wide * 0.26, 600, 'right');
  return c;
}

function xistorySpine(b) {
  const { c, write, measure, len, wide } = spineCanvas(b, SERIES.xistory.cover);
  const gold = '#8d7b4c', blue = '#1769c2', ink = '#222428';
  let end = write([['Xi', gold], [' story', blue]], wide * 0.45, wide * 0.42, 800);
  end = write([['2027 자이스토리', '#6f6a5c']], end + wide * 0.35, wide * 0.2, 600);
  const title = [[`${b.grade ?? ''} ${b.subject}`.trim(), ink]];
  const size = wide * 0.4, titleW = measure(title, size, 800);
  write(title, Math.max(end + wide * 0.5, len * 0.6 - titleW / 2), size, 800);
  write([['수경출판사', '#3a6f3a']], len - wide * 0.45, wide * 0.2, 600, 'right');
  return c;
}

function hightopFront(b) {
  const [c, g] = canvas(b.w, b.h, COVER_PPM);
  const W = c.width, H = c.height;
  g.fillStyle = SERIES.hightop.cover;
  g.fillRect(0, 0, W, H);
  g.textAlign = 'center';
  g.textBaseline = 'alphabetic';
  g.fillStyle = '#f0679a';
  g.font = `700 ${H * 0.13}px ${FONT}`;
  g.save();
  g.translate(W * 0.53, H * 0.2);
  g.scale(0.82, 1.25); // 좁고 긴 글씨
  g.fillText('HIGH TOP', 0, 0);
  g.restore();
  g.fillStyle = '#f4f4f6';
  g.font = `600 ${H * 0.028}px ${FONT}`;
  g.fillText('과학 고수들의 필독서', W * 0.5, H * 0.25);
  // 가운데의 빛살 무늬(마름모 안의 가는 선)
  const cx = W * 0.5, cy = H * 0.52, R = W * 0.3;
  g.lineWidth = 1;
  for (let i = 0; i < 160; i++) {
    const a = (i / 160) * Math.PI * 2;
    const reach = R / (Math.abs(Math.cos(a)) + Math.abs(Math.sin(a))); // 마름모 테두리까지
    const hue = 250 + 80 * Math.sin(a * 2);
    g.strokeStyle = `hsla(${hue}, 60%, 78%, 0.75)`;
    g.beginPath();
    g.moveTo(cx + Math.cos(a) * R * 0.14, cy + Math.sin(a) * R * 0.14);
    g.lineTo(cx + Math.cos(a) * reach * (0.85 + 0.15 * ((i * 37) % 7) / 7), cy + Math.sin(a) * reach * (0.85 + 0.15 * ((i * 53) % 5) / 5));
    g.stroke();
  }
  // 둘레의 작은 행성들
  for (const [x, y, r, color] of [[0.3, 0.38, 0.045, '#e8e6e0'], [0.48, 0.34, 0.024, '#7aa7d8'], [0.66, 0.38, 0.05, '#a9c98f'], [0.7, 0.54, 0.035, '#8fb6e0'], [0.62, 0.7, 0.045, '#c9b8e8']]) {
    g.fillStyle = color;
    g.beginPath();
    g.arc(W * x, H * y, W * r, 0, Math.PI * 2);
    g.fill();
  }
  for (const [x, y, rx, ry, color] of [[0.3, 0.5, 0.09, 0.025, '#e0566a'], [0.34, 0.68, 0.16, 0.03, '#6fcfb5']]) {
    g.fillStyle = color;
    g.beginPath();
    g.ellipse(W * x, H * y, W * rx, H * ry, -0.08, 0, Math.PI * 2);
    g.fill();
  }
  g.textAlign = 'right';
  g.fillStyle = '#f4f4f6';
  g.font = `600 ${H * 0.026}px ${FONT}`;
  g.fillText('고등학교', W * 0.9, H * 0.79);
  g.font = `800 ${H * 0.052}px ${FONT}`;
  g.fillText(b.subject, W * 0.9, H * 0.85);
  const subjectW = g.measureText(b.subject).width;
  g.fillStyle = '#f0679a';
  g.fillText('하이탑 ', W * 0.9 - subjectW, H * 0.85);
  g.textAlign = 'left';
  g.fillStyle = '#f4f4f6';
  g.font = `700 ${H * 0.028}px ${FONT}`;
  g.fillText('동아출판', W * 0.06, H * 0.95);
  return c;
}

function xistoryFront(b) {
  const [c, g] = canvas(b.w, b.h, COVER_PPM);
  const W = c.width, H = c.height;
  g.fillStyle = SERIES.xistory.cover;
  g.fillRect(0, 0, W, H);
  // 큰 Xi: 금빛 회색의 굵은 글씨
  g.textBaseline = 'alphabetic';
  g.textAlign = 'left';
  g.fillStyle = '#9a8a5e';
  g.font = `900 ${H * 0.2}px Georgia, 'Times New Roman', serif`;
  g.fillText('Xi', W * 0.08, H * 0.3);
  g.fillStyle = '#1769c2';
  g.font = `900 ${H * 0.085}px ${FONT}`;
  g.fillText('story', W * 0.09, H * 0.4);
  g.textAlign = 'right';
  g.fillStyle = '#6f6a5c';
  g.font = `800 ${H * 0.032}px ${FONT}`;
  g.fillText('2027', W * 0.6, H * 0.15);
  g.fillStyle = '#1769c2';
  g.fillText('자이스토리', W * 0.9, H * 0.15);
  // 왼쪽의 설명 줄들(작은 회색 줄로만)
  g.fillStyle = '#8c8c88';
  for (let i = 0; i < 9; i++) g.fillRect(W * 0.1, H * (0.47 + i * 0.022), W * (0.26 + ((i * 7) % 5) * 0.03), H * 0.006);
  g.textAlign = 'left';
  g.fillStyle = '#222428';
  g.font = `800 ${H * 0.05}px ${FONT}`;
  g.fillText(`${b.grade ?? ''} ${b.subject}`.trim(), W * 0.09, H * 0.75);
  // 오른쪽 아래의 펼친 책 모양 띠(분홍, 파랑)
  const swoosh = (color, y0, y1, bend) => {
    g.fillStyle = color;
    g.beginPath();
    g.moveTo(W * 0.35, H * y0);
    g.quadraticCurveTo(W * 0.7, H * (y0 - bend), W * 0.95, H * (y0 - 0.12));
    g.lineTo(W * 0.95, H * (y1 - 0.12));
    g.quadraticCurveTo(W * 0.7, H * (y1 - bend), W * 0.35, H * y1);
    g.closePath();
    g.fill();
  };
  g.globalAlpha = 0.75;
  swoosh('#e7a8c6', 0.84, 0.86, 0.02);
  swoosh('#cc2f78', 0.82, 0.835, 0.06);
  swoosh('#7fb7e6', 0.8, 0.815, 0.12);
  swoosh('#2a63b8', 0.86, 0.875, 0.08);
  g.globalAlpha = 1;
  g.textAlign = 'center';
  g.fillStyle = '#3a6f3a';
  g.font = `700 ${H * 0.028}px ${FONT}`;
  g.fillText('수경출판사', W * 0.5, H * 0.95);
  return c;
}
