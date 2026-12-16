// 그린 뒤에 덧입히는 효과예요: 구석 그늘(AO), 밝은 곳의 빛 번짐, 톤 매핑, 가장자리 다듬기.
// 품질 단계가 low이거나 주소에 post=0을 붙이면 쓰지 않아요.
//
// 아이패드(애플 그래픽 칩)에서는 구석 그늘을 꺼요. 그곳에서만 천장과 벽이 만나는 줄을 따라 검은 점이
// 줄지어 생겼어요(2026-12-13 사용자 녹화로 확인. 후처리를 끄면 사라짐). 주소의 ao=1로 다시 켜 볼 수 있어요.
import { Vector2 } from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { SMAAPass } from 'three/addons/postprocessing/SMAAPass.js';

/** 애플 그래픽 칩(아이패드, 아이폰, 맥의 사파리)인지 */
function appleGpu(gl) {
  const info = gl.getExtension('WEBGL_debug_renderer_info');
  const name = info ? String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)) : '';
  if (/apple/i.test(name)) return true;
  // 그래픽 칩 이름을 알려 주지 않을 때: 아이패드는 맥처럼 자기를 소개하지만 터치가 돼요.
  return /iPad|iPhone/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
}

export function createPost(ctx) {
  if (ctx.params.post === false || ctx.quality.tier === 'low') return null;
  const renderer = ctx.renderer;
  const view = ctx.view;

  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(ctx.scene, ctx.camera));

  // 구석 그늘: 벽과 바닥이 만나는 곳, 가구 아래처럼 빛이 덜 드는 곳을 어둡게 해요.
  const useAO = ctx.params.ao ?? !appleGpu(view.gl);
  let gtao = null;
  if (useAO) {
    gtao = new GTAOPass(ctx.scene, ctx.camera, 4, 4, undefined,
      { radius: 0.5, distanceExponent: 1.5, thickness: 1.2, scale: 1.2, samples: 12, distanceFallOff: 1, screenSpaceRadius: false },
      { lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 6, rings: 2, samples: 8 });
    composer.addPass(gtao);
    // 유리나 거울처럼 userData.noAO가 붙은 것은 그늘을 계산하는 그림에서 잠깐 숨겨요.
    const renderOverride = gtao._renderOverride.bind(gtao);
    const skipped = [];
    gtao._renderOverride = (...args) => {
      skipped.length = 0;
      ctx.scene.traverse((o) => {
        if (o.userData.noAO && o.visible) { o.visible = false; skipped.push(o); }
      });
      try { renderOverride(...args); } finally { for (const o of skipped) o.visible = true; }
    };
  }

  // 빛 번짐: 화면에서 하얗게 날아가는 곳(창, 햇빛 자국, 켜진 등)만 번져요.
  const bloom = new UnrealBloomPass(new Vector2(4, 4), 0.15, 0.6, 1);
  composer.addPass(bloom);

  composer.addPass(new OutputPass());
  composer.addPass(new SMAAPass());

  // 여러 번 나눠 그리므로 그리기 횟수는 한 프레임 동안 모아서 세요.
  renderer.info.autoReset = false;
  let w = 0, h = 0, ratio = 0;
  view.render = (scene, camera) => {
    if (view.contextLost) return;
    renderer.info.reset();
    view.resize();
    const size = view.cssSize;
    if (size.width !== w || size.height !== h || view.pixelRatio !== ratio) {
      w = size.width;
      h = size.height;
      ratio = view.pixelRatio;
      composer.setPixelRatio(ratio);
      composer.setSize(w, h);
    }
    const aspect = w / h;
    if (camera.isPerspectiveCamera && Math.abs(camera.aspect - aspect) > 1e-6) {
      camera.aspect = aspect;
      camera.updateProjectionMatrix();
    }
    // 화소 배율을 바닥까지 낮추고도 느린 기기에서는 후처리를 덜어 내요(renderer.js의 lite 단계).
    if (view.lite >= 2) {
      renderer.setRenderTarget(null);
      renderer.render(scene, camera);
      return;
    }
    bloom.enabled = view.lite < 1;
    bloom.threshold = 1 / Math.max(0.02, renderer.toneMappingExposure);
    composer.render();
  };

  return { composer, gtao, bloom };
}
