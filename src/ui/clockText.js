// 화면 구석 시계에 쓰는 글을 만들어요. 화면에 기대지 않아서 Node에서 바로 시험할 수 있어요.

import { kstParts } from '../sun.js';

const WEEKDAYS = ['일요일', '월요일', '화요일', '수요일', '목요일', '금요일', '토요일'];

/** 한국 표준시로 본 날짜와 시각. 예: '12월 2일 수요일 오후 5:23' */
export function formatKoreanDateTime(date) {
  const p = kstParts(date);
  const weekday = WEEKDAYS[new Date(Date.UTC(p.year, p.month - 1, p.day)).getUTCDay()];
  const half = p.hour < 12 ? '오전' : '오후';
  const h12 = p.hour % 12 === 0 ? 12 : p.hour % 12;
  return `${p.month}월 ${p.day}일 ${weekday} ${half} ${h12}:${String(p.minute).padStart(2, '0')}`;
}

/**
 * 시계 아래에 작게 붙이는 말. 실제 지금 시각을 그대로 따라가는 중이면 null이에요.
 * @param {{ fromUrl: boolean, isReal: boolean, speed: number }} info
 *   fromUrl: 주소에 t 값을 붙여 시각을 정했는지, isReal: 실제 시계를 따라가는 중인지, speed: 배속
 */
export function clockNote({ fromUrl, isReal, speed }) {
  if (isReal) return null;
  const parts = [];
  if (fromUrl) parts.push('주소로 정한 시각이에요');
  if (speed === 0) parts.push('시간이 멈춰 있어요');
  else if (speed !== 1 && Number.isFinite(speed)) parts.push(`시간이 ${Number(speed.toFixed(2))}배로 흘러요`);
  if (parts.length === 0) parts.push('실제 시각과 달라요');
  return parts.join(' · ');
}
