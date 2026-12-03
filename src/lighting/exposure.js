// 카메라처럼 노출을 맞춰요. 작은 그림으로 방을 한 번 그려서 밝기를 재고, 벽 같은 중간 밝기가
// 알맞게 보이도록 노출을 정해요. 창처럼 아주 밝은 곳은 재는 데서 빼서, 창밖은 밝게 날아가도 괜찮게 둬요.
import { DataUtils, FloatType, HalfFloatType, WebGLRenderTarget } from 'three';

const W = 48, H = 36;
const KEY = 0.4; // 중간 밝기를 화면에서 이만큼으로 맞춰요. 흰 방이라 조금 밝게 잡아요.
const MIN = 0.04, MAX = 5;

export function createExposure(ctx) {
  const renderer = ctx.renderer;
  const floatOK = !!ctx.view.gl.getExtension('EXT_color_buffer_float');
  const target = new WebGLRenderTarget(W, H, { type: floatOK ? FloatType : HalfFloatType });
  const pixels = floatOK ? new Float32Array(W * H * 4) : new Uint16Array(W * H * 4);
  const lum = new Float32Array(W * H);
  let wanted = renderer.toneMappingExposure;
  let waiting = false;
  let timer = 0;
  let first = true;

  function compute() {
    for (let i = 0; i < W * H; i++) {
      let r = pixels[i * 4], g = pixels[i * 4 + 1], b = pixels[i * 4 + 2];
      if (!floatOK) { r = DataUtils.fromHalfFloat(r); g = DataUtils.fromHalfFloat(g); b = DataUtils.fromHalfFloat(b); }
      lum[i] = Math.max(0, 0.2126 * r + 0.7152 * g + 0.0722 * b) || 0;
    }
    lum.sort();
    // 어두운 15%와 밝은 30%를 빼고 가운데 밝기만 봐요.
    const a = Math.floor(W * H * 0.15), b = Math.floor(W * H * 0.7);
    let sum = 0;
    for (let i = a; i < b; i++) sum += Math.log(Math.max(lum[i], 1e-5));
    const key = Math.exp(sum / (b - a));
    wanted = Math.min(MAX, Math.max(MIN, api.key / key));
  }

  function draw() {
    const previous = renderer.getRenderTarget();
    ctx.metering = true; // 거울 같은 것은 이 그림에서 다시 계산하지 않아요
    renderer.setRenderTarget(target);
    renderer.render(ctx.scene, ctx.camera);
    renderer.setRenderTarget(previous);
    ctx.metering = false;
  }

  const api = {
    key: KEY,
    get wanted() { return wanted; },
    update(dt) {
      if (first || ctx.params.capture) {
        // 처음과 화면 찍기에서는 바로 재서 바로 맞춰요.
        first = false;
        draw();
        renderer.readRenderTargetPixels(target, 0, 0, W, H, pixels);
        compute();
        renderer.toneMappingExposure = wanted;
        return;
      }
      timer -= dt;
      if (timer <= 0 && !waiting) {
        timer = 0.35;
        waiting = true;
        draw();
        renderer.readRenderTargetPixelsAsync(target, 0, 0, W, H, pixels).then(
          () => { compute(); waiting = false; },
          () => { waiting = false; },
        );
      }
      // 눈이 밝기에 익듯 천천히 따라가요. 밝아질 때보다 어두워질 때 조금 더 느려요.
      const speed = wanted < renderer.toneMappingExposure ? 3.5 : 1.6;
      renderer.toneMappingExposure += (wanted - renderer.toneMappingExposure) * (1 - Math.exp(-dt * speed));
    },
  };
  return api;
}
