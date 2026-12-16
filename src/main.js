// 시작하는 곳이에요. 방을 만들고, 매 프레임 움직이고 그려요.
import { Vector3 } from 'three';
import { parseParams, mergeSearch } from './app/params.js';
import { createContext, DEFAULT_FOV } from './app/context.js';
import { formatClock, kstIso } from './app/time.js';
import { PARTS } from './parts.js';
import * as shell from './world/shell.js';
import * as lighting from './lighting/basic.js';
import { createPost } from './render/post.js';
import { applyShaderFixes } from './render/shaderFixes.js';
import { decorate } from './materials/textures.js';
import { applyPending } from './ui/backup.js';

const errors = (window.__errors = []);
window.addEventListener('error', (e) => errors.push(String(e.message || e.error)));
window.addEventListener('unhandledrejection', (e) => errors.push(String(e.reason)));

const boot = document.getElementById('boot');

function start() {
  // 「설정」에서 가져온 저장 파일이 있으면, 방이 저장값을 읽기 전에 풀어요(src/ui/backup.js).
  try { applyPending(localStorage); } catch { /* 저장소를 쓸 수 없는 브라우저 */ }
  const params = parseParams(mergeSearch(location.search, location.hash));
  const canvas = document.getElementById('view');
  applyShaderFixes(); // 재질이 만들어지기 전에
  const ctx = createContext({ canvas, params });
  decorate(ctx.materials);
  ctx.post = createPost(ctx);
  if (params.debug || params.capture) window.__room = ctx;

  // 조명을 가장 먼저 움직여야 다른 것들이 그 프레임의 해 위치를 읽어요.
  // 조명과 벽이 실패하면 방을 열 수 없어서 멈춰요. 물건 하나가 실패하면 그 물건만 빼고 열어요.
  const parts = [];
  for (const module of [lighting, shell, ...PARTS]) {
    let part;
    try {
      part = module.create(ctx);
    } catch (e) {
      if (module === lighting || module === shell) throw e;
      errors.push('물건 하나를 만들지 못했어요: ' + String(e && e.stack ? e.stack : e));
      continue;
    }
    if (!part) continue;
    if (part.object3d) ctx.scene.add(part.object3d);
    parts.push(part);
  }

  // 찍는 자리에서 시작하기 (cam=이름)
  const spot = params.cam ? ctx.layout.CAPTURE_SPOTS.find((s) => s.id === params.cam) : null;
  if (spot) {
    const dir = new Vector3(spot.look[0] - spot.pos[0], spot.look[1] - spot.pos[1], spot.look[2] - spot.pos[2]).normalize();
    const pose = { x: spot.pos[0], z: spot.pos[2], yaw: Math.atan2(-dir.x, -dir.z), pitch: Math.asin(dir.y) };
    ctx.player.setPose(pose);
    if (params.capture) {
      ctx.camera.position.set(...spot.pos);
      ctx.camera.fov = spot.fov ?? DEFAULT_FOV;
      ctx.camera.updateProjectionMatrix();
    }
  }

  // 주소 값을 잘못 썼으면 한 알림에 모아 알려요.
  const warnings = [...params.warnings];
  if (params.cam && !spot) warnings.push(`cam=${params.cam} 자리를 몰라요(${ctx.layout.CAPTURE_SPOTS.map((s) => s.id).join(', ')} 가운데 하나).`);
  if (warnings.length) ctx.hud.toast(warnings.join('\n'), 6000);

  // 주소의 # 값이 바뀌면 새 값으로 다시 시작해요.
  window.addEventListener('hashchange', () => location.reload());

  const debug = params.debug ? makeDebug(ctx) : null;
  let last = performance.now();
  let frames = 0;
  const startedAt = last;

  function frame(now) {
    requestAnimationFrame(frame);
    const dt = Math.min(0.1, Math.max(0, (now - last) / 1000));
    const frameMs = now - last;
    last = now;

    // 한 프레임에서 오류가 나도 다음 프레임은 계속 그려요. 같은 오류를 매 프레임 쌓지 않게 처음 몇 번만 적어요.
    try {
      ctx.time.update(dt);
      ctx.weather.update(dt);
      for (const part of parts) part.update?.(dt);
      ctx.player.update(dt);
      if (spot && params.capture) ctx.camera.position.set(...spot.pos);
      for (const part of parts) part.afterPlayer?.(dt);
      ctx.runUpdaters(dt);
      ctx.interact.update?.(dt);
      ctx.hud.update(dt);
    } catch (e) {
      frameError(e);
    }
    try {
      ctx.view.render(ctx.scene, ctx.camera);
    } catch (e) {
      frameError(e);
    }
    // 처음 여는 반사광 계산처럼 잠깐 느린 것을 기기가 느린 것으로 알고 화질을 낮추지 않게, 그동안은 세지 않아요.
    if (!ctx.gi?.busy) ctx.view.adapt(frameMs);
    debug?.(frameMs);

    frames++;
    if (frames === 2 && boot) {
      boot.classList.add('done');
      setTimeout(() => boot.remove(), 600);
    }
    // 화면 찍기: 준비가 다 끝나고 몇 장 그린 뒤에 알려요.
    if (params.capture && !window.__captureReady && frames >= 6 && ctx.busyCount === 0) {
      window.__captureInfo = {
        spot: params.cam,
        time: kstIso(ctx.time.now()),
        sun: { azimuth: ctx.sun.azimuth, elevation: ctx.sun.elevation },
        ...ctx.view.stats(),
        settleMs: Math.round(now - startedAt),
      };
      window.__captureReady = true;
    }
  }
  let frameErrors = 0;
  function frameError(e) {
    frameErrors++;
    if (frameErrors <= 3) errors.push(String(e && e.stack ? e.stack : e));
    // 아직 처음 화면(준비 글)이 남아 있으면 그 자리에 알려요.
    if (boot && !boot.classList.contains('done')) {
      boot.textContent = '방을 그리는 데 문제가 생겼어요.\n' + String(e && e.message ? e.message : e);
    }
  }

  requestAnimationFrame(frame);
}

// 진단 화면 (debug=1): 아이패드에서 생긴 문제를 멀리서 알아보는 데 써요.
function makeDebug(ctx) {
  const el = document.createElement('pre');
  el.style.cssText =
    'position:fixed;left:calc(8px + env(safe-area-inset-left,0px));top:calc(76px + env(safe-area-inset-top,0px));margin:0;padding:8px 10px;' +
    'background:rgba(0,0,0,0.6);color:#e8f0e8;font:11px/1.45 ui-monospace,Menlo,monospace;border-radius:8px;pointer-events:none;z-index:9;white-space:pre-wrap;max-width:70vw';
  document.body.appendChild(el);
  const gl = ctx.view.gl;
  const info = gl.getExtension('WEBGL_debug_renderer_info');
  const gpu = info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER);
  const ext = (name) => (gl.getExtension(name) ? '됨' : '안 됨');
  let acc = 0, n = 0, shown = 0;
  return (frameMs) => {
    acc += frameMs;
    n++;
    if (acc < 500) return;
    const ms = acc / n;
    acc = 0;
    n = 0;
    const s = ctx.view.stats();
    const pose = ctx.player.getPose();
    el.textContent = [
      `그리는 장치: ${gpu}`,
      `한 장 ${ms.toFixed(1)} ms (초당 ${(1000 / ms).toFixed(0)}장) · 화소 배율 ${ctx.view.pixelRatio.toFixed(2)} · 품질 ${ctx.quality.tier}${ctx.view.lite ? ' · 느려서 덜어 냄 ' + ctx.view.lite + '단계' : ''}`,
      `그리기 ${s.calls}번 · 삼각형 ${s.triangles} · 질감 ${s.textures} · 셰이더 ${s.programs}`,
      `시각 ${formatClock(ctx.time.now(), true)} · 해 방위각 ${ctx.sun.azimuth.toFixed(1)}° 고도 ${ctx.sun.elevation.toFixed(1)}°`,
      `구름 ${Math.round(ctx.weather.cover * 100)}% (낮은 ${Math.round(ctx.weather.low * 100)} · 중간 ${Math.round(ctx.weather.mid * 100)} · 높은 ${Math.round(ctx.weather.high * 100)}) · 바람 ${ctx.weather.windSpeed.toFixed(1)} m/s ${Math.round(ctx.weather.windDir)}° · ${{ live: '실제 날씨', param: '주소 값', default: '받아 오지 못함(기본값)' }[ctx.weather.source]}`,
      `자리 x ${pose.x.toFixed(2)} z ${pose.z.toFixed(2)} · 방향 ${((pose.yaw * 180) / Math.PI).toFixed(0)}°`,
      `float 그리기 ${ext('EXT_color_buffer_float')} · half float 그리기 ${ext('EXT_color_buffer_half_float')} · float 부드럽게 ${ext('OES_texture_float_linear')}`,
      `반사광 ${ctx.gi ? (ctx.gi.half ? '켬(half float)' : '켬') + ' · 측정점 ' + ctx.gi.probes + (ctx.gi.pending ? ' · 계산 중(남은 일 ' + ctx.gi.pending + ')' : '') : '끔'} · 후처리 ${ctx.post ? '켬' + (ctx.post.gtao ? '' : '(구석 그늘 끔)') : '끔'} · 노출 ${ctx.renderer.toneMappingExposure.toFixed(2)}`,
      `오류 ${window.__errors.length}건${window.__errors.length ? ': ' + window.__errors[window.__errors.length - 1] : ''}`,
    ].join('\n');
    shown++;
  };
}

try {
  start();
} catch (e) {
  errors.push(String(e && e.stack ? e.stack : e));
  const message = String(e && e.message ? e.message : e);
  if (boot) {
    boot.textContent = /webgl/i.test(message)
      ? '이 기기에서 3D 그리기(WebGL)를 켤 수 없어요.\n사파리를 닫았다가 다시 열어 보세요.'
      : '방을 여는 데 문제가 생겼어요.\n' + message;
  }
  throw e;
}
