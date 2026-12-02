#!/usr/bin/env node
// 정해 둔 자리 × 시각으로 화면을 찍어요.
//   node tools/capture.mjs --out captures --spots entry,desk --times noon,night --size 683x512 --extra "lights=on"
import { createRequire } from 'node:module';
import { mkdir, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { build } from './build.mjs';
import { startServer } from './serve.mjs';
import * as layout from '../src/layout.js';

const { chromium } = createRequire(import.meta.url)('playwright');

function arg(name, fallback) {
  const i = process.argv.indexOf(`--${name}`);
  return i > 0 && process.argv[i + 1] ? process.argv[i + 1] : fallback;
}

const out = resolve(arg('out', 'captures'));
const spots = arg('spots', layout.CAPTURE_SPOTS.map((s) => s.id).join(',')).split(',');
const times = arg('times', layout.CAPTURE_TIMES.map((t) => t.id).join(',')).split(',');
const [width, height] = arg('size', '1366x1024').split('x').map(Number);
const extra = arg('extra', '');

await mkdir(out, { recursive: true });
await build({ minify: false, sourcemap: false });
const server = await startServer({ port: 0, rebuild: false, quiet: true });
const browser = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const manifest = [];
let failed = 0;

try {
  const page = await browser.newPage({ viewport: { width, height }, deviceScaleFactor: 1 });
  const logs = [];
  page.on('pageerror', (e) => logs.push(String(e)));
  page.on('console', (m) => { if (m.type() === 'error') logs.push(m.text()); });
  for (const spot of spots) {
    for (const id of times) {
      const t = layout.CAPTURE_TIMES.find((x) => x.id === id);
      const time = t ? t.time : id; // 이름 대신 2026-12-02T16:45 같은 시각을 바로 줘도 돼요
      logs.length = 0;
      const url = `${server.url}/?capture=1&cam=${spot}&t=${encodeURIComponent(time)}${extra ? '&' + extra : ''}`;
      const started = Date.now();
      await page.goto(url, { waitUntil: 'load' });
      await page.waitForFunction('window.__captureReady === true', null, { timeout: 180000 });
      const info = await page.evaluate(() => ({ ...window.__captureInfo, errors: window.__errors }));
      const file = join(out, `${spot}-${id.replace(/[^0-9A-Za-z-]/g, '')}.png`);
      await writeFile(file, await page.screenshot({ type: 'png' }));
      const errs = [...info.errors, ...logs];
      if (errs.length) failed++;
      manifest.push({ spot, time: id, file, ms: Date.now() - started, ...info, errors: errs });
      console.log(`${spot} ${id}: 해 방위각 ${info.sun.azimuth.toFixed(1)}° 고도 ${info.sun.elevation.toFixed(1)}° · 그리기 ${info.calls}번 · 삼각형 ${info.triangles} · ${Date.now() - started} ms${errs.length ? ' · 오류: ' + errs[0] : ''}`);
    }
  }
} finally {
  await browser.close();
  await server.close();
}
await writeFile(join(out, 'manifest.json'), JSON.stringify(manifest, null, 1));
if (failed) {
  console.error(`오류가 난 화면이 ${failed}장 있어요.`);
  process.exit(1);
}
