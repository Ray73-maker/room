// 방의 치수와 배치를 모아 둔 곳이에요. 숫자를 고칠 때는 이 파일만 고치면 돼요.
//
// 좌표: +X 동쪽, +Y 위, +Z 남쪽. 단위는 미터.
// 평면도(docs/방-평면도.png)와의 관계: 그림 위쪽 = 남쪽(+Z), 그림 오른쪽 = 서쪽(-X).
// 원점은 책상 방의 북서쪽 안쪽 모서리(그림에서는 책상 방의 오른쪽 아래 모서리) 바닥이에요.
//
// 이 파일은 다른 것을 불러오지 않는 순수한 자료예요. 브라우저와 Node 양쪽에서 읽어요.

/** 천장 높이 (사용자가 정함) */
export const CEILING_H = 2.4;
/** 두 공간 사이 벽 두께 */
export const T_PART = 0.14;
/** 바깥벽 두께 */
export const T_EXT = 0.22;
/** 바닥판·천장판 두께 (빛이 새지 않게 막는 용도) */
export const T_SLAB = 0.2;

const BED_ROOM_W = 2.8;

/** 두 공간의 안쪽 크기 */
export const ROOMS = {
  desk: { id: 'desk', name: '책상 방', x0: 0, x1: 3.9, z0: 0, z1: 3.8 },
  bed: { id: 'bed', name: '침대 방', x0: -(T_PART + BED_ROOM_W), x1: -T_PART, z0: 0, z1: 4.8 },
};

const D = ROOMS.desk;
const B = ROOMS.bed;

/**
 * 벽. 각 벽은 바닥부터 천장까지 서 있는 상자예요(x0..x1, z0..z1).
 * along: 벽이 길게 뻗은 축. 개구부(문·창)의 a0, a1은 이 축 위의 좌표예요.
 * faces: 방 안에서 보이는 면. { side: 벽 상자의 어느 면인지('x0'|'x1'|'z0'|'z1'), room: 어느 방 쪽인지 }
 */
export const WALLS = [
  {
    id: 'north',
    note: '북쪽 벽. 두 방에 걸쳐 있고 책상 방 쪽에 나가는 문이 있어요.',
    along: 'x',
    x0: B.x0 - T_EXT, x1: D.x1 + T_EXT, z0: -T_EXT, z1: 0,
    faces: [{ side: 'z1', room: 'desk', a0: D.x0, a1: D.x1 }, { side: 'z1', room: 'bed', a0: B.x0, a1: B.x1 }],
    exterior: true,
  },
  {
    id: 'desk-east',
    note: '책상 방 동쪽 벽. 책상이 붙어 있어요.',
    along: 'z',
    x0: D.x1, x1: D.x1 + T_EXT, z0: 0, z1: D.z1 + T_EXT,
    faces: [{ side: 'x0', room: 'desk', a0: D.z0, a1: D.z1 }],
    exterior: true,
  },
  {
    id: 'desk-south',
    note: '책상 방 남쪽 벽. 남향 창이 있어요.',
    along: 'x',
    x0: 0, x1: D.x1, z0: D.z1, z1: D.z1 + T_EXT,
    faces: [{ side: 'z0', room: 'desk', a0: D.x0, a1: D.x1 }],
    exterior: true,
  },
  {
    id: 'partition',
    note: '두 방 사이 벽. 남쪽 끝에 사이 문이 있어요.',
    along: 'z',
    x0: -T_PART, x1: 0, z0: 0, z1: D.z1,
    faces: [{ side: 'x1', room: 'desk', a0: D.z0, a1: D.z1 }, { side: 'x0', room: 'bed', a0: 0, a1: D.z1 }],
    exterior: false,
  },
  {
    id: 'bed-east-outer',
    note: '침대 방이 남쪽으로 1 m 더 나온 부분의 동쪽 벽. 오후에 책상 방 창에 그늘을 드리워요.',
    along: 'z',
    x0: -T_PART, x1: -T_PART + T_EXT, z0: D.z1, z1: B.z1 + T_EXT,
    faces: [{ side: 'x0', room: 'bed', a0: D.z1, a1: B.z1 }],
    exterior: true,
  },
  {
    id: 'bed-south',
    note: '침대 방 남쪽 벽.',
    along: 'x',
    x0: B.x0 - T_EXT, x1: -T_PART, z0: B.z1, z1: B.z1 + T_EXT,
    faces: [{ side: 'z0', room: 'bed', a0: B.x0, a1: B.x1 }],
    exterior: true,
  },
  {
    id: 'bed-west',
    note: '침대 방 서쪽 벽. 서향 창이 있어요.',
    along: 'z',
    x0: B.x0 - T_EXT, x1: B.x0, z0: 0, z1: B.z1,
    faces: [{ side: 'x1', room: 'bed', a0: B.z0, a1: B.z1 }],
    exterior: true,
  },
];

/**
 * 창. 두 창 모두 허리 높이에서 시작하는 흰색 샷시 미닫이창이에요 (사용자가 정함).
 * a0..a1: 벽의 긴 축 위에서 창이 차지하는 구간. sill: 창 아랫변 높이. head: 창 윗변 높이.
 * blind.raised: 블라인드를 올린 정도(0 = 다 내림, 1 = 다 올림). 반쯤 올린 상태로 시작해요. 눌러서 올리고 내려요(BLIND).
 * blind.tiltDeg: 블라인드 날개 기울기(0 = 수평으로 열림).
 */
export const WINDOWS = [
  {
    id: 'south',
    name: '책상 방 남쪽 창',
    wall: 'desk-south',
    room: 'desk',
    a0: 0.35, a1: 1.85, sill: 1.0, head: 2.2,
    facing: [0, 0, 1],
    blind: { type: 'horizontal', raised: 0.5, tiltDeg: 0 },
  },
  {
    id: 'west',
    name: '침대 방 서쪽 창',
    wall: 'bed-west',
    room: 'bed',
    a0: 0.7, a1: 2.2, sill: 1.0, head: 2.2,
    facing: [-1, 0, 0],
    blind: { type: 'horizontal', raised: 0.5, tiltDeg: 0 },
  },
];

/**
 * 블라인드 여닫기 (사용자가 정함, 2026-12-03). 눌러서 한 칸씩 올리고 내려요.
 * stops: 멈추는 자리(올린 정도). 0 = 다 내림(날개도 눕혀서 닫음), 0.5 = 반쯤, 1 = 다 올림.
 * seconds: 다 내린 데서 다 올리는 데 걸리는 시간. closedTiltDeg: 다 내렸을 때 날개를 눕히는 각도.
 */
export const BLIND = {
  stops: [0, 0.5, 1],
  seconds: 1.8,
  closedTiltDeg: 80,
};

/**
 * 문. a0..a1은 벽에 뚫린 자리(문틀 바깥 치수), head는 문틀 윗변 높이예요.
 * hingeAt: 경첩이 있는 끝('a0' 또는 'a1'). swing: 문이 열리는 쪽(벽에 수직인 방향).
 * open: 지금 열려 있는지. locked: 잠겨 있는지. openDeg: 다 열었을 때 각도.
 */
export const DOORS = [
  {
    id: 'exit',
    name: '현관문',
    // 사용자가 정함: 나가는 문은 현관문(철문)이에요. 방문과 다르게 만들어요(ENTRANCE_DOOR_SPEC).
    kind: 'entrance',
    wall: 'north',
    room: 'desk',
    a0: 0.56, a1: 1.46, head: 2.1,
    hingeAt: 'a0',
    swing: [0, 0, 1],
    openDeg: 90,
    open: false,
    // 사용자가 정함: 밖을 만들기 전까지 잠가 둬요. 밖을 만들면 이 값을 false로 바꿔요.
    locked: true,
  },
  {
    id: 'between',
    name: '사이 문',
    kind: 'room',
    wall: 'partition',
    room: 'bed',
    a0: 2.86, a1: 3.76, head: 2.1,
    hingeAt: 'a1',
    swing: [-1, 0, 0],
    openDeg: 88,
    // 사용자가 정함: 문짝이 있고 열린 상태로 시작해요.
    open: true,
    locked: false,
  },
];

/**
 * 현관문(kind: 'entrance')의 치수. 철로 된 방화문이에요.
 * 안쪽에서 보이는 것: 철문짝과 철문틀, 디지털 도어락 안쪽 몸체, 손잡이, 위쪽의 도어 클로저,
 * 밖을 내다보는 구멍(외시경), 걸쇠, 바닥의 문턱.
 */
export const ENTRANCE_DOOR_SPEC = {
  jamb: 0.045, // 철문틀 두께
  leafThickness: 0.045,
  threshold: 0.02, // 문턱 높이
  handleHeight: 1.0,
  lockHeight: 1.12, // 도어락 몸체 가운데 높이
  peepholeHeight: 1.5,
  latchHeight: 1.35, // 걸쇠 높이
  hingeHeights: [0.2, 1.0, 1.85], // 경첩 세 개의 가운데 높이
  hingeRadius: 0.009,
};

/** 방문(kind: 'room')의 문틀과 문짝 치수 */
export const DOOR_SPEC = {
  jamb: 0.04, // 문틀 두께
  leafThickness: 0.036,
  floorGap: 0.008,
  handleHeight: 1.0,
  hingeHeights: [0.2, 1.0, 1.85],
  hingeRadius: 0.007,
  casing: 0.05, // 문틀 둘레 문선의 폭(벽 모서리가 가까우면 그만큼 좁혀요)
  casingThickness: 0.012,
};

/**
 * 가구. 평면도에 그려진 것만 있어요.
 * 상자 치수(x0..x1, z0..z1, 높이 h)는 가구가 차지하는 자리예요. 모양은 src/furniture/ 에서 만들어요.
 * 치수는 평면도에서 어림한 값이에요. 침대 폭만 평면도(약 0.8 m)가 아니라 싱글 침대 표준(1.0 m)을 썼어요.
 */
export const FURNITURE = {
  desk: {
    name: '책상', room: 'desk',
    // 동쪽 벽에 짧은 변이 붙고 서쪽으로 길게 놓여요. 남쪽 벽에서 0.86 m 떨어져 있어요.
    x0: D.x1 - 1.9, x1: D.x1, z0: D.z1 - 0.86 - 0.6, z1: D.z1 - 0.86,
    h: 0.73,
  },
  chair: {
    name: '바퀴 달린 책상 의자', room: 'desk',
    // 책상과 남쪽 벽 사이. 책상(북쪽)을 보고 앉는 자리예요.
    x: D.x1 - 0.68, z: D.z1 - 0.47,
    yawDeg: 12, // 책상 정면에서 살짝 틀어 둔 각도
    radius: 0.3,
    seatH: 0.46,
  },
  wardrobe: {
    name: '옷장', room: 'bed',
    x0: B.x1 - 0.55, x1: B.x1, z0: 1.55, z1: 2.55,
    h: 2.05,
  },
  bookshelf: {
    name: '책장', room: 'bed',
    x0: B.x1 - 0.55, x1: B.x1, z0: 0, z1: 1.55,
    h: 1.9,
    // 꽂는 책: 아래에서 몇 번째 칸(row, 0부터), 북쪽·남쪽 칸(col: 0이 북쪽), 북쪽 끝부터 꽂는 책(BOOKS의 이름).
    // 사용자가 정한 책만 꽂아요(2026-12-14, CLAUDE.md 31번).
    books: [
      { row: 3, col: 1, ids: ['hightop-physics', 'hightop-chemistry', 'hightop-biology', 'xistory-algebra', 'xistory-calculus1'] },
    ],
  },
  laptop: {
    name: '노트북', room: 'desk',
    // 사용자가 고름(2026-12-13). 의자 앞 책상 위에 반쯤 연 채 꺼져 있어요. 화면이 북쪽, 자판이 의자 쪽이에요.
    x: D.x1 - 0.8, z: D.z1 - 0.86 - 0.27,
    w: 0.31, d: 0.22, openDeg: 108,
  },
  bed: {
    name: '침대', room: 'bed',
    // 북쪽 벽을 따라 서쪽 벽까지. 머리맡은 서쪽이에요.
    x0: B.x0, x1: B.x0 + 2.0, z0: 0, z1: 1.0,
    h: 0.5,
    head: 'west',
  },
};

/**
 * 거울 (사용자가 추가해 달라고 함. 자리는 맡겨서 여기로 정했어요).
 * 침대 방 서쪽 벽에 건 전신 거울이에요. 사이 문 맞은편이라 책상 방에서도 문 너머로 보여요.
 * 직사광선이 닿지 않고, 침대를 비추지 않고, 옷장 맞은편이라 옷을 입고 보기 좋은 자리예요.
 * a0..a1: 벽을 따라 차지하는 구간(z). bottom..top: 거울 아랫변과 윗변 높이(틀 포함).
 */
export const MIRROR = {
  id: 'mirror',
  name: '전신 거울',
  room: 'bed',
  wall: 'bed-west',
  a0: 3.06, a1: 3.56, bottom: 0.35, top: 1.85,
  facing: [1, 0, 0],
  frame: 0.02, // 흰 틀의 폭
  depth: 0.025, // 벽에서 튀어나온 두께
};

/** 조명 (사용자가 정함: 방마다 천장 등과 벽 스위치, 책상 스탠드. 각각 켜고 끌 수 있어요) */
export const LIGHTS = [
  {
    id: 'desk-ceiling', name: '책상 방 천장 등', kind: 'ceiling', room: 'desk',
    x: (D.x0 + D.x1) / 2, z: (D.z0 + D.z1) / 2,
    size: 0.5, // 네모난 LED 방등의 한 변
    colorTempK: 5700,
    lumens: 3600,
  },
  {
    id: 'bed-ceiling', name: '침대 방 천장 등', kind: 'ceiling', room: 'bed',
    x: (B.x0 + B.x1) / 2, z: (B.z0 + B.z1) / 2,
    size: 0.5,
    colorTempK: 5700,
    lumens: 3600,
  },
  {
    id: 'desk-lamp', name: '책상 스탠드', kind: 'lamp', room: 'desk',
    // 책상 위, 벽 쪽 끝
    x: D.x1 - 0.22, z: D.z1 - 0.86 - 0.42,
    colorTempK: 3000,
    lumens: 450,
  },
];

/** 벽 스위치. 높이는 바닥에서 스위치 가운데까지. face는 스위치가 바라보는 방향이에요. */
export const SWITCHES = [
  { id: 'sw-desk', light: 'desk-ceiling', room: 'desk', x: 1.66, y: 1.2, z: 0, face: [0, 0, 1] },
  { id: 'sw-bed', light: 'bed-ceiling', room: 'bed', x: B.x1, y: 1.2, z: 2.705, face: [-1, 0, 0] },
];

/** 콘센트. 높이는 바닥에서 가운데까지. */
export const OUTLETS = [
  { id: 'out-desk', room: 'desk', x: D.x1, y: 0.3, z: 3.35, face: [-1, 0, 0] },
  { id: 'out-bed', room: 'bed', x: B.x0 + 1.2, y: 0.3, z: B.z1, face: [0, 0, -1] },
];

/**
 * 책장에 꽂는 책. 사용자가 정한 책만 둬요(2026-12-14). 다른 책을 더하지 않아요.
 * 크기(미터): w는 책등에서 앞마구리까지의 폭, h는 높이, d는 두께예요. 표지는 src/furniture/books.js가 코드로 그려요.
 */
export const BOOKS = {
  'hightop-physics': { series: 'hightop', subject: '물리학', w: 0.215, h: 0.278, d: 0.021, pages: 240 },
  'hightop-chemistry': { series: 'hightop', subject: '화학', w: 0.215, h: 0.278, d: 0.021, pages: 240 },
  'hightop-biology': { series: 'hightop', subject: '생명과학', w: 0.215, h: 0.278, d: 0.021, pages: 240 },
  'xistory-algebra': { series: 'xistory', subject: '대수', grade: '고2', w: 0.21, h: 0.285, d: 0.03, pages: 320 },
  'xistory-calculus1': { series: 'xistory', subject: '미적분Ⅰ', grade: '고2', w: 0.21, h: 0.285, d: 0.03, pages: 320 },
};

/**
 * 손에 든 책(src/furniture/bookHold.js). 사용자가 정함(2026-12-14): 책을 꺼내 펴서 넘기고, 쪽에 필기해요.
 * 자리는 카메라 기준(미터)이에요: x 오른쪽, y 위, z 앞이 음수. tilt는 책 위쪽이 멀어지게 눕힌 각도(라디안).
 */
export const BOOK_HOLD = {
  closed: { x: 0.08, y: -0.2, z: -0.46, tilt: -0.5 }, // 닫고 들고 있을 때: 아래쪽에 낮게(가운데로 책장을 볼 수 있게)
  open: { x: 0, y: -0.11, z: -0.56, tilt: -0.42 }, // 펴서 읽을 때
  write: { x: 0, y: -0.07, z: -0.48, tilt: -0.26 }, // 필기할 때: 조금 더 가깝고 똑바로
  // 손에 든 책은 이 배율로 줄여서 그만큼 눈 가까이에 그려요. 화면에서는 똑같은 크기로 보이지만,
  // 벽과 가구는 늘 눈에서 22 cm(PLAYER.radius) 넘게 떨어져 있어서 책이 그 속으로 파고들지 않아요.
  scale: 0.3,
  board: 0.0025, // 표지 두께
  takeSec: 0.6, openSec: 0.45, turnSec: 0.45, poseSec: 0.3,
};

/** 걷는 사람 */
export const PLAYER = {
  eyeHeight: 1.6,
  radius: 0.22,
  // 빠르기(초당 미터). 사용자가 처음 값(걷기 1.5, 달리기 3.5)이 빠르다고 해서 낮췄어요.
  walkSpeed: 1.15,
  runSpeed: 2.2,
  crouchSpeed: 0.6,
  // 손이 닿는 거리(미터). 서 있는 자리에서 누르려는 곳까지 바닥을 따라 잰 거리예요.
  // 사용자가 정함(2026-12-03): 실제처럼 가까이 가야 스위치와 문을 쓸 수 있어요. 2026-12-13에 0.9에서 0.7로 줄였어요.
  reach: 0.7,
  // 나가는 문 앞에 서서 방 안(남쪽)을 보고 시작해요.
  start: { x: 1.01, z: 0.55, yawDeg: 180, pitchDeg: -4 },
};

/**
 * 화면 찍는 자리. 비평할 때 늘 같은 자리에서 찍어요.
 * pos는 눈 위치, look은 바라보는 점, fov는 세로 시야각(도)이에요.
 */
export const CAPTURE_SPOTS = [
  { id: 'entry', name: '나가는 문 앞에서 본 책상 방', pos: [0.75, 1.6, 0.3], look: [2.6, 1.0, 3.3], fov: 68 },
  { id: 'window', name: '남쪽 창 정면', pos: [1.25, 1.6, 1.25], look: [1.1, 1.45, 3.8], fov: 62 },
  { id: 'desk', name: '책상 앞', pos: [1.45, 1.6, 1.55], look: [3.3, 0.75, 2.75], fov: 62 },
  { id: 'door', name: '책상 방에서 사이 문 너머', pos: [2.3, 1.6, 2.5], look: [-1.6, 1.1, 3.35], fov: 62 },
  { id: 'bed', name: '침대 쪽', pos: [-1.8, 1.6, 4.4], look: [-2.1, 0.7, 0.6], fov: 68 },
  { id: 'exit', name: '현관문', pos: [1.35, 1.6, 2.7], look: [0.95, 1.1, 0], fov: 62 },
  { id: 'mirror', name: '거울 앞', pos: [-1.05, 1.6, 3.45], look: [-2.94, 1.15, 3.31], fov: 62 },
  { id: 'shelves', name: '옷장과 책장', pos: [-2.55, 1.6, 3.3], look: [-0.4, 1.0, 1.35], fov: 68 },
];

/** 비평할 때 찍는 네 가지 시각 (2026-12-02 기준, 한국 표준시) */
export const CAPTURE_TIMES = [
  { id: 'morning', name: '아침', time: '2026-12-02T09:00' },
  { id: 'noon', name: '한낮', time: '2026-12-02T12:20' },
  { id: 'dusk', name: '해 질 녘', time: '2026-12-02T16:45' },
  { id: 'night', name: '밤', time: '2026-12-02T21:00' },
];
