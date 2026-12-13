// 눈처럼 노출을 맞춰요. 보고 있는 방향이 아니라 서 있는 자리의 둘레(여섯 방향)를 작은 그림으로 재요.
// 그래서 밤의 어두운 창이나 흰 벽을 가까이서 바라봐도 화면 밝기가 출렁이지 않아요.
// 밝기는 자리를 옮기거나 등을 켜고 끌 때처럼 둘레가 정말 달라질 때만 천천히 바뀌어요.
import { DataUtils, FloatType, HalfFloatType, PerspectiveCamera, Vector3, WebGLRenderTarget } from 'three';

const N = 24; // 한 방향을 재는 그림의 한 변(픽셀)
const KEY = 0.4; // 중간 밝기를 화면에서 이만큼으로 맞춰요. 흰 방이라 조금 밝게 잡아요.
// 어두운 곳에서 올릴 수 있는 한계(max)는 낮과 밤이 달라요(src/lighting/basic.js가 정해요).
// 밤에 끝없이 올리면 불을 다 끈 방까지 훤히 보여서, 어두운 방은 어둡게 남겨 둬요.
const MIN = 0.04, MAX = 5;
const HIGHLIGHT = 1.6; // 둘레에서 가장 밝은 쪽(위 3%)이 화면에서 이 값을 넘지 않게 해요
const TICK = 0.1; // 이 간격(초)으로 한 방향씩 돌아가며 재요. 여섯 방향을 다 도는 데 0.6초쯤 걸려요.
const TICK_STILL = 0.4; // 가만히 서 있고 빛도 그대로일 때의 간격(초)
const STILL_M = 0.05; // 이만큼(미터) 안에서만 움직였으면 가만히 있는 것으로 봐요
// 동, 서, 위, 아래, 남, 북
const FACES = [
  { dir: [1, 0, 0], up: [0, 1, 0] }, { dir: [-1, 0, 0], up: [0, 1, 0] },
  { dir: [0, 1, 0], up: [0, 0, 1] }, { dir: [0, -1, 0], up: [0, 0, -1] },
  { dir: [0, 0, 1], up: [0, 1, 0] }, { dir: [0, 0, -1], up: [0, 1, 0] },
];

export function createExposure(ctx) {
  const renderer = ctx.renderer;
  const floatOK = !!ctx.view.gl.getExtension('EXT_color_buffer_float');
  const target = new WebGLRenderTarget(N, N, { type: floatOK ? FloatType : HalfFloatType });
  const pixels = floatOK ? new Float32Array(N * N * 4) : new Uint16Array(N * N * 4);
  const per = N * N;
  const lum = new Float32Array(per * FACES.length); // 여섯 방향의 밝기를 모아 둬요
  const sorted = new Float32Array(lum.length);
  const meter = new PerspectiveCamera(90, 1, 0.05, 100);
  const eye = new Vector3(), at = new Vector3();
  let wanted = renderer.toneMappingExposure;
  let waiting = false;
  let timer = 0;
  const lastEye = new Vector3(); // 밝기를 덜 자주 잴지 정할 때 쓰는 마지막 눈 위치
  let first = true;
  let next = 0;

  function draw(face) {
    const f = FACES[face];
    ctx.camera.getWorldPosition(eye);
    meter.position.copy(eye);
    meter.up.set(...f.up);
    meter.lookAt(at.set(...f.dir).add(eye));
    meter.far = ctx.camera.far;
    meter.updateProjectionMatrix();
    const previous = renderer.getRenderTarget();
    ctx.metering = true; // 거울 같은 것은 이 그림에서 다시 계산하지 않아요
    renderer.setRenderTarget(target);
    renderer.render(ctx.scene, meter);
    renderer.setRenderTarget(previous);
    ctx.metering = false;
  }

  function store(face) {
    const o = face * per;
    for (let i = 0; i < per; i++) {
      let r = pixels[i * 4], g = pixels[i * 4 + 1], b = pixels[i * 4 + 2];
      if (!floatOK) { r = DataUtils.fromHalfFloat(r); g = DataUtils.fromHalfFloat(g); b = DataUtils.fromHalfFloat(b); }
      lum[o + i] = Math.max(0, 0.2126 * r + 0.7152 * g + 0.0722 * b) || 0;
    }
  }

  function compute() {
    sorted.set(lum);
    sorted.sort();
    const n = sorted.length;
    // 둘레에서 밝은 쪽 절반(빛을 받는 벽과 바닥)을 기준으로 삼아요. 어두운 절반(밤의 창, 빛이 덜 닿는 천장,
    // 가구 밑)과 가장 밝은 10%(햇빛 자리, 등)는 빼요. 어두운 곳에 맞추면 빛을 받는 벽이 하얗게 날아가요.
    const a = Math.floor(n * 0.5), b = Math.floor(n * 0.9);
    let sum = 0;
    for (let i = a; i < b; i++) sum += Math.log(Math.max(sorted[i], 1e-5));
    const key = Math.exp(sum / (b - a));
    // 등 하나만 켠 어두운 방에서도 빛을 받는 곳이 하얗게 날아가지 않게 위쪽을 한 번 더 막아요.
    const bright = Math.max(sorted[Math.floor(n * 0.97)], 1e-5);
    wanted = Math.min(api.max, HIGHLIGHT / bright, Math.max(MIN, api.key / key));
  }

  function measureAllNow() {
    for (let f = 0; f < FACES.length; f++) {
      draw(f);
      renderer.readRenderTargetPixels(target, 0, 0, N, N, pixels);
      store(f);
    }
    compute();
  }

  const api = {
    key: KEY,
    max: MAX,
    get wanted() { return wanted; },
    /** 여섯 방향에서 잰 밝기(진단과 조정용). 방향마다 size×size개씩, 동·서·위·아래·남·북 순서예요. */
    get samples() { return lum; },
    size: N,
    /** calm: 등이 켜지고 꺼지는 중도, 반사광을 계산하는 중도 아니에요. 그때 눈이 거의 그대로면 덜 자주 재요. */
    update(dt, calm = false) {
      if (first || ctx.params.capture) {
        // 처음과 화면 찍기에서는 여섯 방향을 바로 다 재서 바로 맞춰요.
        first = false;
        measureAllNow();
        renderer.toneMappingExposure = wanted;
        return;
      }
      timer -= dt;
      const eye = ctx.camera.position;
      const still = calm && eye.distanceToSquared(lastEye) < STILL_M * STILL_M;
      if (!still) lastEye.copy(eye);
      if (timer <= 0 && !waiting) {
        timer = still ? TICK_STILL : TICK;
        waiting = true;
        const face = next;
        next = (next + 1) % FACES.length;
        draw(face);
        renderer.readRenderTargetPixelsAsync(target, 0, 0, N, N, pixels).then(
          () => { store(face); compute(); waiting = false; },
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
