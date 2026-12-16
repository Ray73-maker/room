#!/usr/bin/env node
// 실제 입력(키보드, 터치)으로 걷기와 눌러 쓰기가 되는지 확인해요. 하나라도 틀리면 0이 아닌 값으로 끝나요.
// GPU 없이 그리는 환경에서는 화면이 느려서 시간에 민감한 확인이 흔들려요. 그래서 조작 시험은 후처리를 끄고(post=0) 돌리고,
// 후처리를 켠 화면은 주소의 # 값을 시험할 때 함께 확인해요.
import { createRequire } from 'node:module';
import { build } from './build.mjs';
import { startServer } from './serve.mjs';
import * as layout from '../src/layout.js';

const { chromium } = createRequire(import.meta.url)('playwright');
await build({ minify: false, sourcemap: false });
const server = await startServer({ port: 0, rebuild: false, quiet: true });
const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
let failed = 0;
const check = (name, ok, detail = '') => {
  if (!ok) failed++;
  console.log(`${ok ? '통과' : '실패'}  ${name}${detail ? '  (' + detail + ')' : ''}`);
};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function open(context, query) {
  const page = await context.newPage();
  page.on('pageerror', (e) => console.log('페이지 오류:', String(e)));
  await page.goto(`${server.url}/${query}`, { waitUntil: 'load' });
  await page.waitForFunction('window.__room && window.__room.player', null, { timeout: 60000 });
  await sleep(600);
  return page;
}
const pose = (page) => page.evaluate(() => ({ ...window.__room.player.getPose(), y: window.__room.camera.position.y }));
const setPose = (page, p) => page.evaluate((q) => window.__room.player.setPose(q), p);
const state = (page, key) => page.evaluate((k) => window.__room.state.get(k), key);
// 화면이 n장 더 그려질 때까지 기다려요(느린 환경에서 카메라 위치가 반영되게).
const frames = (page, n = 3) => page.evaluate((k) => new Promise((done) => { const step = () => (--k <= 0 ? done() : requestAnimationFrame(step)); requestAnimationFrame(step); }), n);
const until = (page, fn, arg, timeout = 15000) => page.waitForFunction(fn, arg, { timeout }).then(() => true, () => false);

try {
  // ── 키보드
  const desk = await browser.newContext({ viewport: { width: 640, height: 480 } });
  const page = await open(desk, '?debug=1&t=12:20&post=0');
  check('오류 없이 열림', (await page.evaluate(() => window.__errors.length)) === 0);
  await page.click('#view', { position: { x: 320, y: 60 } }); // 화면에 초점을 줘요

  const p0 = await pose(page);
  await page.keyboard.down('KeyW');
  const walked = await until(page, (z) => window.__room.player.getPose().z > z + 0.5, p0.z);
  check('W로 앞으로 걸음', walked);
  // 벽에 닿아 더 나아가지 않을 때까지 기다려요(느린 환경에서도 끝까지 가게).
  await until(page, () => window.__room.player.getPose().z > 3.5, null, 40000);
  await sleep(1500);
  await page.keyboard.up('KeyW');
  const p1 = await pose(page);
  check('남쪽 벽에서 멈춤', p1.z < 3.8 - 0.2 && p1.z > 3.3, `z=${p1.z.toFixed(2)}`);

  await page.keyboard.press('KeyC');
  check('C로 수그림', await until(page, () => window.__room.camera.position.y < 1.05));
  await page.keyboard.press('KeyC');
  check('다시 일어섬', await until(page, () => window.__room.camera.position.y > 1.55));
  // 꼭대기는 아주 잠깐이라, 느린 환경에서도 놓치지 않게 뛰는 동안 가장 높았던 눈높이를 매 프레임 적어 둬요.
  await page.evaluate(() => {
    window.__maxEyeY = 0;
    const track = () => {
      window.__maxEyeY = Math.max(window.__maxEyeY, window.__room.camera.position.y);
      if (window.__maxEyeY <= 1.75) requestAnimationFrame(track);
    };
    requestAnimationFrame(track);
  });
  await page.keyboard.press('Space');
  check('스페이스로 뛰어오름', await until(page, () => window.__maxEyeY > 1.75, null, 5000));
  check('다시 내려옴', await until(page, () => window.__room.camera.position.y < 1.61));

  // 침대: 걸어가며 뛰면 침대 위에 올라서고, 가장자리 밖으로 걸어 나가면 바닥으로 내려와요.
  {
    const bed = layout.FURNITURE.bed;
    await setPose(page, { x: (bed.x0 + bed.x1) / 2, z: bed.z1 + 0.4, yaw: 0, pitch: 0 });
    await frames(page, 3);
    await page.keyboard.down('KeyW');
    await sleep(150);
    await page.keyboard.press('Space');
    const up = await until(page, (h) => window.__room.player.feet >= h - 0.01 && !window.__room.player.airborne, bed.h, 5000);
    await page.keyboard.up('KeyW');
    check('걸어가며 뛰어서 침대 위에 올라섬', up, `발 높이 ${(await page.evaluate(() => window.__room.player.feet)).toFixed(2)}`);
    await page.keyboard.down('KeyS');
    const down = await until(page, () => window.__room.player.feet === 0 && !window.__room.player.airborne, null, 15000); // 느린 시험 브라우저에서도 넉넉히
    await page.keyboard.up('KeyS');
    check('침대 밖으로 걸어 나가 바닥으로 내려옴', down);
    await setPose(page, { x: (bed.x0 + bed.x1) / 2, z: bed.z1 + 0.4, yaw: 0, pitch: 0 });
    await page.keyboard.down('KeyW');
    await sleep(1500);
    await page.keyboard.up('KeyW');
    check('뛰지 않으면 침대에 막힘', (await page.evaluate(() => window.__room.player.feet)) === 0 && (await pose(page)).z > bed.z1 + 0.15);
  }

  // 앉기: 의자 옆에서 좌판을 누르면 앉고, 둘러보면 의자가 함께 돌고, 스페이스로 일어나요.
  {
    const ch = layout.FURNITURE.chair;
    await setPose(page, { x: ch.x - 0.55, z: ch.z, yaw: -Math.PI / 2, pitch: -1.15 });
    await frames(page, 3);
    await page.keyboard.press('KeyE');
    const eyeY = ch.seatH + ch.seatedEye;
    const sat = await until(page, (y) => window.__room.player.resting === 'sit' && Math.abs(window.__room.camera.position.y - y) < 0.03, eyeY, 8000);
    check('의자를 눌러 앉음', sat, `눈높이 ${(await pose(page)).y.toFixed(2)}`);
    // 노트북(2026-12-15): 앉은 채 노트북 앞쪽을 보고 누르면 켜지고, 한 번 더 누르면 화면이 크게 떠요.
    {
      const lp = layout.FURNITURE.laptop, deskH = layout.FURNITURE.desk.h;
      await page.evaluate((t) => {
        const c = window.__room.camera.position;
        const dx = t.x - c.x, dz = t.z - c.z, dy = t.y - c.y;
        window.__room.player.look(Math.atan2(-dx, -dz), Math.atan2(dy, Math.hypot(dx, dz)));
      }, { x: lp.x, y: deskH + 0.016, z: lp.z + lp.d / 2 - 0.04 });
      await frames(page, 3);
      await page.keyboard.press('KeyE');
      const lit = await until(page, () => window.__room.laptop.on === true && window.__room.scene.getObjectByName('노트북 화면').visible, null, 5000);
      check('노트북을 눌러 켬', lit);
      await page.keyboard.press('KeyE');
      check('켜진 노트북을 누르면 화면이 뜸', await until(page, () => window.__room.laptop.ui.isOpen && window.__room.player.enabled === false, null, 5000));
      const keysGap = () => page.evaluate(() => {
        const c = window.__room, k = c.laptop.keys();
        if (!k) return null;
        const out = [];
        c.scene.traverse((o) => { if (o.isBone && (o.name === 'handR' || o.name === 'handL')) out.push(+Math.min(...k.list.map((q) => q.pos.distanceTo(o.getWorldPosition(c.camera.position.clone())))).toFixed(3)); });
        return out;
      });
      const onKeys = await until(page, () => {
        const c = window.__room, k = c.laptop.keys();
        if (!k) return false;
        let ok = 0;
        c.scene.traverse((o) => { if (o.isBone && (o.name === 'handR' || o.name === 'handL') && Math.min(...k.list.map((q) => q.pos.distanceTo(o.getWorldPosition(c.camera.position.clone())))) < 0.13) ok++; });
        return ok === 2;
      }, null, 15000);
      check('앉아서 노트북을 쓰면 두 손이 자판 위에 있음', onKeys, JSON.stringify(await keysGap()));
      const p0 = await pose(page);
      await page.click('[data-app=office]');
      await page.click('[data-act=new-office]');
      await page.click('.lt-body textarea');
      await page.keyboard.type('wasd room 3');
      check('오피스 문서에 자판으로 씀', await until(page, () => window.__room.laptop.store.allDocs('office')[0]?.text === 'wasd room 3', null, 5000));
      const p1 = await pose(page);
      check('글을 쓰는 동안 걷기 조작이 움직이지 않음', Math.hypot(p1.x - p0.x, p1.z - p0.z) < 0.01);
      await page.click('[data-act=back]');
      await page.click('[data-act=back]');
      await page.click('[data-item=new-hand]');
      const box = await page.locator('.lt-page canvas').boundingBox();
      await page.mouse.move(box.x + box.width * 0.3, box.y + box.height * 0.3);
      await page.mouse.down();
      await page.mouse.move(box.x + box.width * 0.5, box.y + box.height * 0.35, { steps: 6 });
      await page.mouse.up();
      check('새 문서 작성에서 필기함', await page.evaluate(() => window.__room.laptop.store.allDocs('hand')[0]?.pages[0].length === 1));
      await page.click('[data-act=back]');
      await page.click('[data-item=new-file]');
      check('새 파일을 만듦', await page.evaluate(() => window.__room.laptop.store.files().length === 2 && window.__room.laptop.ui.debug().view === 'file'));
      await page.click('[data-act=back]');
      await page.evaluate(() => { window.__opened = null; window.open = (u) => { window.__opened = u; return null; }; });
      await page.click('[data-app=google]');
      check('구글을 누르면 새 탭으로 엶', await page.evaluate(() => /google\.com/.test(window.__opened ?? '')));
      await page.keyboard.press('Escape');
      check('Esc로 노트북 화면을 닫음', await until(page, () => !window.__room.laptop.ui.isOpen && window.__room.player.enabled === true && window.__room.player.resting === 'sit', null, 5000));
      await page.evaluate(() => { window.__room.laptop.setPower(false); localStorage.removeItem('room-laptop-v1'); });
    }
    const chairYaw = () => page.evaluate((n) => window.__room.scene.getObjectByName(n).rotation.y, ch.name);
    const before = await chairYaw();
    await page.evaluate(() => window.__room.player.lookBy(-700, 0)); // 왼쪽으로 크게 돌아봐요
    const turned = await until(page, (a) => {
      const g = window.__room.scene.getObjectByName(a.n);
      const d = Math.atan2(Math.sin(g.rotation.y - window.__room.player.getPose().yaw), Math.cos(g.rotation.y - window.__room.player.getPose().yaw));
      return Math.abs(d) < 0.05 && Math.abs(g.rotation.y - a.b) > 1;
    }, { n: ch.name, b: before }, 8000);
    check('앉아서 돌아보면 의자가 함께 돎', turned, `의자 ${before.toFixed(2)} → ${(await chairYaw()).toFixed(2)}`);
    // 앉은 채 이동하면 의자째 굴러가요(막힌 쪽이면 다른 쪽으로 밀어 봐요).
    const chairAt = () => page.evaluate((n) => { const g = window.__room.scene.getObjectByName(n); return { x: g.position.x, z: g.position.z }; }, ch.name);
    let rolled = 0;
    for (const key of ['KeyW', 'KeyD', 'KeyS', 'KeyA']) {
      const c0 = await chairAt();
      await page.keyboard.down(key);
      // 시험 브라우저는 초당 2~3장만 그려서(한 장 사이는 0.1초까지만 셈해요) 정해진 시간 대신 굴러갈 때까지 눌러요.
      await until(page, (a) => { const g = window.__room.scene.getObjectByName(a.n); return Math.hypot(g.position.x - a.x, g.position.z - a.z) > 0.3; }, { n: ch.name, ...c0 }, 8000);
      await page.keyboard.up(key);
      await frames(page, 30);
      const c1 = await chairAt();
      rolled = Math.max(rolled, Math.hypot(c1.x - c0.x, c1.z - c0.z));
      if (rolled > 0.3) break;
    }
    const stillSat = await page.evaluate(() => window.__room.player.resting === 'sit');
    const cam = await pose(page), cNow = await chairAt();
    check('앉은 채 의자째 굴러감', rolled > 0.15 && stillSat && Math.hypot(cam.x - cNow.x, cam.z - cNow.z) < 0.05, `${rolled.toFixed(2)} m`);
    await page.keyboard.press('Space');
    const stood = await until(page, () => window.__room.player.resting === null && window.__room.camera.position.y > 1.55, null, 8000);
    const p = await pose(page), c2 = await chairAt();
    check('스페이스로 의자에서 일어남', stood && Math.hypot(p.x - c2.x, p.z - c2.z) > 0.5, `의자에서 ${Math.hypot(p.x - c2.x, p.z - c2.z).toFixed(2)} m`);
    const blocks = await page.evaluate((a) => !window.__room.collision.isFree(a.x, a.z, 0.2), c2);
    check('굴러간 의자 자리가 막힘', blocks, `${c2.x.toFixed(2)}, ${c2.z.toFixed(2)}`);
  }

  // 눕기: 침대 옆에서 침대를 누르면 눕고, 오른쪽·왼쪽 키로 돌아눕고, W로 일어나 침대 옆에 서요.
  {
    const bed = layout.FURNITURE.bed;
    await setPose(page, { x: bed.x0 + 1.0, z: bed.z1 + 0.4, yaw: 0, pitch: -1.1 });
    await frames(page, 3);
    await page.keyboard.press('KeyE');
    const lay = await until(page, (y) => window.__room.player.resting === 'lie' && Math.abs(window.__room.camera.position.y - y) < 0.03, bed.lyingEye, 8000);
    check('침대를 눌러 누움', lay, `눈높이 ${(await pose(page)).y.toFixed(2)}`);
    // 바로 누우면 천장 쪽을 봐요(카메라 앞이 위를 향함).
    const lookUp = await page.evaluate(() => { const v = window.__room.camera.getWorldDirection(new window.__room.camera.position.constructor()); return v.y; });
    check('바로 누우면 위를 봄', lookUp > 0.7, `앞 방향 y ${lookUp.toFixed(2)}`);
    await page.keyboard.press('KeyD');
    const right = await until(page, () => window.__room.player.lyingSide === 1 && window.__room.camera.getWorldDirection(new window.__room.camera.position.constructor()).z > 0.6, null, 8000);
    check('오른쪽으로 돌아누우면 방 쪽(남쪽)을 봄', right);
    await page.keyboard.press('KeyA');
    await page.keyboard.press('KeyA');
    const left = await until(page, () => window.__room.player.lyingSide === -1 && window.__room.camera.getWorldDirection(new window.__room.camera.position.constructor()).z < -0.6, null, 8000);
    check('왼쪽으로 돌아누우면 벽 쪽(북쪽)을 봄', left);
    await page.keyboard.press('KeyW');
    const up = await until(page, (z1) => window.__room.player.resting === null && window.__room.player.feet === 0 && window.__room.player.getPose().z > z1 && window.__room.camera.position.y > 1.55, bed.z1, 8000);
    check('W로 일어나 침대 옆에 섬', up);
  }

  await setPose(page, { x: 1.0, z: 0.5, yaw: 0, pitch: -0.2 });
  // 일어서는 움직임이 끝나 눈높이가 제자리에 올 때까지 기다려요(느린 환경에서는 여러 장이 걸려요).
  await until(page, () => Math.abs(window.__room.camera.position.y - 1.6) < 0.03, null, 15000);
  await frames(page, 6);
  await page.keyboard.press('KeyE');
  // 현관문 잠금은 2026-12-14에 풀었어요. 문 밖은 벽으로 둘러싼 계단실이고, 층마다 두 번 꺾여 1층 출입문으로 나가요.
  check('현관문이 열림', await until(page, () => window.__room.state.get('door.exit.open') === true, null, 8000));
  // 문을 열면 반사광을 다시 계산해요. 시험 환경에서는 그동안 한 장에 몇 초씩 걸려서, 끝날 때까지 기다려요.
  await until(page, () => (window.__room.gi?.pending ?? 0) === 0, null, 240000);
  await page.keyboard.down('KeyW');
  const wentOut = await until(page, () => window.__room.player.getPose().z < -0.6, null, 20000);
  await page.keyboard.up('KeyW');
  const pe = await pose(page);
  check('현관문 밖 계단실로 나감', wentOut, `z=${pe.z.toFixed(2)}`);
  const feetNow = () => page.evaluate(() => window.__room.player.feet);
  // 맨 위 계단참 서쪽은 아래 계단이 내려다보이는 난간이라, 걸어서 넘어가지 못해요.
  await setPose(page, { x: 0.7, z: -1.0, yaw: 0, pitch: 0 });
  await page.keyboard.down('KeyW');
  await sleep(2500);
  await page.keyboard.up('KeyW');
  check('계단참 난간 너머로 떨어지지 않음', (await feetNow()) > -0.1, `feet=${(await feetNow()).toFixed(2)}`);
  // 동쪽 계단을 걸어 내려가 쉼참까지
  await setPose(page, { x: 1.9, z: -1.1, yaw: 0, pitch: 0 });
  await page.keyboard.down('KeyW');
  const down = await until(page, () => window.__room.player.feet < -1.1, null, 45000);
  await page.keyboard.up('KeyW');
  check('계단을 걸어 내려감', down, `feet=${(await feetNow()).toFixed(2)}`);
  // 1층 계단참에서 동쪽 출입문으로 나가면 문이 저절로 열리고 땅에 서요.
  await setPose(page, { x: 1.6, z: -0.87, yaw: -Math.PI / 2, pitch: 0, feet: -5.32 });
  await frames(page, 4);
  check('1층 계단참에 섬', Math.abs((await feetNow()) + 5.32) < 0.05, `feet=${(await feetNow()).toFixed(2)}`);
  await page.keyboard.down('KeyW');
  const outDoor = await until(page, () => window.__room.player.getPose().x > 3.6, null, 45000);
  await page.keyboard.up('KeyW');
  await frames(page, 4);
  const ground = await feetNow();
  check('1층 출입문으로 나가 땅에 섬', outDoor && ground < -5.3 && ground > -6.2, `x=${(await pose(page)).x.toFixed(2)} feet=${ground.toFixed(2)}`);
  // ── 1·2층 빈 집(2026-12-16): 계단참에서 현관문을 열고 들어가 불을 켜요. 층이 겹쳐도 그 층의 벽만 막아요.
  if (await page.evaluate(() => !!window.__room.units)) {
    for (const [id, y, name] of [['2f', -2.66, '2층'], ['1f', -5.32, '1층']]) {
      await setPose(page, { x: 1.01, z: -0.6, yaw: Math.PI, pitch: -0.1, feet: y });
      await frames(page, 4);
      await page.keyboard.press('KeyE');
      const opened = await until(page, (k) => window.__room.units.floors[k].doorT() > 0.99, id, 20000);
      check(`${name} 빈 집 현관문이 열림`, opened);
      await page.keyboard.down('KeyW');
      const went = await until(page, () => window.__room.player.getPose().z > 1.2, null, 45000);
      await page.keyboard.up('KeyW');
      check(`${name} 빈 집에 걸어 들어감`, went && Math.abs((await feetNow()) - y) < 0.05, `z=${(await pose(page)).z.toFixed(2)} feet=${(await feetNow()).toFixed(2)}`);
      await setPose(page, { x: 1.66, z: 0.5, yaw: 0, pitch: -0.7, feet: y });
      await frames(page, 4);
      await page.keyboard.press('KeyE');
      const key = id === '2f' ? 'unit.2f.light.desk' : 'unit.1f.light.hall';
      const lit = await until(page, (k) => window.__room.state.get(k) === true, key, 5000);
      const level = await until(page, (k) => window.__room.units.floors[k].lampLevel()[0] > 0.99, id, 5000);
      check(`${name} 빈 집 스위치로 불을 켬`, lit && level);
      // 3층 방의 책상이 있는 자리를 지나 동쪽 벽까지 걸어가요(벽은 뚫지 못해요).
      await setPose(page, { x: 1.6, z: 2.6, yaw: -Math.PI / 2, pitch: 0, feet: y });
      await page.keyboard.down('KeyW');
      // 화면이 느린 기기에서도 벽까지 닿도록 시간 대신 자리로 기다려요(2026-12-16).
      await until(page, () => window.__room.player.getPose().x > 3.6, null, 30000);
      await page.waitForTimeout(600);
      await page.keyboard.up('KeyW');
      const pe = await pose(page);
      check(`${name} 빈 집: 위층 가구에 막히지 않고 벽에서 멈춤`, pe.x > 3.3 && pe.x < 3.8 && Math.abs((await feetNow()) - y) < 0.05, `x=${pe.x.toFixed(2)} feet=${(await feetNow()).toFixed(2)}`);
    }
  } else check('1·2층 빈 집이 있음', false);
  // ── 화장실(2026-12-16): 층마다 문을 열고 들어가 스위치로 불을 켜요. 바닥은 방보다 3 cm 낮아요.
  if (await page.evaluate(() => !!window.__room.bath)) {
    for (const [id, y, name, sx, x1, a0] of [['3f', 0, '3층', -2.75, -3.2, 3.8], ['2f', -2.66, '2층', -2.75, -3.2, 3.8], ['1f', -5.32, '1층', -2.32, -2.7, 3.45]]) {
      await setPose(page, { x: sx, z: a0 + 0.4, yaw: Math.PI / 2, pitch: -0.1, feet: y });
      await frames(page, 4);
      await page.keyboard.press('KeyE');
      const opened = await until(page, (k) => window.__room.bath.floors[k].doorT() > 0.99, id, 20000);
      check(`${name} 화장실 문이 열림`, opened);
      await page.keyboard.down('KeyW');
      const went = await until(page, (lim) => window.__room.player.getPose().x < lim, x1 - 0.5, 30000);
      await page.keyboard.up('KeyW');
      const f = await feetNow();
      check(`${name} 화장실에 걸어 들어감(바닥 3 cm 낮음)`, went && Math.abs(f - (y - 0.03)) < 0.02, `x=${(await pose(page)).x.toFixed(2)} feet=${f.toFixed(3)}`);
      await setPose(page, { x: x1 - 0.35, z: a0 - 0.14, yaw: -Math.PI / 2, pitch: -0.81, feet: y - 0.03 });
      await frames(page, 4);
      await page.keyboard.press('KeyE');
      const lit = await until(page, (k) => window.__room.state.get(`bath.${k}.light`) === true, id, 5000);
      const level = await until(page, (k) => window.__room.bath.floors[k].lampLevel() > 0.99, id, 5000);
      check(`${name} 화장실 스위치로 불을 켬`, lit && level);
      if (id === '3f') {
        // 세면대 수도를 눌러 물을 틀어요(2026-12-16, 화장실 물건도 써져요).
        let found = false;
        for (const pitch of [-0.8, -0.7, -0.9, -0.6, -1.0]) {
          await setPose(page, { x: -4.1, z: 4.4, yaw: Math.PI / 2, pitch, feet: y - 0.03 });
          await frames(page, 3);
          if ((await page.evaluate(() => window.__room.interact.hoverCenter())) === '물 틀기') { found = true; break; }
        }
        if (found) await page.keyboard.press('KeyE');
        check('3층 화장실 세면대 물을 틂', found && (await until(page, () => window.__room.state.get('bath.3f.tap') === true, null, 5000)));
      }
      // 문 밖 스위치(방·빈 집 쪽 벽)로 같은 불을 꺼요.
      await setPose(page, { x: (id === '1f' ? -2.56 : -2.94) + 0.4, z: a0 - 0.14, yaw: Math.PI / 2, pitch: -0.77, feet: y });
      await frames(page, 4);
      await page.keyboard.press('KeyE');
      check(`${name} 화장실 문 밖 스위치로 불을 끔`, await until(page, (k) => window.__room.state.get(`bath.${k}.light`) === false, id, 5000));
    }
  } else check('화장실이 있음', false);
  // ── 주방·난방과 냉방(2026-12-16): 주방 앞에서 멈추고, 보일러 조절기와 에어컨을 눌러 켜요.
  await setPose(page, { x: 2.6, z: 1.6, yaw: 0, pitch: -0.2, feet: 0 });
  await frames(page, 4);
  await page.keyboard.down('KeyW');
  await until(page, () => window.__room.player.getPose().z < 0.86, null, 30000);
  await page.waitForTimeout(600);
  await page.keyboard.up('KeyW');
  const atKitchen = await pose(page);
  check('주방 앞에서 멈춤', Math.abs(atKitchen.z - 0.84) < 0.03, `z=${atKitchen.z.toFixed(2)}`);
  await setPose(page, { x: 1.66, z: 0.5, yaw: 0, pitch: -0.285 });
  await frames(page, 4);
  await page.keyboard.press('KeyE');
  check('보일러 조절기로 난방을 켬', await until(page, () => window.__room.state.get('climate.boiler.on') === true, null, 5000));
  await setPose(page, { x: 2.5, z: 3.2, yaw: Math.PI, pitch: 0.75 }); // 올려다보면 눈이 조금 뒤로 물러나서 0.7~0.8이 에어컨 한가운데예요
  await frames(page, 4);
  await page.keyboard.press('KeyE');
  check('에어컨을 켬', await until(page, () => window.__room.state.get('climate.ac.on') === true, null, 5000));
  check('방 온도를 셈함', await page.evaluate(() => { const c = window.__room.climate; return Number.isFinite(c.temp) && c.temp > -30 && c.temp < 45 && /°C$/.test(c.describe().text); }));
  // ── 눌러 여닫는 것, 바닥에 앉기, 건조대 옮기기(2026-12-16, 사용자 사진)
  await setPose(page, { x: 3.5, z: 1.15, yaw: 0, pitch: -1.05, feet: 0 });
  await frames(page, 4);
  await page.keyboard.press('KeyE');
  const fridgeOpen = () => ['lower', 'upper'].some((k) => window.__room.state.get(`kitchen.fridge.${k}.open`) === true);
  check('냉장고 문을 눌러 엶', await until(page, fridgeOpen, null, 5000));
  await page.evaluate(() => { for (const k of ['lower', 'upper']) window.__room.state.set(`kitchen.fridge.${k}.open`, false); });
  await setPose(page, { x: 1.75, z: 0.75, yaw: 0, pitch: -1.15, feet: 0 });
  await frames(page, 4);
  await page.keyboard.press('KeyE');
  check('쓰레기통 뚜껑을 눌러 엶', await until(page, () => window.__room.state.get('bin.open') === true, null, 5000));
  await page.evaluate(() => window.__room.state.set('bin.open', false));
  await setPose(page, { x: 1.2, z: 2.2, yaw: 0, pitch: 0, feet: 0 });
  await frames(page, 4);
  await page.keyboard.press('KeyX');
  const satDown = await until(page, () => window.__room.player.resting === 'sit' && Math.abs(window.__room.camera.position.y - 0.81) < 0.12, null, 10000);
  check('X 키로 바닥에 앉음', satDown, `눈높이 ${(await pose(page)).y.toFixed(2)}`);
  await page.keyboard.press('KeyX');
  check('다시 눌러 일어남', await until(page, () => window.__room.player.resting === null && window.__room.camera.position.y > 1.5, null, 10000));
  const rack0 = await page.evaluate(() => window.__room.dryingRack?.state());
  if (rack0) {
    // 건조대는 베란다 동쪽 끝에 펼쳐져 있어요(2026-12-16). 그 서쪽에 서서 동쪽으로 내려다보고 눌러요.
    await setPose(page, { x: rack0.x - 0.62, z: rack0.z, yaw: -Math.PI / 2, pitch: -0.95, feet: 0 });
    await frames(page, 4);
    await page.keyboard.press('KeyE');
    check('건조대를 눌러 듦', await until(page, () => window.__room.dryingRack.state().mode === 'held', null, 5000));
    await setPose(page, { x: 1.9, z: 1.7, yaw: Math.PI / 2, pitch: -0.3, feet: 0 }); // 책상 방 가운데 빈 곳에서 서쪽을 보고
    await frames(page, 4);
    const put = await page.evaluate(() => window.__room.dryingRack.place('open') && window.__room.dryingRack.state());
    check('건조대를 내 앞에 펼쳐 놓음', !!put && put.mode === 'open' && Math.abs(put.x - (1.9 - 0.75)) < 0.02, JSON.stringify(put));
    await page.keyboard.down('KeyW');
    await page.waitForTimeout(1500);
    await page.keyboard.up('KeyW');
    const stopped = await pose(page);
    check('놓은 건조대 앞에서 멈춤', stopped.x > 1.55, `x=${stopped.x.toFixed(2)}`);
    await page.evaluate(() => window.__room.dryingRack.reset());
  } else check('건조대가 있음', false);
  // ── 베란다(2026-12-16, 사용자: 「3면이 모두 유리인 베란다를 전 층에 설치」): 닫힌 유리 미닫이문에 막히고, 눌러 열면 베란다로 나가요.
  for (const [name, key, feetY, z0, zDoor, zMin, zMax] of [['3층', 'door.veranda.open', 0, 4.1, 4.75, 5.3, 6.15], ['1층', 'veranda.1f.door.open', -5.32, 3.6, 4.25, 4.7, 5.5]]) {
    await setPose(page, { x: -2.0, z: z0, yaw: Math.PI, pitch: -0.15, feet: feetY });
    await frames(page, 4);
    await page.keyboard.down('KeyW');
    await page.waitForTimeout(1300);
    await page.keyboard.up('KeyW');
    const atGlass = await pose(page);
    check(`${name} 닫힌 베란다 문에 막힘`, atGlass.z < zDoor && atGlass.z > z0 + 0.1, `z=${atGlass.z.toFixed(2)}`);
    await page.keyboard.press('KeyE');
    check(`${name} 베란다 문을 눌러 엶`, await until(page, (k) => window.__room.state.get(k) === true, key, 5000));
    await page.waitForTimeout(1300); // 문짝이 다 밀릴 때까지
    // 시험 브라우저는 화면이 느려 걸음도 느려요. 정한 시간만큼이 아니라 더 못 갈 때까지(유리에 닿을 때까지) 걸어요.
    await page.keyboard.down('KeyW');
    for (let i = 0, last = -Infinity, cur = (await pose(page)).z; i < 30 && cur - last > 0.01; i++) {
      last = cur;
      await page.waitForTimeout(700);
      cur = (await pose(page)).z;
    }
    await page.keyboard.up('KeyW');
    const onVeranda = await page.evaluate(() => ({ ...window.__room.player.getPose(), feet: window.__room.player.feet }));
    check(`${name} 열린 문으로 베란다에 나가 유리 앞에서 멈춤`, onVeranda.z > zMin && onVeranda.z < zMax && Math.abs(onVeranda.feet - feetY) < 0.03,
      `z=${onVeranda.z.toFixed(2)} 발=${onVeranda.feet.toFixed(2)}`);
    await page.evaluate((k) => window.__room.state.set(k, false), key);
  }
  // ── 생활 수치와 「상태」 칸(2026-12-16): 먹으면 배고픔이 줄고, V 키로 상태를 봐요.
  const ate = await page.evaluate(() => {
    const life = window.__room.life;
    if (!life) return null;
    life.set({ hunger: 0.9 });
    const ok = life.eat('rice');
    return { ok, hunger: life.state().hunger, words: life.describe().map((d) => d.word) };
  });
  check('밥을 먹으면 배고픔이 줄어듦', !!ate && ate.ok && Math.abs(ate.hunger - 0.4) < 0.01, JSON.stringify(ate));
  await page.keyboard.press('KeyV');
  check('V 키로 「상태」 칸을 엶', await until(page, () => window.__room.life.shown === true && !document.querySelector('.room-status-panel').hidden, null, 5000));
  await page.keyboard.press('KeyV');
  check('다시 눌러 닫음', await until(page, () => window.__room.life.shown === false, null, 5000));
  // ── 집 앞 강변길과 가로등(2026-12-16): 길 두 갈래와 약 9 m마다 선 낮은 길등. 기둥에는 부딪혀요.
  const laneInfo = await page.evaluate(() => {
    const c = window.__room, L = c.lanes;
    if (!L) return null;
    const near = L.lamps.filter((s) => Math.hypot(s.x, s.z) < 80);
    return {
      lines: L.lines.map((l) => l.id), lamps: L.lamps.length, near: near.length,
      onLane: L.lamps.filter((s) => L.edge(s.x, s.z) < 0).length,
      standable: near.filter((s) => c.collision.canStand(s.x, s.z)).length,
      mesh: !!c.scene.getObjectByName('outside-lanes') && !!c.scene.getObjectByName('outside-lamp-pools'),
      first: (() => { const s = L.lamps.find((q) => q.line === 'exit') ?? near[0]; return s ? { x: s.x, z: s.z, y: s.y } : null; })(),
    };
  });
  check('집 앞 강변길과 가로등이 놓임', !!laneInfo && laneInfo.lines.includes('riverside') && laneInfo.lines.includes('exit') && laneInfo.lamps >= 12 && laneInfo.onLane <= 2 && laneInfo.standable === laneInfo.near && laneInfo.mesh, JSON.stringify(laneInfo));
  if (laneInfo?.first) {
    // 등의 서쪽 1 m에서 등을 향해 곧장 걸어요. 기둥 속으로 들어가지 못해요.
    const lp = laneInfo.first;
    await setPose(page, { x: lp.x - 1.0, z: lp.z, yaw: -Math.PI / 2, pitch: 0, feet: lp.y });
    await frames(page, 4);
    await page.keyboard.down('KeyW');
    await until(page, (q) => window.__room.player.getPose().x > q.x - 0.45, lp, 12000);
    await sleep(1500);
    await page.keyboard.up('KeyW');
    const at = await pose(page);
    const gap = Math.hypot(at.x - lp.x, at.z - lp.z);
    check('가로등 기둥에 부딪혀 뚫고 지나가지 못함', gap > 0.25 && gap < 0.9, `등까지 ${gap.toFixed(2)} m`);
  }
  // 1층에서 서쪽 계단을 걸어 올라가요.
  await setPose(page, { x: 0.7, z: -1.0, yaw: 0, pitch: 0, feet: -5.32 });
  await page.keyboard.down('KeyW');
  const climbed = await until(page, () => window.__room.player.feet > -4.3, null, 45000);
  await page.keyboard.up('KeyW');
  check('계단을 걸어 올라감', climbed, `feet=${(await feetNow()).toFixed(2)}`);
  // ── 한강 배 타기(2026-12-14): 건물 앞 잔교 끝에서 배를 눌러 타고, 노를 저어 나아가고 돌고, 잔교 옆에서 내려요.
  const boatNow = () => page.evaluate(() => window.__room.boat.state());
  const dock = await page.evaluate(() => ({ ...window.__room.boat.home, deck: window.__room.boat.deckTop }));
  const boardBoat = async () => {
    // 잔교 깔판 동쪽 끝에 서서 발밑의 배를 내려다보고 눌러요(손이 닿는 거리는 바닥을 따라 0.7 m).
    await setPose(page, { x: dock.x - 0.97, z: dock.z + 0.2, yaw: -Math.PI / 2, pitch: -1.38, feet: dock.deck });
    await until(page, () => Math.abs(window.__room.camera.position.y - window.__room.player.feet - 1.6) < 0.03, null, 15000);
    await frames(page, 6);
    await page.keyboard.press('KeyE');
    return until(page, () => window.__room.player.resting === 'sit' && window.__room.boat.state().riding, null, 8000);
  };
  check('잔교에서 배를 눌러 탐', await boardBoat(), `feet=${(await feetNow()).toFixed(2)} deck=${dock.deck.toFixed(2)}`);
  await page.keyboard.press('Space');
  const off = await until(page, (d) => window.__room.player.resting === null && !window.__room.boat.state().riding && Math.abs(window.__room.player.feet - d) < 0.05, dock.deck, 8000);
  check('스페이스로 잔교에 내림', off, `feet=${(await feetNow()).toFixed(2)}`);
  check('다시 배에 탐', await boardBoat());
  const b0 = await boatNow();
  await page.keyboard.down('KeyW');
  const rowed = await until(page, (z0) => window.__room.boat.state().z > z0 + 1.5, b0.z, 20000);
  await page.keyboard.up('KeyW');
  const b1 = await boatNow();
  check('W로 노를 저어 강 쪽으로 나아감', rowed, `z ${b0.z.toFixed(2)}→${b1.z.toFixed(2)}`);
  const wk = await page.evaluate(() => window.__room.boat.wake());
  check('저어 가면 배 뒤에 물결 자국이 남음', !!wk && wk.visible && wk.trail > 2, JSON.stringify(wk));
  // 노 쥐기(2026-12-15): 앞을 보고 앉아 있으면 두 손(손목)이 노 손잡이의 쥐는 자리 가까이(8 cm쯤)에 있어요.
  await page.evaluate(() => { const b = window.__room.boat.state(); window.__room.player.look(b.heading, -0.4); });
  const handGap = () => page.evaluate(() => {
    const c = window.__room, g = c.boat.grips();
    if (!g) return null;
    const hands = [];
    c.scene.traverse((o) => { if (o.isBone && (o.name === 'handR' || o.name === 'handL')) hands.push(o); });
    return hands.map((h) => { const p = h.getWorldPosition(c.camera.position.clone()); return +Math.min(...g.map((q) => q.pos.distanceTo(p))).toFixed(3); });
  });
  await until(page, () => {
    const c = window.__room, g = c.boat.grips();
    if (!g) return false;
    let ok = 0;
    c.scene.traverse((o) => { if (o.isBone && (o.name === 'handR' || o.name === 'handL') && Math.min(...g.map((q) => q.pos.distanceTo(o.getWorldPosition(c.camera.position.clone())))) < 0.12) ok++; });
    return ok === 2;
  }, null, 15000);
  const gaps = await handGap();
  check('배에서 두 손이 노 손잡이를 쥠', !!gaps && gaps.length === 2 && gaps.every((d) => d < 0.12), JSON.stringify(gaps));
  // 힘껏 젓기(2026-12-15): Shift를 누른 채 저으면 빨라지고 힘이 줄어요. 다 쓰면 숨을 고르며 보통 빠르기로 돌아와요.
  const rowSpeed = await page.evaluate(() => window.__room.layout.OUTSIDE.ferry.speed);
  await page.keyboard.down('ShiftLeft');
  await page.keyboard.down('KeyW');
  const fast = await until(page, (v0) => window.__room.boat.state().v > v0 + 0.6, rowSpeed, 30000);
  const sp0 = await boatNow();
  check('Shift를 누른 채 저으면 빨라짐(힘껏 젓기)', fast && sp0.sprint && sp0.stamina < 1, `v=${sp0.v.toFixed(2)} 힘=${sp0.stamina.toFixed(2)}`);
  check('힘 막대가 보임', await page.evaluate(() => !!document.querySelector('.room-stamina.is-shown.is-on')));
  const spent = await until(page, () => window.__room.boat.state().tired, null, 60000);
  const slow = await until(page, (v0) => window.__room.boat.state().v < v0 + 0.15, rowSpeed, 40000);
  const sp1 = await boatNow();
  check('힘을 다 쓰면 숨을 고르며 보통 빠르기로 돌아옴', spent && slow && !sp1.sprint, `v=${sp1.v.toFixed(2)} 힘=${sp1.stamina.toFixed(2)} 숨=${sp1.tired}`);
  await page.keyboard.up('KeyW');
  await page.keyboard.up('ShiftLeft');
  await page.keyboard.down('KeyD');
  const turned = await until(page, (h0) => Math.abs(window.__room.boat.state().heading - h0) > 0.4, b1.heading, 20000);
  await page.keyboard.up('KeyD');
  check('D로 뱃머리를 돌림', turned, `heading ${b1.heading.toFixed(2)}→${(await boatNow()).heading.toFixed(2)}`);
  // 노를 놓으면 물살에 떠내려가지 않고 제자리에 멈춰요(사용자가 정함).
  // 힘껏 저은 뒤라 빨라서, 시험 브라우저(실제보다 느리게 흘러요)에서는 멈추기까지 오래 걸려요.
  await until(page, () => Math.abs(window.__room.boat.state().v) < 0.01, null, 60000);
  const s0 = await boatNow();
  await sleep(1500);
  const s1 = await boatNow();
  check('노를 놓으면 제자리에 멈춤', Math.hypot(s1.x - s0.x, s1.z - s0.z) < 0.02, `${Math.hypot(s1.x - s0.x, s1.z - s0.z).toFixed(3)} m`);
  // 한강 어디든(2026-12-15): 잔교에서 7 km 떨어진 여의도 앞 물까지 갈 수 있고, 거기서도 그려진 물낯에 떠요.
  const far = await page.evaluate(() => { const b = window.__room.boat; return { moved: b.moveTo(-6900, -400, Math.PI / 2), ...b.level(-6900, -400) }; });
  await frames(page, 4);
  const farY = await page.evaluate(() => window.__room.scene.getObjectByName('outside-ferry-boat').position.y);
  check('한강 멀리(여의도 앞)까지 배가 감', far.moved && far.drawn !== null && Math.abs(farY - far.drawn) < 0.15, `y=${farY.toFixed(2)} 물낯=${far.drawn?.toFixed(2)}`);
  await page.evaluate(() => { const b = window.__room.boat; b.moveTo(b.home.x, b.home.z, b.home.heading); });
  // 나루마다 배 한 척(2026-12-16): 거주지 앞, 이니티움, 노들섬, 북쪽 기슭, 여의도. 모두 잔교에 매여 있어요.
  const fleet = await page.evaluate(() => ({ ports: window.__room.boat.ports(), boats: window.__room.boat.boats() }));
  check('나루 다섯 곳에 배가 한 척씩 매여 있음', fleet.ports.length === 5 && fleet.boats.length === 5 && fleet.boats.every((b) => b.moored),
    fleet.ports.map((q) => `${q.name} ${Math.hypot(q.x, q.z).toFixed(0)} m`).join(' · '));
  const im = fleet.ports.find((q) => q.id === 'initium');
  check('이니티움 나루가 거주지에서 0.9 km 강가에 있음', !!im && Math.abs(Math.hypot(im.x, im.z) - 900) < 15, im ? `${Math.hypot(im.x, im.z).toFixed(0)} m` : '없음');
  // (여기까지 거주지 배를 탄 채예요. 먼저 거주지 잔교에 내려요.)
  await sleep(600);
  await until(page, () => window.__room.boat.state().canLeave, null, 5000);
  await page.keyboard.press('Space');
  await until(page, () => window.__room.player.resting === null, null, 8000);
  // 이니티움 나루의 배에 타고 내려요: 깔판에 내려서고, 계단을 올라 앞마당까지 걸어갈 수 있어요.
  const imRide = await page.evaluate(() => {
    const c = window.__room, q = c.boat.ports().find((x) => x.id === 'initium');
    const ok = c.boat.board('initium');
    return { ok, riding: c.boat.state().riding, id: c.boat.state().id, deck: q.deckTop, yard: c.collision.groundAt(q.x - q.dir[0] * 14, q.z - q.dir[1] * 14, 1e9), stand: c.collision.canStand(q.x - q.dir[0] * 14, q.z - q.dir[1] * 14) };
  });
  await page.keyboard.press('Space');
  const imOff = await until(page, (d) => window.__room.player.resting === null && Math.abs(window.__room.player.feet - d) < 0.05, imRide.deck, 8000);
  check('이니티움 나루의 배에 타고 깔판에 내림', imRide.ok && imRide.id === 'initium' && imOff, `깔판 ${imRide.deck.toFixed(2)} · 앞마당 ${Number(imRide.yard).toFixed(2)}`);
  check('이니티움 앞마당에 설 수 있음', imRide.stand && Number.isFinite(imRide.yard) && imRide.yard > imRide.deck);
  // 잔교가 아닌 뭍에 대고 내리기와 떠내려가기(2026-12-16): 거주지에서 280 m쯤 떨어진 북쪽 기슭에 배를 대요.
  const beach = await page.evaluate(() => {
    const c = window.__room, b = c.boat;
    const n = [0.71, 0.71], h = (3 * Math.PI) / 4; // 물 쪽 방향, 배는 기슭과 나란히(이물이 하류 쪽)
    let x = -205, z = 165;
    for (let i = 0; i < 400 && !(b.level(x, z).depth < 0); i++) { x += n[0] * 0.25; z += n[1] * 0.25; } // 그려진 물가까지
    let moved = false;
    for (let s = 0; s < 12 && !moved; s += 0.1) moved = b.moveTo(x + n[0] * s, z + n[1] * s, h, 'home');
    const ok = moved && b.board('home');
    return { moved, ok, at: b.state() };
  });
  await sleep(600); // 내릴 자리를 다시 따질 때까지(0.25초마다)
  await frames(page, 4);
  const canLand = await until(page, () => window.__room.boat.state().canLeave, null, 5000);
  await page.keyboard.press('Space');
  const landed = await until(page, () => window.__room.player.resting === null && !window.__room.boat.state().riding, null, 8000);
  const onLand = await page.evaluate(() => {
    const c = window.__room, q = c.player.getPose(), me = c.boat.boats().find((b) => b.id === 'home');
    return { x: q.x, z: q.z, feet: c.player.feet, ground: c.collision.groundAt(q.x, q.z, 1e9), drawn: c.boat.level(q.x, q.z), boat: me };
  });
  check('잔교가 아닌 뭍에도 배를 대고 내림', beach.ok && canLand && landed && onLand.drawn.depth >= 0 && Math.abs(onLand.feet - onLand.ground) < 0.05 && !onLand.boat.moored && !!onLand.boat.anchor,
    `거주지에서 ${Math.hypot(onLand.x, onLand.z).toFixed(0)} m · 발 ${onLand.feet.toFixed(2)}`);
  // 10분쯤 지나면 물살을 따라 하류로 몇 m 흘러가 있고, 걸어가서 다시 탈 수 있어요. 더 오래 두면 기슭에 걸려 멈춰요.
  const d1 = await page.evaluate(() => window.__room.boat.drift(600).find((b) => b.id === 'home'));
  const moved1 = Math.hypot(d1.x - onLand.boat.x, d1.z - onLand.boat.z);
  const d2 = await page.evaluate(() => { const b = window.__room.boat; for (let i = 0; i < 40; i++) b.drift(600); return b.boats().find((q) => q.id === 'home'); });
  const moved2 = Math.hypot(d2.x - onLand.boat.x, d2.z - onLand.boat.z);
  const reach = await page.evaluate(() => window.__room.layout.OUTSIDE.ferry.drift.reach);
  check('뭍에 댄 배가 조금씩 떠내려감', moved1 > 2 && moved1 < 12 && d1.x < onLand.boat.x + 0.5, `10분에 ${moved1.toFixed(1)} m`);
  check('떠내려가다 기슭에 걸려 멈춤', moved2 <= reach + 1 && (d2.snag || d2.drift >= reach - 0.5), `모두 ${moved2.toFixed(1)} m · 걸림 ${d2.snag}`);
  const reboard = await page.evaluate(() => {
    const c = window.__room, me = c.boat.boats().find((b) => b.id === 'home');
    // 배 옆 뭍에서 걸을 수 있는 땅이 내린 자리까지 이어져 있는지(0.5 m마다)
    let near = null;
    for (let a = 0; a < 6.3 && !near; a += 0.2) for (let r = 0.9; r < 2.4 && !near; r += 0.15) {
      const x = me.x + Math.sin(a) * r, z = me.z + Math.cos(a) * r;
      if (c.collision.canStand(x, z)) near = { x, z };
    }
    const ok = c.boat.board('home');
    return { near, ok, riding: c.boat.state().riding };
  });
  check('떠내려간 배 옆에 설 자리가 있고 다시 탐', !!reboard.near && reboard.ok && reboard.riding);
  // ── 등대(2026-12-16): 강 한가운데 돌섬의 선창에 배를 대고, 계단을 올라 마당과 기단 위까지 걸어가요.
  const lh = await page.evaluate(() => {
    const c = window.__room, L = c.lighthouse;
    if (!L) return null;
    const T = c.layout.OUTSIDE.lighthouse, Q = T.quay;
    const intoIsland = c.boat.moveTo(L.site.x, L.site.z, 0, 'home'); // 섬 한가운데로는 못 들어가요
    const [px, pz] = L.plan.toWorld(T.island.radius - 6, 0);
    const intoPlaza = c.boat.moveTo(px, pz, 0, 'home');
    const [x, z] = L.plan.toWorld(Q.width / 2 + 1.05, Q.at + Q.length - 4); // 선창 옆에 나란히(이물이 섬 쪽)
    const moved = c.boat.moveTo(x, z, L.plan.yaw, 'home');
    return { intoIsland, intoPlaza, moved, d: Math.hypot(L.site.x, L.site.z), az: ((Math.atan2(L.site.x, -L.site.z) * 180) / Math.PI + 360) % 360,
      flag: (() => {
        const m = c.scene.getObjectByName('lighthouse-flag');
        if (!m || !L.flag) return null;
        m.updateWorldMatrix(true, false);
        const e = m.matrixWorld.elements;
        return { y: e[13] - L.water, east: e[0], south: e[2], ratio: L.flag.width / L.flag.height, visible: m.visible };
      })(),
      height: L.top - L.water, bank: L.site.bank, water: L.water, roofY: L.water + L.plan.y.tier1, quayY: L.water + Q.top, plazaY: L.water + L.plan.y.plaza, terraceY: L.water + L.plan.y.terrace };
  });
  if (lh) {
    check('등대가 정남쪽 500 m 강 한가운데에 서 있음(높이 120 m)', Math.abs(lh.d - 500) < 70 && Math.abs(lh.az - 184) < 1 && Math.abs(lh.height - 120) < 0.01 && lh.bank > 250,
      `${lh.d.toFixed(0)} m · 방위 ${lh.az.toFixed(0)}° · 기슭까지 ${lh.bank} m`);
    check('등대 꼭대기에 3:2 태극기가 동쪽으로 날림', !!lh.flag && lh.flag.visible && lh.flag.y > 120 && lh.flag.east > 0.999 && Math.abs(lh.flag.south) < 0.01 && Math.abs(lh.flag.ratio - 1.5) < 1e-9,
      lh.flag ? `물낯에서 ${lh.flag.y.toFixed(1)} m` : '깃면 없음');
    check('배가 등대 섬으로는 들어가지 못하고 선창 옆에는 댐', !lh.intoIsland && !lh.intoPlaza && lh.moved);
    await sleep(600);
    await frames(page, 4);
    const lhCan = await until(page, () => window.__room.boat.state().canLeave, null, 5000);
    await page.keyboard.press('Space');
    const lhOff = await until(page, (y) => window.__room.player.resting === null && Math.abs(window.__room.player.feet - y) < 0.05, lh.quayY, 8000);
    const lhBoat = await page.evaluate(() => window.__room.boat.boats().find((b) => b.id === 'home'));
    check('등대 선창에 내리고 배는 매여 있음', lhCan && lhOff && lhBoat.moored, `발 ${(await page.evaluate(() => window.__room.player.feet)).toFixed(2)} · 선창 ${lh.quayY.toFixed(2)}`);
    // 섬 좌표(u, v)의 자리에서 (du, dv) 쪽을 보고 서요.
    const stand = (u, v, du, dv) => page.evaluate(([u, v, du, dv]) => {
      const c = window.__room, L = c.lighthouse, [x, z] = L.plan.toWorld(u, v), [x2, z2] = L.plan.toWorld(u + du, v + dv);
      c.player.setPose({ x, z, yaw: Math.atan2(-(x2 - x), -(z2 - z)), pitch: 0, feet: L.standAt(x, z) });
    }, [u, v, du, dv]);
    const local = () => page.evaluate(() => { const c = window.__room, q = c.player.getPose(), [u, v] = c.lighthouse.plan.toLocal(q.x, q.z); return { u, v, feet: c.player.feet }; });
    const walkOn = async (done, limit = 60) => {
      await page.keyboard.down('KeyW');
      let cur = await local(), last = null;
      for (let i = 0; i < limit && !done(cur) && (!last || Math.hypot(cur.u - last.u, cur.v - last.v) > 0.01); i++) {
        last = cur;
        await page.waitForTimeout(700);
        cur = await local();
      }
      await page.keyboard.up('KeyW');
      return cur;
    };
    const Tl = await page.evaluate(() => window.__room.layout.OUTSIDE.lighthouse);
    await stand(0, Tl.quay.at + Tl.quay.stairs + 0.6, 0, -1); // 선창 계단 아래에서 섬 쪽으로
    await frames(page, 4);
    const up1 = await walkOn((q) => q.v < Tl.quay.at - 0.5);
    check('선창 계단을 걸어 올라 돌 마당에 섬', up1.v < Tl.quay.at - 0.4 && Math.abs(up1.feet - lh.plazaY) < 0.03, `v=${up1.v.toFixed(2)} 발=${up1.feet.toFixed(2)} · 마당 ${lh.plazaY.toFixed(2)}`);
    await stand(0, Tl.podium.half + 2.2, 0, -1); // 큰 계단의 위쪽에서 계단 머리로
    await frames(page, 4);
    const up2 = await walkOn((q) => q.v < Tl.podium.half - Tl.podium.wall - 1);
    check('큰 계단을 걸어 올라 기단 위에 섬', up2.v < Tl.podium.half - Tl.podium.wall - 0.9 && Math.abs(up2.feet - lh.terraceY) < 0.03, `v=${up2.v.toFixed(2)} 발=${up2.feet.toFixed(2)} · 기단 위 ${lh.terraceY.toFixed(2)}`);
    await stand(Tl.podium.half - 2.2, -4, 1, 0); // 기단 위에서 난간벽 쪽으로
    await frames(page, 4);
    const edge = await walkOn(() => false, 12);
    check('기단 위 난간벽 앞에서 멈춤(떨어지지 않음)', edge.u < Tl.podium.half - Tl.podium.wall && edge.u > Tl.podium.half - 2.0 && Math.abs(edge.feet - lh.terraceY) < 0.03, `u=${edge.u.toFixed(2)} 발=${edge.feet.toFixed(2)}`);
    await stand(Tl.tier1.half0 + 1.6, 3, -1, 0); // 탑 벽 쪽으로
    await frames(page, 4);
    const wall = await walkOn(() => false, 12);
    check('탑 벽 앞에서 멈춤', wall.u > Tl.tier1.half0 && Math.abs(wall.feet - lh.terraceY) < 0.03, `u=${wall.u.toFixed(2)}`);
    // 탑 안(2026-12-17, 사용자: 「탑 위까지 올라가기」): 큰 문으로 들어가 가운데 돌기둥을 감아 오르는 비탈길로 전망 마당까지 올라가요.
    const IN = Tl.inside;
    if (IN) {
      // 섬 좌표(u, v)에서 발 높이 below(물낯에서) 이하의 디딤면에 서서 (du, dv) 쪽을 봐요(탑 안은 층이 겹쳐요).
      const inPose = (u, v, below, du, dv) => page.evaluate(([u, v, below, du, dv]) => {
        const c = window.__room, L = c.lighthouse, P = L.plan, [x, z] = P.toWorld(u, v), [x2, z2] = P.toWorld(u + du, v + dv);
        c.player.setPose({ x, z, yaw: Math.atan2(-(x2 - x), -(z2 - z)), pitch: 0, feet: L.water + Math.max(P.insideAt(u, v, below), P.heightAt(u, v)) });
      }, [u, v, below, du, dv]);
      const mid = (IN.core + IN.wall) / 2, rise = (lh.roofY - lh.terraceY) / IN.runs;
      await stand(0, Tl.tier1.half0 + 2.5, 0, -1); // 기단 위, 문 앞에서 탑 쪽으로
      await frames(page, 4);
      const in1 = await walkOn((q) => q.v < IN.wall - 0.6);
      check('큰 문으로 탑 안에 걸어 들어감', in1.v < IN.wall - 0.5 && Math.abs(in1.feet - lh.terraceY) < 0.03, `v=${in1.v.toFixed(2)} 발=${in1.feet.toFixed(2)}`);
      const atCore = await walkOn(() => false, 12);
      check('탑 안 가운데 돌기둥 앞에서 멈춤', atCore.v > IN.core && atCore.v < IN.core + 0.8 && Math.abs(atCore.feet - lh.terraceY) < 0.03, `v=${atCore.v.toFixed(2)}`);
      await inPose(mid, IN.core + 0.5, 9, 0, -1); // 비탈이 시작되는 모서리에서
      await frames(page, 4);
      const r1 = await walkOn((q) => q.v < IN.core - 3);
      check('첫 비탈을 걸어 올라감', r1.v < IN.core - 2.9 && r1.feet > lh.terraceY + 0.7 && r1.feet < lh.terraceY + 1.6, `v=${r1.v.toFixed(2)} · 기단 위에서 +${(r1.feet - lh.terraceY).toFixed(2)} m`);
      await inPose(mid, 0, 33, 0, -1); // 다섯째 비탈의 가운데(첫 비탈의 바로 위층)
      await frames(page, 4);
      const f0 = (await local()).feet;
      const r5 = await walkOn((q) => q.v < -1.5);
      check('위층 비탈에서도 그 층을 그대로 걸음', Math.abs(f0 - (lh.terraceY + 4.5 * rise)) < 0.05 && r5.feet > f0 + 0.3 && r5.feet < f0 + 0.8, `발 ${f0.toFixed(2)} → ${r5.feet.toFixed(2)}`);
      await inPose(-mid, IN.core - 2.5, 67.9, 0, 1); // 마지막 비탈의 끝머리
      await frames(page, 4);
      const up = await walkOn((q) => q.v > IN.core + 0.8);
      check('마지막 비탈을 올라 전망 마당(물낯에서 68 m)에 나옴', up.v > IN.core + 0.7 && Math.abs(up.feet - lh.roofY) < 0.03, `v=${up.v.toFixed(2)} 발=${up.feet.toFixed(2)} · 마당 ${lh.roofY.toFixed(2)}`);
      await inPose(0, Tl.tier1.half1 - 1.6, 68.01, 0, 1); // 전망 마당에서 난간벽 쪽으로
      await frames(page, 4);
      const edge2 = await walkOn(() => false, 12);
      check('전망 마당 난간벽 앞에서 멈춤(떨어지지 않음)', edge2.v < Tl.tier1.half1 + 0.35 && edge2.v > Tl.tier1.half1 - 0.8 && Math.abs(edge2.feet - lh.roofY) < 0.03, `v=${edge2.v.toFixed(2)}`);
      await inPose(-(Tl.tier1.half1 - 0.3), 4, 68.01, 1, 0); // 난간벽과 비탈길 구멍 사이의 좁은 길에서 구멍 쪽으로
      await frames(page, 4);
      const sl = await walkOn(() => false, 8);
      check('전망 마당의 비탈길 구멍 난간 앞에서 멈춤', sl.u < -IN.wall - IN.rail && Math.abs(sl.feet - lh.roofY) < 0.03, `u=${sl.u.toFixed(2)}`);
    }
    const reb = await page.evaluate(() => { const c = window.__room; return c.boat.board('home') && c.boat.state().riding; });
    check('등대 선창의 배에 다시 탐', !!reb);
  } else check('등대가 있음', false);
  // 거주지 앞 잔교로 돌아와요(뒤의 시험은 전처럼 거주지 배를 탄 채로 이어져요).
  const homeAgain = await page.evaluate(() => { const b = window.__room.boat; const ok = b.moveTo(b.home.x, b.home.z, b.home.heading, 'home'); return { ok, ...b.state() }; });
  check('배를 거주지 잔교로 되돌림', homeAgain.ok && homeAgain.riding && homeAgain.id === 'home');
  // 지도(2026-12-15): 오른쪽 위 버튼을 누르면 큰 지도가 뜨고 다 그려져요. 바깥을 누르면 닫히고, M으로 열고 Esc로 닫아요.
  // 마우스가 3D 화면에 붙잡혀 있으면(포인터 잠금) 버튼을 누를 수 없어요. 실제처럼 먼저 풀고 눌러요.
  await page.evaluate(() => document.exitPointerLock?.());
  await until(page, () => !document.pointerLockElement, null, 3000);
  await page.click('.room-map-btn');
  check('지도 버튼을 누르면 지도가 열림', await until(page, () => window.__room.map?.isOpen === true, null, 5000));
  check('지도를 다 그림', await until(page, () => window.__room.map.info().ready, null, 90000), JSON.stringify(await page.evaluate(() => window.__room.map.info().view)));
  // 확대·축소(2026-12-15): 휠과 두 손가락. 움직이는 동안 바탕 그림을 늘려 바로 보이고, 손을 떼면 그 자리를 새로 그려요.
  const mapBox = await page.evaluate(() => {
    const r = document.querySelector('.room-map-frame canvas').getBoundingClientRect();
    return { x: r.left, y: r.top, w: r.width, h: r.height };
  });
  const r0 = await page.evaluate(() => window.__room.map.info().view.radius);
  await page.mouse.move(mapBox.x + mapBox.w / 2, mapBox.y + mapBox.h / 2);
  await page.mouse.wheel(0, -400);
  const wheeled = await until(page, (r) => { const i = window.__room.map.info(); return i.free && i.view.radius < r * 0.8; }, r0, 5000);
  check('휠을 굴리면 지도가 확대됨', wheeled, `${r0} → ${await page.evaluate(() => window.__room.map.info().view.radius.toFixed(0))} m`);
  const pinch = await page.evaluate(async () => {
    const el = document.querySelector('.room-map-frame');
    const r = el.querySelector('canvas').getBoundingClientRect();
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    const ev = (type, id, x) => el.dispatchEvent(new PointerEvent(type, { pointerId: id, pointerType: 'touch', isPrimary: id === 11, clientX: x, clientY: cy, bubbles: true, cancelable: true }));
    const before = window.__room.map.info().view.radius;
    ev('pointerdown', 11, cx - 30);
    ev('pointerdown', 12, cx + 30);
    for (let k = 1; k <= 6; k++) {
      ev('pointermove', 11, cx - 30 - k * 15);
      ev('pointermove', 12, cx + 30 + k * 15);
      await new Promise((ok) => requestAnimationFrame(ok));
    }
    const during = window.__room.map.info().view.radius;
    ev('pointerup', 11, cx - 120);
    ev('pointerup', 12, cx + 120);
    return { before, during };
  });
  check('두 손가락을 벌리면 지도가 확대됨', pinch.during < pinch.before * 0.4, `${pinch.before.toFixed(0)} → ${pinch.during.toFixed(0)} m`);
  check('손을 떼면 그 자리를 새로 그림', await until(page, () => { const i = window.__room.map.info(); return i.free && i.ready; }, null, 90000));
  await page.click('.room-map-tabs button:nth-child(2)');
  check('「한강」을 누르면 원래 크기로 돌아감', await until(page, () => { const i = window.__room.map.info(); return !i.free && i.view?.radius === 1500; }, null, 5000));
  await page.mouse.click(8, 400);
  check('지도 바깥을 누르면 닫힘', await until(page, () => window.__room.map.isOpen === false, null, 5000));
  await page.keyboard.press('KeyM');
  const mOpen = await until(page, () => window.__room.map.isOpen === true, null, 5000);
  await page.keyboard.press('Escape');
  check('M으로 열고 Esc로 닫힘', mOpen && (await until(page, () => window.__room.map.isOpen === false, null, 5000)));
  // 망원경(2026-12-15): 오른쪽 위 칸을 누르면 시야가 좁아져 확대되고, 배율 칸으로 배율을 바꾸고, Z로 꺼요.
  const fit0 = await page.evaluate(() => window.__room.camera.fov);
  await page.click('.room-scope-btn');
  const scope4 = await until(page, (f) => { const i = window.__room.telescope.info(); return i.on && i.zoom === 4 && window.__room.camera.fov < f / 3.2; }, fit0, 20000);
  check('망원경 칸을 누르면 4배로 확대됨', scope4, `${fit0.toFixed(1)}° → ${(await page.evaluate(() => window.__room.camera.fov)).toFixed(1)}°`);
  await page.click('.room-scope-zoom button[data-zoom="16"]');
  check('배율 칸을 눌러 16배로 바꿈', await until(page, (f) => window.__room.telescope.info().zoom === 16 && window.__room.camera.fov < f / 12, fit0, 20000));
  await page.keyboard.press('KeyZ');
  check('Z로 끄면 시야가 돌아옴', await until(page, (f) => !window.__room.telescope.info().on && Math.abs(window.__room.camera.fov - f) < 0.5, fit0, 20000));
  // 열린 문짝은 경첩 쪽(서쪽) 벽에 붙어 있어요. 그쪽을 보고 눌러 닫아요.
  await setPose(page, { x: 1.0, z: 0.5, yaw: Math.PI / 2, pitch: -0.2 });
  await until(page, () => Math.abs(window.__room.camera.position.y - 1.6) < 0.03, null, 15000);
  await frames(page, 6);
  await page.keyboard.press('KeyE');
  check('현관문이 닫힘', await until(page, () => window.__room.state.get('door.exit.open') === false, null, 8000));

  // 손이 닿는 거리: 멀리서는 눌리지 않고, 가까이 가야 눌려요.
  const before = await state(page, 'light.desk-ceiling.on');
  await setPose(page, { x: 1.66, z: 2.0, yaw: 0, pitch: -0.197 });
  await sleep(300);
  await page.keyboard.press('KeyE');
  await sleep(300);
  check('멀리서는 스위치가 눌리지 않음', (await state(page, 'light.desk-ceiling.on')) === before);
  await setPose(page, { x: 1.66, z: 0.5, yaw: 0, pitch: -0.7 });
  await sleep(300);
  await page.keyboard.press('KeyE');
  await sleep(300);
  check('가까이 가면 스위치로 천장 등을 켜고 끔', (await state(page, 'light.desk-ceiling.on')) === !before);

  await setPose(page, { x: 3.3, z: 2.1, yaw: -2.406, pitch: -0.869 });
  await sleep(300);
  const lampBefore = await state(page, 'light.desk-lamp.on');
  await page.keyboard.press('KeyE');
  await sleep(300);
  check('스탠드를 켜고 끔', (await state(page, 'light.desk-lamp.on')) === !lampBefore);

  // 침대 방 스위치: 옷장에 걸리지 않는 자리에서 동쪽 벽의 스위치를 봐요.
  await setPose(page, { x: -0.64, z: 2.85, yaw: -1.289, pitch: -0.66 });
  await sleep(300);
  const bedBefore = await state(page, 'light.bed-ceiling.on');
  await page.keyboard.press('KeyE');
  await sleep(300);
  check('침대 방 스위치로 천장 등을 켜고 끔', (await state(page, 'light.bed-ceiling.on')) === !bedBefore);

  // 책: 책등을 눌러 꺼내고, 펴서 넘기고, 필기하고(이 기기에 저장), 책이 있던 자리를 눌러 다시 꽂아요.
  {
    const book = () => page.evaluate(() => window.__room.books.state());
    const mode = (m) => until(page, (want) => window.__room.books.state().mode === want, m, 30000);
    await setPose(page, { x: -0.95, z: 1.3, yaw: -0.502, pitch: -0.47 });
    await sleep(300);
    await page.keyboard.press('KeyE');
    check('책등을 눌러 책을 꺼냄', (await mode('closed')) && (await book()).held === 'hightop-physics');
    await page.evaluate(() => window.__room.books.open());
    check('책을 폄', await mode('open'));
    await page.evaluate(() => window.__room.books.turn(1));
    check('쪽을 넘김', (await until(page, () => window.__room.books.state().spread === 1 && window.__room.books.state().mode === 'open', null, 30000)));
    await page.evaluate(() => window.__room.books.write(true));
    await until(page, () => window.__room.books.state().writing && window.__room.books.state().mode === 'open', null, 30000);
    const line = await page.evaluate(() => [0, 1, 2, 3, 4, 5].map((i) => window.__room.books.screenOf('right', 0.2 + i * 0.1, 0.3)));
    await page.mouse.move(line[0].x, line[0].y);
    await page.mouse.down();
    for (const p of line) await page.mouse.move(p.x, p.y, { steps: 3 });
    await page.mouse.up();
    check('쪽 위를 끌어 필기함', (await book()).strokes === 1, JSON.stringify(await book()));
    check('필기를 이 기기에 저장함', await until(page, () => window.__room.books.state().saved >= 1, null, 5000));
    check('필기하는 동안 둘러보지 않음', Math.abs((await pose(page)).yaw - -0.502) < 0.01);
    await page.evaluate(() => window.__room.books.undo());
    check('되돌리기로 필기를 지움', (await book()).strokes === 0);
    await page.evaluate(() => window.__room.books.write(false));
    await until(page, () => !window.__room.books.state().writing && window.__room.books.state().mode === 'open', null, 30000);
    await page.evaluate(() => window.__room.books.close());
    await mode('closed');
    await page.keyboard.press('KeyE');
    check('책이 있던 자리를 눌러 다시 꽂음', (await mode('idle')) && (await book()).held === null);
    // 든 책은 책장의 다른 빈 곳을 눌러도 꽂혀요(제자리가 아니어도 돼요).
    await setPose(page, { x: -0.95, z: 1.3, yaw: -0.502, pitch: -0.47 });
    await sleep(300);
    await page.keyboard.press('KeyE');
    await mode('closed');
    await setPose(page, { x: -0.95, z: 1.3, yaw: -Math.PI / 2, pitch: -0.523 });
    await sleep(300);
    await page.keyboard.press('KeyE');
    const moved = await page.evaluate(() => { try { return JSON.parse(localStorage.getItem('room-book-places-v1') || '{}')['hightop-physics']; } catch { return null; } });
    check('책장의 다른 빈 곳을 눌러 꽂음', (await mode('idle')) && moved && moved.z > 1.0, JSON.stringify(moved));
    // 책상에 놓기: 든 책으로 책상 윗면을 누르면 그 자리에 놓이고, 거기서 펴고 넘기고, '책 들기'로 다시 들어요.
    await page.evaluate(() => window.__room.books.take('xistory-calculus1'));
    await mode('closed');
    await setPose(page, { x: 2.6, z: 3.35, yaw: 0, pitch: -0.97 });
    await sleep(300);
    await page.keyboard.press('KeyE');
    const desk = await page.evaluate(() => window.__room.layout.FURNITURE.desk);
    await mode('closed');
    const placed = await book();
    check('든 책으로 책상을 눌러 내려놓음', placed.onDesk && placed.spot && placed.spot[0] > desk.x0 && placed.spot[0] < desk.x1 && placed.spot[1] > desk.z0 && placed.spot[1] < desk.z1, JSON.stringify(placed));
    await page.evaluate(() => window.__room.books.open());
    check('책상 위에서 책을 폄', (await mode('open')) && (await book()).onDesk);
    await page.evaluate(() => window.__room.books.turn(1));
    check('책상 위에서 쪽을 넘김', await until(page, () => window.__room.books.state().spread === 1 && window.__room.books.state().mode === 'open', null, 30000));
    await setPose(page, { x: 0.8, z: 2.0, yaw: 0, pitch: 0 });
    await frames(page, 3);
    check('멀어지면 책상 위 책 버튼이 사라짐', (await book()).nearDesk === false);
    await setPose(page, { x: 2.6, z: 3.35, yaw: 0, pitch: -0.97 });
    await frames(page, 3);
    await page.evaluate(() => window.__room.books.pickUp());
    check('책상 위 책을 덮고 다시 손에 듦', (await mode('closed')) && !(await book()).onDesk);
    await page.evaluate(() => window.__room.books.putBack());
    check('다시 든 책을 꽂음', (await mode('idle')) && (await book()).held === null);
  }

  // 옷장: 문을 보고 누르면 열리고, 다시 누르면 닫혀요.
  await setPose(page, { x: -1.15, z: 1.8, yaw: -Math.PI / 2, pitch: -0.25 });
  await frames(page, 3);
  await page.keyboard.press('KeyE');
  check('옷장 문이 열림', (await state(page, 'wardrobe.north.open')) === true);
  await sleep(1500);
  await frames(page, 3);
  await page.keyboard.press('KeyE');
  await sleep(300);
  const wardrobe = await page.evaluate(() => [window.__room.state.get('wardrobe.north.open'), window.__room.state.get('wardrobe.south.open')]);
  check('열린 옷장의 안쪽을 누르면 닫힘', wardrobe[0] === false && !wardrobe[1], JSON.stringify(wardrobe));

  // 블라인드: 날개 쪽을 누르면 한 칸 올리고, 빈 창을 누르면 한 칸 내려요. 다 올리면 어디를 눌러도 내려요.
  const blind = () => page.evaluate(() => ({ target: window.__room.state.get('blind.south.raised'), now: window.__room.state.get('blind.south.t') }));
  const blindAt = (v) => until(page, (x) => Math.abs(window.__room.state.get('blind.south.t') - Math.min(Math.max(x, 0.0025), 0.87)) < 0.02, v, 20000);
  await setPose(page, { x: 1.1, z: 2.2, yaw: Math.PI, pitch: 0.1 });
  await frames(page, 3);
  await page.keyboard.press('KeyE');
  await sleep(300);
  check('멀리서는 블라인드가 움직이지 않음', (await blind()).target === 0.5);
  await setPose(page, { x: 1.5, z: 3.3, yaw: Math.PI, pitch: 0.3 }); // 날개가 걸린 위쪽을 봐요(가운데 잠금쇠 줄은 창 여닫기예요)
  await frames(page, 3);
  await page.keyboard.press('KeyE');
  check('블라인드를 다 올림', (await blind()).target === 1 && (await blindAt(1)), JSON.stringify(await blind()));
  await page.keyboard.press('KeyE');
  check('다 올린 블라인드를 누르면 반쯤 내려옴', (await blind()).target === 0.5 && (await blindAt(0.5)), JSON.stringify(await blind()));
  await setPose(page, { x: 1.5, z: 3.3, yaw: Math.PI, pitch: -0.4 }); // 날개 아래 빈 창을 봐요
  await frames(page, 3);
  await page.keyboard.press('KeyE');
  check('빈 창을 누르면 블라인드를 다 내림', (await blind()).target === 0 && (await blindAt(0)), JSON.stringify(await blind()));
  await page.keyboard.press('KeyE');
  check('다 내린 블라인드를 누르면 반쯤 올라감', (await blind()).target === 0.5 && (await blindAt(0.5)), JSON.stringify(await blind()));

  // 창: 잠금쇠 언저리를 누르면 방 쪽 짝이 밀려 열리고, 다시 누르면 닫혀요.
  {
    const south = layout.WINDOWS.find((w) => w.id === 'south');
    const meet = (south.a0 + south.a1) / 2 + 0.025;
    await setPose(page, { x: meet - 0.04, z: 3.4, yaw: Math.PI, pitch: Math.atan2(1.45 - 1.6, 3.8 - 3.4) });
    await frames(page, 3);
    await page.keyboard.press('KeyE');
    check('잠금쇠 쪽을 눌러 창을 엶', (await state(page, 'window.south.open')) === true);
    await sleep(1500);
    await setPose(page, { x: meet - 0.04 + Math.min(meet - (south.a0 + 0.06) - 0.03, south.a1 - 0.06 - meet), z: 3.4, yaw: Math.PI, pitch: Math.atan2(1.45 - 1.6, 3.8 - 3.4) });
    await frames(page, 3);
    await page.keyboard.press('KeyE');
    check('밀려간 손잡이를 다시 눌러 창을 닫음', (await state(page, 'window.south.open')) === false);
  }

  // 사이 문: 닫으면 막히고, 열면 지나가요.
  await setPose(page, { x: -0.6, z: 3.2, yaw: Math.PI, pitch: -0.25 });
  await frames(page, 3);
  await page.keyboard.press('KeyE');
  check('사이 문을 닫음', await until(page, () => window.__room.state.get('door.between.t') === 0));
  await setPose(page, { x: -0.7, z: 3.3, yaw: -Math.PI / 2, pitch: -0.2 });
  await page.keyboard.down('KeyW');
  await sleep(4000);
  await page.keyboard.up('KeyW');
  const pd = await pose(page);
  check('닫힌 문에 막힘', pd.x < -0.14, `x=${pd.x.toFixed(2)}`);
  await page.keyboard.press('KeyE');
  check('사이 문을 다시 엶', await until(page, () => window.__room.state.get('door.between.t') === 1));
  await page.keyboard.down('KeyW');
  const through = await until(page, () => window.__room.player.getPose().x > 0.4);
  await page.keyboard.up('KeyW');
  check('열린 문으로 책상 방에 들어감', through);
  await desk.close();

  // ── 다시 열면 있던 층에서 시작해요(2026-12-16): 1층 빈 집에 서 있다가 다시 열어요.
  const memCtx = await browser.newContext({ viewport: { width: 480, height: 360 } });
  const mp = await open(memCtx, '?debug=1&t=12:20');
  await until(mp, () => window.__room.collision.outsideReady, null, 30000);
  await setPose(mp, { x: -1.2, z: 3.6, yaw: Math.PI / 2, pitch: 0, feet: -5.32 });
  const wrote = await until(mp, () => { try { return Math.abs(JSON.parse(localStorage.getItem('room-pose')).feet + 5.32) < 0.05; } catch { return false; } }, null, 20000);
  await mp.reload({ waitUntil: 'load' });
  await mp.waitForFunction('window.__room && window.__room.player && window.__room.collision.outsideReady', null, { timeout: 90000 }).catch(() => {});
  await frames(mp, 6);
  const back = await mp.evaluate(() => ({ ...window.__room.player.getPose(), feet: window.__room.player.feet }));
  check('다시 열면 있던 층(1층)에서 시작함', wrote && Math.abs(back.feet + 5.32) < 0.05 && Math.abs(back.x + 1.2) < 0.3 && Math.abs(back.z - 3.6) < 0.3,
    `x ${back.x.toFixed(2)} z ${back.z.toFixed(2)} 발 ${back.feet.toFixed(2)}`);
  // 걸을 수 있는 범위 밖(숲 속)에 저장된 자리는 방의 처음 자리로 돌아와야 해요(2026-12-16, 사용자가 갇혔던 일).
  await mp.evaluate(() => localStorage.setItem('room-pose', JSON.stringify({ ...JSON.parse(localStorage.getItem('room-pose') ?? '{}'), x: -60, z: -420, yaw: 0, pitch: 0, feet: -5.6 })));
  await mp.reload({ waitUntil: 'load' });
  await mp.waitForFunction('window.__room && window.__room.player && window.__room.collision.outsideReady', null, { timeout: 90000 }).catch(() => {});
  await frames(mp, 6);
  const freed = await mp.evaluate(() => ({ ...window.__room.player.getPose(), feet: window.__room.player.feet }));
  check('걸을 수 없는 먼 곳에 저장된 자리는 방의 처음 자리로 돌아옴', Math.abs(freed.x - 1.01) < 0.3 && Math.abs(freed.z - 0.55) < 0.3 && Math.abs(freed.feet) < 0.05,
    `x ${freed.x.toFixed(2)} z ${freed.z.toFixed(2)} 발 ${freed.feet.toFixed(2)}`);
  await memCtx.close();

  // ── 배의 자리도 기억해요(2026-12-16): 뭍에 배를 대고 내린 뒤 다시 열면 배도 나도 그 자리에 있어요.
  // (시각을 바꿔 보는 주소에서는 기억하지 않아서, 이 시험만 실제 시각으로 열어요.)
  const boatCtx = await browser.newContext({ viewport: { width: 480, height: 360 } });
  const bp = await open(boatCtx, '?debug=1&gi=0&post=0');
  await until(bp, () => window.__room.collision.outsideReady && window.__room.boat, null, 30000);
  const beached = await bp.evaluate(() => {
    const b = window.__room.boat, n = [0.71, 0.71];
    let x = -205, z = 165;
    for (let i = 0; i < 400 && !(b.level(x, z).depth < 0); i++) { x += n[0] * 0.25; z += n[1] * 0.25; }
    let moved = false;
    for (let s = 0; s < 12 && !moved; s += 0.1) moved = b.moveTo(x + n[0] * s, z + n[1] * s, (3 * Math.PI) / 4, 'home');
    return moved && b.board('home');
  });
  await sleep(600);
  await until(bp, () => window.__room.boat.state().canLeave, null, 5000);
  await bp.keyboard.press('Space');
  await until(bp, () => window.__room.player.resting === null, null, 8000);
  const wasAt = await bp.evaluate(() => ({ me: window.__room.player.getPose(), boat: window.__room.boat.boats().find((b) => b.id === 'home') }));
  const written = await until(bp, (q) => {
    try {
      const b = JSON.parse(localStorage.getItem('room-boats')).boats.home, me = JSON.parse(localStorage.getItem('room-pose'));
      return Math.abs(b.x - q.boat.x) < 0.05 && !!b.a && Math.abs(me.x - q.me.x) < 0.05 && Math.abs(me.z - q.me.z) < 0.05;
    } catch { return false; }
  }, wasAt, 20000);
  await bp.reload({ waitUntil: 'load' });
  await bp.waitForFunction('window.__room && window.__room.player && window.__room.boat && window.__room.collision.outsideReady', null, { timeout: 90000 }).catch(() => {});
  await frames(bp, 6);
  const nowAt = await bp.evaluate(() => ({ me: window.__room.player.getPose(), boat: window.__room.boat.boats().find((b) => b.id === 'home') }));
  check('다시 열면 뭍에 댄 배와 내가 그 자리에 있음', beached && written && !!nowAt.boat.anchor && Math.hypot(nowAt.boat.x - wasAt.boat.x, nowAt.boat.z - wasAt.boat.z) < 1 && Math.hypot(nowAt.me.x - wasAt.me.x, nowAt.me.z - wasAt.me.z) < 0.3,
    `배 ${nowAt.boat.x.toFixed(1)}, ${nowAt.boat.z.toFixed(1)} · 나 ${nowAt.me.x.toFixed(1)}, ${nowAt.me.z.toFixed(1)}`);
  // 배를 탄 채 나갔다가 다시 열면 그 배에 다시 앉아 있어요.
  await bp.evaluate(() => { const b = window.__room.boat; b.board('home'); const s = b.state(); b.moveTo(s.x + 14, s.z + 14, s.heading, 'home'); });
  await until(bp, () => { try { return JSON.parse(localStorage.getItem('room-boats')).riding === 'home'; } catch { return false; } }, null, 20000);
  await sleep(4500); // 옮긴 자리가 적힐 때까지(4초마다)
  await bp.evaluate(() => window.dispatchEvent(new Event('pagehide')));
  await bp.reload({ waitUntil: 'load' });
  await bp.waitForFunction('window.__room && window.__room.player && window.__room.boat && window.__room.collision.outsideReady', null, { timeout: 90000 }).catch(() => {});
  const reseated = await until(bp, () => window.__room.player.resting === 'sit' && window.__room.boat.state().riding, null, 20000);
  check('배를 탄 채 나갔다 다시 열면 그 배에 앉아 있음', reseated, JSON.stringify(await bp.evaluate(() => { const s = window.__room.boat.state(); return [s.id, +s.x.toFixed(1), +s.z.toFixed(1)]; })));
  await boatCtx.close();

  // ── 주소의 # 값
  const hashCtx = await browser.newContext({ viewport: { width: 480, height: 360 } });
  const hp = await open(hashCtx, '?debug=1#t-2100--lights-off');
  const sunEl = await hp.evaluate(() => window.__room.sun.elevation);
  check('# 값으로 시각을 밤으로 바꿈', sunEl < -10, `해 고도 ${sunEl.toFixed(1)}°`);
  await frames(hp, 4);
  check('후처리와 반사광을 켠 채로 오류 없이 그려짐', (await hp.evaluate(() => window.__errors.length === 0 && !!window.__room.post && !!window.__room.gi)));
  check('# 값으로 불을 끔', (await state(hp, 'light.desk-ceiling.on')) === false);
  await hashCtx.close();

  // ── 터치 (아이패드 크기)
  const pad = await browser.newContext({ viewport: { width: 1024, height: 768 }, hasTouch: true, isMobile: true });
  const tp = await open(pad, '?debug=1&t=12:20&post=0');
  const touch = (type, id, x, y) => tp.evaluate(([t, i, cx, cy]) => {
    document.getElementById('view').dispatchEvent(new PointerEvent(t, { pointerId: i, pointerType: 'touch', clientX: cx, clientY: cy, bubbles: true, cancelable: true, isPrimary: true }));
  }, [type, id, x, y]);
  check('점프·수그리기·달리기·앉기 버튼이 보임', (await tp.locator('.room-actions button').count()) === 4);
  // 달리기는 버튼으로만 켜져요. 이동 막대를 끝까지 밀어도 걷기예요.
  const label = () => tp.evaluate(() => document.querySelector('.room-move-label').textContent);
  check('처음에는 걷기로 표시', (await label()) === '걷기');
  await tp.locator('.room-actions button').nth(2).dispatchEvent('pointerdown');
  check('달리기 버튼을 켜면 달리기로 표시', (await label()) === '달리기' && (await tp.evaluate(() => window.__room.player.running)) === true);
  await tp.locator('.room-actions button').nth(2).dispatchEvent('pointerdown');
  check('다시 누르면 걷기로 돌아옴', (await label()) === '걷기' && (await tp.evaluate(() => window.__room.player.running)) === false);
  const t0 = await pose(tp);
  const home = await tp.evaluate(() => window.__room.player.stickHome);
  check('이동 막대가 왼쪽 아래에 늘 보임', !!home && (await tp.evaluate(() => document.querySelector('.room-hud-stick').classList.contains('is-on'))));
  // 이동 막대 밖의 왼쪽 화면을 끌면 걷지 않고 둘러봐요.
  const yawA = (await pose(tp)).yaw;
  await touch('pointerdown', 10, 150, 250);
  await touch('pointermove', 10, 230, 250);
  await touch('pointerup', 10, 230, 250);
  await sleep(500);
  const afterLook = await pose(tp);
  check('막대 밖 왼쪽 화면은 둘러보기', Math.abs(afterLook.yaw - yawA) > 0.2 && Math.hypot(afterLook.x - t0.x, afterLook.z - t0.z) < 0.05);
  await setPose(tp, { x: t0.x, z: t0.z, yaw: t0.yaw, pitch: t0.pitch });
  await touch('pointerdown', 11, home.x, home.y);
  await touch('pointermove', 11, home.x, home.y - 200);
  check('이동 막대를 끝까지 밀어도 걷기', (await tp.evaluate(() => window.__room.player.running)) === false);
  const moved = await until(tp, (z) => window.__room.player.getPose().z > z + 0.3, t0.z);
  await touch('pointerup', 11, home.x, home.y - 200);
  check('이동 막대를 끌어 걸음', moved);
  const y0 = (await pose(tp)).yaw;
  await touch('pointerdown', 12, 800, 400);
  await touch('pointermove', 12, 700, 400);
  await touch('pointerup', 12, 700, 400);
  const y1 = (await pose(tp)).yaw;
  check('오른쪽을 끌어 둘러봄', Math.abs(y1 - y0) > 0.2, `${(y1 - y0).toFixed(2)} rad`);
  await setPose(tp, { x: 1.66, z: 0.5, yaw: 0, pitch: -0.675 }); // 화면 가운데가 스위치를 봐요
  await frames(tp, 3);
  check('터치 화면에서도 손이 닿는 물건의 이름이 뜸', await until(tp, () => /불 (켜기|끄기)/.test(document.querySelector('.room-hud-prompt')?.textContent || '') && document.querySelector('.room-hud-prompt').classList.contains('is-on')));
  const pt = await tp.evaluate(() => {
    const r = window.__room, v = r.camera.position.clone().set(1.66, 1.2, 0.004).project(r.camera);
    const rect = r.canvas.getBoundingClientRect();
    return { x: rect.left + ((v.x + 1) / 2) * rect.width, y: rect.top + ((1 - v.y) / 2) * rect.height };
  });
  const sw0 = await state(tp, 'light.desk-ceiling.on');
  // 톡 누르기는 누름과 뗌을 한 번에 보내요(화면이 느리게 그려지는 환경에서도 짧은 누름으로 읽히게).
  await tp.evaluate(([cx, cy]) => {
    const view = document.getElementById('view');
    for (const t of ['pointerdown', 'pointerup']) view.dispatchEvent(new PointerEvent(t, { pointerId: 13, pointerType: 'touch', clientX: cx, clientY: cy, bubbles: true, cancelable: true, isPrimary: true }));
  }, [pt.x, pt.y]);
  await sleep(300);
  check('스위치를 톡 눌러 등을 켜고 끔', (await state(tp, 'light.desk-ceiling.on')) === !sw0);
  await tp.locator('.room-actions button').nth(1).dispatchEvent('pointerdown');
  check('버튼으로 수그림', await until(tp, () => window.__room.camera.position.y < 1.05));
  await tp.screenshot({ path: process.argv[2] || '/dev/null' }).catch(() => {});
  check('터치 화면에서도 오류 없음', (await tp.evaluate(() => window.__errors.length)) === 0);
  await pad.close();

  // ── 화면 밝기: 밤에 어두운 창을 가까이서 바라봐도 방이 갑자기 밝아지면 안 돼요.
  const night = await browser.newContext({ viewport: { width: 480, height: 360 } });
  const np = await open(night, '?debug=1&t=21:00&lights=on&post=0');
  const exposureAt = async (p) => {
    await setPose(np, p);
    // 화면이 느리면 둘레 여섯 방향을 다 재는 데 여러 초가 걸려요. 그래서 시간과 함께 그린 장수도 기다리고,
    // 두 번 잇달아 거의 그대로일 때 자리 잡은 것으로 봐요.
    let last = 0, calm = 0;
    for (let i = 0; i < 30; i++) {
      await sleep(1000);
      await frames(np, 8);
      const now = await np.evaluate(() => window.__room.renderer.toneMappingExposure);
      calm = last && Math.abs(now - last) / last < 0.01 ? calm + 1 : 0;
      if (calm >= 2) return now;
      last = now;
    }
    return last;
  };
  const near = { x: 1.1, z: 2.9 }; // 남쪽 창 바로 앞
  const eRoom = await exposureAt({ ...near, yaw: 0, pitch: 0 });
  const eWindow = await exposureAt({ ...near, yaw: Math.PI, pitch: 0 });
  const eFloor = await exposureAt({ ...near, yaw: Math.PI, pitch: -1 });
  const spread = Math.max(eRoom, eWindow, eFloor) / Math.min(eRoom, eWindow, eFloor);
  check('어두운 창을 봐도 화면 밝기가 그대로임', spread < 1.15, `방 ${eRoom.toFixed(2)} · 창 ${eWindow.toFixed(2)} · 바닥 ${eFloor.toFixed(2)}`);

  // ── 밤에 불을 다 끄면 방이 캄캄해야 해요(창으로 드는 아주 약한 밤하늘빛만 남아요). 다시 켜면 밝아져야 해요.
  // 둘레에서 잰 밝기에 노출을 곱한 값(화면에 나오는 밝기)으로 봐요. 0.02면 화면에서 거의 검정이에요.
  const around = () => np.evaluate(() => {
    const c = window.__room;
    const s = Float32Array.from(c.exposure.samples).sort();
    const e = c.renderer.toneMappingExposure;
    return { mid: s[s.length >> 1] * e, high: s[Math.floor(s.length * 0.8)] * e, exposure: e, pending: c.gi.pending };
  });
  const lamps = (on) => np.evaluate((v) => {
    for (const l of window.__room.layout.LIGHTS) window.__room.state.set(`light.${l.id}.on`, v);
    window.__room.invalidate('gi');
  }, on);
  const show = (a) => `가운데 ${a.mid.toFixed(4)} · 밝은 쪽 ${a.high.toFixed(4)} · 노출 ${a.exposure.toFixed(2)} · 남은 계산 ${a.pending}`;
  const middle = { x: 1.6, z: 1.9, yaw: 0, pitch: 0 }; // 책상 방 가운데
  await np.evaluate(() => window.__room.gi.finish());
  await exposureAt(middle);
  const lit = await around();
  check('밤에 등을 켠 방은 밝음', lit.mid > 0.1, show(lit));
  await lamps(false);
  // 등이 꺼지고 둘레를 한 바퀴 다시 잴 때까지 기다려요(실제 기기에서는 곧바로지만, 시험 환경은 초당 3장쯤이라 느려요).
  await until(np, () => {
    const c = window.__room;
    const s = Float32Array.from(c.exposure.samples).sort();
    return s[Math.floor(s.length * 0.8)] * c.renderer.toneMappingExposure < 0.02;
  }, null, 12000);
  const justOff = await around();
  check('불을 끄면 바로 어두워짐', justOff.high < 0.02, show(justOff));
  await np.evaluate(() => window.__room.gi.finish());
  await exposureAt(middle);
  const dark = await around();
  check('불을 다 끈 밤의 방은 캄캄함', dark.high < 0.02 && dark.exposure < 2.6, show(dark));
  // 등이 서서히 켜지고 꺼지는 동안에는 반사광을 매 장면 처음부터 다시 계산해요. 시험 브라우저는 느려서
  // 그 전환이 몇 초씩 걸리기도 하니, 계산을 끝낸 뒤에도 다시 시작되지 않을 때까지 기다려요.
  const settleGi = async () => {
    for (let i = 0; i < 30; i++) {
      await np.evaluate(() => window.__room.gi.finish());
      await sleep(800);
      if (await np.evaluate(() => window.__room.gi.pending === 0)) return;
    }
  };
  await lamps(true);
  await settleGi();
  await exposureAt(middle);
  const again = await around();
  check('다시 켜면 밝아짐', again.mid > 0.1 && Math.abs(again.mid - lit.mid) / lit.mid < 0.2, show(again));
  // 옆방 등만 켜 두면 이 방은 문으로 드는 빛만 받아서 어두워야 해요(집 전체에 고르게 더하는 빛이 없어야 해요).
  await np.evaluate(() => {
    for (const l of window.__room.layout.LIGHTS) window.__room.state.set(`light.${l.id}.on`, l.id === 'bed-ceiling');
    window.__room.invalidate('gi');
  });
  await settleGi();
  await exposureAt(middle);
  await sleep(3000);
  const nextDoor = await around();
  check('옆방 등만 켜면 이 방은 어두움', nextDoor.mid < 0.1 && nextDoor.mid > 0.002, show(nextDoor));
  // 가로등은 해가 지면 켜져요.
  const lampOn = await np.evaluate(() => window.__room.scene.getObjectByName('outside-lamp-pools')?.material.uniforms.uLampOn.value ?? -1);
  check('밤에는 가로등이 켜져 있음', lampOn > 0.99, `켜진 정도 ${lampOn}`);
  check('밤 화면에서도 오류 없음', (await np.evaluate(() => window.__errors.length)) === 0);
  await night.close();
} finally {
  await browser.close();
  await server.close();
}
console.log(failed ? `실패 ${failed}건` : '모두 통과');
process.exit(failed ? 1 : 0);
