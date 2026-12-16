// 건물과 계단실을 상자로 쌓는 도구예요. 상자마다 면의 방향에 따라 재질(콘크리트, 나무, 유리 …)을 정하고,
// 다 쌓으면 하나의 모양으로 합쳐요(아이패드에서 그리기 호출을 줄이려고요).
// 재질 번호는 src/outside/shading.js의 facade와 같아요.
import { BoxGeometry, BufferGeometry, Color, Float32BufferAttribute, Matrix4, Quaternion, Vector3 } from 'three';

export const MAT = { concrete: 0, wood: 1, metal: 2, glass: 3, lamp: 4, plaster: 5, floor: 6, tile: 7, stone: 8, stoneRound: 9 };

/** 재질 하나: { m: MAT 번호, inside: 계단실 안이면 true, color: 색(16진수) } */
export const look = (m, color, inside = false) => ({ m, inside, color: new Color(color) });

export function createBlocks() {
  const pos = [], nor = [], col = [], mat = [];
  const m4 = new Matrix4(), q = new Quaternion(), one = new Vector3(1, 1, 1), zAxis = new Vector3(0, 0, 1);

  // look: 재질 하나, 또는 면의 바깥 방향(nx, ny, nz)을 받아 재질(없으면 null)을 돌려주는 함수
  function push(g, lk) {
    const geo = g.index ? g.toNonIndexed() : g;
    const p = geo.attributes.position.array, n = geo.attributes.normal.array;
    for (let i = 0; i < p.length; i += 9) {
      // 삼각형 하나: 법선은 세 꼭짓점이 같아요(상자 면).
      const L = typeof lk === 'function' ? lk(n[i], n[i + 1], n[i + 2]) : lk;
      if (!L) continue; // 재질 함수가 아무것도 돌려주지 않은 면은 만들지 않아요(문틀의 한쪽 면만 쓸 때)
      for (let k = 0; k < 9; k += 3) {
        pos.push(p[i + k], p[i + k + 1], p[i + k + 2]);
        nor.push(n[i + k], n[i + k + 1], n[i + k + 2]);
        col.push(L.color.r, L.color.g, L.color.b);
        mat.push(L.m, L.inside ? 1 : 0);
      }
    }
    if (geo !== g) geo.dispose();
    g.dispose();
  }

  /** 축에 나란한 상자(x0..x1, y0..y1, z0..z1). 너무 얇으면 건너뛰어요. */
  function box(x0, x1, y0, y1, z0, z1, lk) {
    const w = Math.abs(x1 - x0), h = Math.abs(y1 - y0), d = Math.abs(z1 - z0);
    if (w < 1e-4 || h < 1e-4 || d < 1e-4) return;
    const g = new BoxGeometry(w, h, d);
    g.translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
    push(g, lk);
  }

  /** a에서 b까지 이은 막대(단면 w × h, h는 위아래 방향). 손잡이, 비스듬한 계단 밑판에 써요. */
  function bar(a, b, w, h, lk) {
    const d = new Vector3().subVectors(b, a);
    const len = d.length();
    if (len < 1e-4) return;
    const g = new BoxGeometry(w, h, len);
    q.setFromUnitVectors(zAxis, d.normalize());
    g.applyMatrix4(m4.compose(new Vector3().addVectors(a, b).multiplyScalar(0.5), q, one));
    push(g, lk);
  }

  /**
   * 구멍(창·문)이 난 벽판. axis 'x'면 x 방향으로 뻗은 벽(면이 남북을 봐요), 'z'면 z 방향으로 뻗은 벽이에요.
   * at: 벽판 바깥 면의 자리, out: 바깥 쪽 부호(+1/-1), depth: 안쪽으로 들어간 두께.
   * holes: [{ a0, a1, y0, y1 }] (a는 벽이 뻗은 축의 좌표)
   */
  function wall(axis, at, out, a0, a1, y0, y1, depth, holes, lk) {
    const ys = new Set([y0, y1]);
    for (const h of holes) {
      if (h.y0 > y0 && h.y0 < y1) ys.add(h.y0);
      if (h.y1 > y0 && h.y1 < y1) ys.add(h.y1);
    }
    const rows = [...ys].sort((p, r) => p - r);
    const t0 = Math.min(at, at - out * depth), t1 = Math.max(at, at - out * depth);
    for (let k = 0; k < rows.length - 1; k++) {
      const b0 = rows[k], b1 = rows[k + 1];
      // 이 띠를 가로지르는 구멍들(띠 경계에 구멍 위아래가 다 들어 있어서, 띠 전체를 덮는 구멍만 따져요)
      const cut = holes.filter((h) => h.y0 <= b0 + 1e-6 && h.y1 >= b1 - 1e-6).map((h) => [Math.max(a0, h.a0), Math.min(a1, h.a1)])
        .filter(([s, e]) => e > s).sort((p, r) => p[0] - r[0]);
      let start = a0;
      const emit = (s, e) => {
        if (e - s < 1e-4) return;
        if (axis === 'x') box(s, e, b0, b1, t0, t1, lk);
        else box(t0, t1, b0, b1, s, e, lk);
      };
      for (const [s, e] of cut) {
        emit(start, s);
        start = Math.max(start, e);
      }
      emit(start, a1);
    }
  }

  /** 이미 만든 모양(geometry)을 matrix로 옮겨 그대로 더해요(배 몸통처럼 상자가 아닌 것). */
  function geo(g, matrix, lk) {
    const c = g.clone();
    if (matrix) c.applyMatrix4(matrix);
    if (!c.getAttribute('normal')) c.computeVertexNormals();
    push(c, lk);
  }

  function build() {
    const g = new BufferGeometry();
    g.setAttribute('position', new Float32BufferAttribute(pos, 3));
    g.setAttribute('normal', new Float32BufferAttribute(nor, 3));
    g.setAttribute('color', new Float32BufferAttribute(col, 3));
    g.setAttribute('aMat', new Float32BufferAttribute(mat, 2));
    g.computeBoundingSphere();
    return g;
  }

  return { box, bar, wall, geo, build, get count() { return pos.length / 3; } };
}
