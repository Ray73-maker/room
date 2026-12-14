// 주소 뒤에 붙이는 값(URL 매개변수)을 읽어요. 화면이나 three에 기대지 않아서 Node에서 바로 시험할 수 있어요.
//
//   t=HH:MM            오늘(한국 표준시) 그 시각        t=2026-12-02T16:45   그 날짜 그 시각(한국 표준시)
//   date=YYYY-MM-DD    t=HH:MM과 함께 쓰는 날짜         speed=N              시간 배속
//   cam=<자리 이름>     찍는 자리에서 시작               capture=1            화면 찍기 모드
//   hud=0              화면 위 글 숨김                  debug=1              진단 화면
//   q=low|mid|high     품질 단계                        dpr=N                화소 배율
//   lights=on|off      조명 전부 켬/끔                  door=open|closed     사이 문
//   blinds=open|half|closed  블라인드를 다 올림/반쯤/다 내림
//   ao=0|1             구석 그늘 끔/켬 (없으면 기기에 맞춰 정해요)
//   clouds=0~100       구름 양(%)을 정해요. 없으면 실제 날씨를 받아 와요(src/app/weather.js)

import { kstDate, kstParts } from '../sun.js';

const TIME_RE = /^(\d{1,2}):(\d{2})(?::(\d{2}))?$/;
const DATE_RE = /^(\d{4})-(\d{1,2})-(\d{1,2})$/;

function validDate(y, m, d) {
  if (m < 1 || m > 12 || d < 1 || d > 31) return false;
  const p = kstParts(kstDate(y, m, d, 12));
  return p.year === y && p.month === m && p.day === d;
}

/**
 * t, date 값을 순간(Date)으로 바꿔요. 값이 없거나 틀리면 null이에요.
 * @param {string|null} t 'HH:MM' 또는 'YYYY-MM-DDTHH:MM' (한국 표준시)
 * @param {string|null} date 'YYYY-MM-DD' (t가 'HH:MM'일 때만 써요)
 * @param {Date} now 오늘 날짜를 정할 기준 순간
 */
export function parseTime(t, date = null, now = new Date()) {
  if (t == null || t === '') return null;
  let datePart = date;
  let timePart = String(t).trim();
  const split = timePart.split(/[T ]/);
  if (split.length === 2) {
    [datePart, timePart] = split;
  } else if (split.length !== 1) {
    return null;
  }

  const tm = TIME_RE.exec(timePart);
  if (!tm) return null;
  const hour = Number(tm[1]);
  const minute = Number(tm[2]);
  const second = tm[3] ? Number(tm[3]) : 0;
  if (hour > 23 || minute > 59 || second > 59) return null;

  let year, month, day;
  if (datePart) {
    const dm = DATE_RE.exec(String(datePart).trim());
    if (!dm) return null;
    [year, month, day] = [Number(dm[1]), Number(dm[2]), Number(dm[3])];
    if (!validDate(year, month, day)) return null;
  } else {
    ({ year, month, day } = kstParts(now));
  }
  return kstDate(year, month, day, hour, minute, second);
}

function oneOf(value, allowed) {
  if (value == null) return null;
  const v = String(value).trim().toLowerCase();
  return allowed.includes(v) ? v : null;
}

function positiveNumber(value) {
  if (value == null || value === '') return null;
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
}

/**
 * 주소의 ? 뒤 문자열을 읽어서 정리된 값으로 돌려줘요.
 * @param {string} search 예: '?t=12:20&cam=window'
 * @param {Date} now 오늘 날짜를 정할 기준 순간
 */
/**
 * 주소의 # 뒤 값을 ? 뒤 값과 같은 꼴로 바꿔요. Claude 페이지처럼 ? 값을 못 쓰는 곳을 위한 것이에요.
 *   #t-1645  →  t=16:45        #cam-desk  →  cam=desk        여러 개는 --로 이어요: #t-1645--lights-on
 */
export function hashToSearch(hash = '') {
  const out = new URLSearchParams();
  for (const token of String(hash).replace(/^#/, '').split('--')) {
    const i = token.indexOf('-');
    if (i <= 0) continue;
    const key = token.slice(0, i).toLowerCase();
    let value = token.slice(i + 1);
    if (key === 't' && /^\d{3,4}$/.test(value)) value = `${value.slice(0, -2)}:${value.slice(-2)}`;
    if (key === 'date' && /^\d{8}$/.test(value)) value = `${value.slice(0, 4)}-${value.slice(4, 6)}-${value.slice(6)}`;
    out.set(key, value);
  }
  return out.toString();
}

/** ? 뒤 값과 # 뒤 값을 합쳐요. 같은 이름이 둘 다 있으면 ? 뒤 값을 써요. */
export function mergeSearch(search = '', hash = '') {
  const merged = new URLSearchParams(hashToSearch(hash));
  for (const [k, v] of new URLSearchParams(search)) merged.set(k, v);
  return merged.toString();
}

const ALLOWED = [
  ['q', ['low', 'mid', 'high']],
  ['lights', ['on', 'off']],
  ['door', ['open', 'closed']],
  ['blinds', ['open', 'half', 'closed']],
  ['ao', ['0', '1']],
  ['gi', ['0', '1']],
  ['post', ['0', '1']],
  ['hud', ['0', '1']],
];

export function parseParams(search = '', now = new Date()) {
  const q = new URLSearchParams(search);
  const capture = q.get('capture') === '1';
  const tRaw = q.get('t') ?? q.get('time');
  const time = parseTime(tRaw, q.get('date'), now);

  let speed = positiveNumber(q.get('speed'));
  if (speed == null || speed < 0) speed = 1;
  // 화면 찍기 모드에서는 시간이 흐르지 않아요.
  if (capture) speed = 0;

  let dpr = positiveNumber(q.get('dpr'));
  if (dpr != null) dpr = Math.min(3, Math.max(0.25, dpr));

  const warnings = [];
  if (tRaw != null && time == null) warnings.push(`t=${tRaw} 값을 읽지 못해서 지금 시각을 써요.`);
  // 정해진 값 가운데 하나여야 하는 것들은 틀리면 알려요. 틀린 값은 쓰지 않고 기본값으로 열어요.
  for (const [key, allowed] of ALLOWED) {
    const v = q.get(key);
    if (v != null && !allowed.includes(v)) warnings.push(`${key}=${v} 값을 읽지 못했어요(${allowed.join(', ')} 가운데 하나).`);
  }
  if (q.get('speed') != null && positiveNumber(q.get('speed')) == null) warnings.push(`speed=${q.get('speed')} 값을 읽지 못했어요(0 이상의 숫자).`);
  const cloudsRaw = q.get('clouds');
  const clouds = cloudsRaw != null && cloudsRaw.trim() !== '' && Number.isFinite(Number(cloudsRaw)) && Number(cloudsRaw) >= 0 && Number(cloudsRaw) <= 100 ? Number(cloudsRaw) : null;
  if (cloudsRaw != null && clouds == null) warnings.push(`clouds=${cloudsRaw} 값을 읽지 못했어요(0~100). 실제 날씨를 써요.`);

  return {
    /** 정해 준 순간. 없으면 null(실제 지금 시각을 따라가요) */
    time,
    speed,
    cam: q.get('cam') || null,
    capture,
    hud: capture ? false : q.get('hud') !== '0',
    debug: q.get('debug') === '1',
    quality: oneOf(q.get('q'), ['low', 'mid', 'high']),
    dpr,
    lights: oneOf(q.get('lights'), ['on', 'off']),
    door: oneOf(q.get('door'), ['open', 'closed']),
    blinds: oneOf(q.get('blinds'), ['open', 'half', 'closed']),
    // gi=0이면 반사광 계산을 끄고 어림한 채움 빛을 써요(문제가 있을 때 견줘 보는 용도).
    gi: q.get('gi') !== '0',
    // post=0이면 구석 그늘과 빛 번짐 같은 후처리를 꺼요.
    post: q.get('post') !== '0',
    // ao=0이면 구석 그늘만 끄고, ao=1이면 켜요. 없으면(null) 기기에 맞춰 정해요(src/render/post.js).
    ao: q.get('ao') === '0' ? false : q.get('ao') === '1' ? true : null,
    // clouds=0~100이면 구름 양(%)을 정해요. 없으면(null) 실제 날씨를 받아 와요.
    clouds,
    warnings,
  };
}
