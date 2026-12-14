// 달 자리와 위상, 별이 도는 각(항성시) 시험
import test from 'node:test';
import assert from 'node:assert/strict';
import { moonPosition, localSiderealDeg, equatorialToHorizontal } from '../src/moon.js';

test('달 자리는 천문 계산 책(Meeus 예제 47.a)과 0.1° 안으로 맞아요', () => {
  // 1992년 4월 12일 0시(역학시, 세계시보다 약 59초 빠름): 적경 134.688°, 적위 13.768°, 거리 368,410 km
  const m = moonPosition(new Date(Date.UTC(1992, 3, 12, 0, 0, 0) - 59000));
  assert.ok(Math.abs(m.ra - 134.688) < 0.1, `적경 ${m.ra}`);
  assert.ok(Math.abs(m.dec - 13.768) < 0.1, `적위 ${m.dec}`);
  assert.ok(Math.abs(m.distanceKm - 368410) < 1500, `거리 ${m.distanceKm}`);
});

test('삭·상현·망·하현에 밝은 부분의 비율이 맞아요', () => {
  const at = (y, mo, d, h, mi) => moonPosition(new Date(Date.UTC(y, mo - 1, d, h, mi)));
  assert.ok(at(2024, 1, 11, 11, 57).illuminated < 0.01, '삭');
  const first = at(2024, 1, 18, 3, 53);
  assert.ok(Math.abs(first.illuminated - 0.5) < 0.03 && first.waxing, '상현');
  assert.ok(at(2024, 1, 25, 17, 54).illuminated > 0.99, '망');
  const last = at(2024, 2, 2, 23, 18);
  assert.ok(Math.abs(last.illuminated - 0.5) < 0.03 && !last.waxing, '하현');
});

test('보름달은 해 질 녘 동쪽에서 떠서 한밤에 남쪽 높이 있어요', () => {
  // 2024년 1월 25일 보름(한국 시각 26일 새벽 2시 54분)
  const rise = moonPosition(new Date(Date.UTC(2024, 0, 25, 9, 0))); // 한국 오후 6시
  assert.ok(rise.azimuth > 40 && rise.azimuth < 90 && rise.elevation > -5 && rise.elevation < 15, `오후 6시 방위 ${rise.azimuth} 고도 ${rise.elevation}`);
  const mid = moonPosition(new Date(Date.UTC(2024, 0, 25, 15, 30))); // 한국 0시 30분
  assert.ok(Math.abs(mid.azimuth - 180) < 25 && mid.elevation > 55, `한밤 방위 ${mid.azimuth} 고도 ${mid.elevation}`);
});

test('항성시와 별 자리: 북극성은 늘 북쪽 하늘 고도 = 북위 언저리에 있어요', () => {
  // 2000년 1월 1일 12시(세계시) 그리니치 항성시는 280.46°예요.
  assert.ok(Math.abs(localSiderealDeg(new Date(Date.UTC(2000, 0, 1, 12)), 0) - 280.46) < 0.01);
  for (const h of [0, 6, 12, 18]) {
    const p = equatorialToHorizontal(37.95, 89.26, new Date(Date.UTC(2026, 11, 14, h)));
    assert.ok(Math.abs(p.elevation - 37.54) < 1.0, `고도 ${p.elevation}`);
    assert.ok(p.azimuth < 2 || p.azimuth > 358, `방위 ${p.azimuth}`);
  }
});
