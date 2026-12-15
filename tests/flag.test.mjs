// 남산 태극기의 깃면 도형이 국기법 시행령의 비율을 따르는지 봐요.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { taegukLayout } from '../src/outside/flag.js';
import { OUTSIDE } from '../src/layout.js';

const near = (a, b, e = 1e-9) => Math.abs(a - b) < e;

test('깃면은 가로:세로 3:2이고, 태극 지름은 세로의 1/2이에요', () => {
  const F = OUTSIDE.flag;
  assert.ok(near(F.width / F.height, 1.5));
  const L = taegukLayout(100);
  assert.ok(near(L.R * 2, 50));
  // 태극을 나누는 축은 건(왼쪽 위)과 곤(오른쪽 아래)을 잇는 대각선이에요.
  assert.ok(near(L.axis[1] / L.axis[0], 100 / 150));
});

test('4괘: 건 왼쪽 위 ☰, 곤 오른쪽 아래 ☷, 감 오른쪽 위 ☵, 리 왼쪽 아래 ☲', () => {
  const L = taegukLayout(100);
  const by = Object.fromEntries(L.trigrams.map((t) => [t.name, t]));
  const side = (t) => [Math.sign(t.dir[0]), Math.sign(t.dir[1])].join(','); // 그림 좌표: y가 아래로
  assert.equal(side(by['건']), '-1,-1');
  assert.equal(side(by['곤']), '1,1');
  assert.equal(side(by['감']), '1,-1');
  assert.equal(side(by['리']), '-1,1');
  const pattern = (t) => t.bars.map((b) => (b.solid ? '─' : '╌')).join('');
  assert.equal(pattern(by['건']), '───');
  assert.equal(pattern(by['곤']), '╌╌╌');
  assert.equal(pattern(by['감']), '╌─╌');
  assert.equal(pattern(by['리']), '─╌─');
});

test('괘 길이 1/4, 효 너비 1/24, 효 사이 1/48, 태극과 1/8 떨어지고, 깃면 안에 들어가요', () => {
  const H = 96, L = taegukLayout(H);
  assert.ok(near(L.bar.length, H / 4));
  assert.ok(near(L.bar.width, H / 24));
  assert.ok(near(L.bar.gap, H / 48));
  for (const t of L.trigrams) {
    assert.ok(near(t.bars[0].r0, L.R + H / 8));
    assert.ok(near(t.bars[2].r1 - t.bars[0].r0, H / 6)); // 괘의 너비 = 태극 지름의 1/3
    // 바깥 효의 두 끝이 깃면 안에 있어요.
    const r = t.bars[2].r1, [dx, dy] = t.dir, px = -dy, py = dx;
    for (const s of [-1, 1]) {
      const x = dx * r + px * s * (L.bar.length / 2), y = dy * r + py * s * (L.bar.length / 2);
      assert.ok(Math.abs(x) < 0.75 * H && Math.abs(y) < 0.5 * H, `${t.name} ${x.toFixed(1)},${y.toFixed(1)}`);
    }
  }
});

test('계양대: 가장 얇은 곳도 엘리베이터 한 대(지름 2.6 m)가 들어가요', () => {
  const F = OUTSIDE.flag, T = F.tower;
  const min = T.minThick;
  assert.ok(min >= 2.6);
  assert.ok(2 * F.poleTop >= min && 2 * F.poleBase >= min, '뾰족탑 깃대');
  assert.ok(2 * T.legTop >= min && 2 * T.legBase >= min, '여섯 기둥');
});
