// 그리는 장치(WebGLRenderer)를 만들고 화면 크기·화소 배율·그림자 지도 갱신을 맡아요.
// main.js는 여기서 돌려주는 render(scene, camera) 하나만 불러요.
// 후처리(구석 그늘, 빛 번짐)는 src/render/post.js가 이 render를 자기 것으로 바꿔 끼워서 이어 붙여요.

import { ACESFilmicToneMapping, PCFShadowMap, SRGBColorSpace, Vector2, WebGLRenderer } from 'three';

/**
 * 품질 단계.
 * pixelRatio: 화소 배율 상한(2를 넘기지 않아요), maxPixels: 그리는 화소 수 상한,
 * minPixelRatio: 느릴 때 자동으로 낮추는 하한, sunShadowSize·lampShadowSize: 그림자 지도 한 변.
 */
export const QUALITY = {
  low: { pixelRatio: 1, maxPixels: 1.4e6, minPixelRatio: 0.75, antialias: false, sunShadowSize: 2048, lampShadowSize: 1024 },
  // 아이패드 기준: 1366×1024에서 배율 1.5(약 315만 화소)
  mid: { pixelRatio: 1.5, maxPixels: 3.2e6, minPixelRatio: 1, antialias: true, sunShadowSize: 4096, lampShadowSize: 2048 },
  high: { pixelRatio: 2, maxPixels: 6.0e6, minPixelRatio: 1, antialias: true, sunShadowSize: 4096, lampShadowSize: 2048 },
};

/** 주소에 q 값이 없을 때 고르는 단계: 터치 기기(아이패드)는 mid, 그 밖에는 high */
export function pickTier(params, nav = globalThis.navigator) {
  if (params.quality) return params.quality;
  if (params.capture) return 'high';
  const touch = !!nav && (nav.maxTouchPoints || 0) > 1;
  return touch ? 'mid' : 'high';
}

/**
 * @param {HTMLCanvasElement} canvas
 * @param {object} params parseParams의 결과
 * @returns 그리는 장치와 그 둘레의 도우미들
 */
export function createRenderer(canvas, params) {
  const tier = pickTier(params);
  const quality = { tier, ...QUALITY[tier] };

  const renderer = new WebGLRenderer({
    canvas,
    // 후처리를 쓰면 장면은 후처리 그림판에 그려지고 SMAA가 가장자리를 다듬어요. 그때 캔버스의 MSAA는
    // 쓰이지 않고 메모리만 차지해서, 후처리를 끌 때(post=0)만 켜요.
    antialias: quality.antialias && params.post === false,
    alpha: false,
    stencil: false,
    powerPreference: 'high-performance',
    // 화면 찍기 모드에서는 마지막 그림이 지워지지 않게 붙잡아 둬요.
    preserveDrawingBuffer: !!params.capture,
  });

  // 색: 장면 안은 선형 sRGB로 계산하고, 화면에는 sRGB로 내보내요(three의 기본 색 관리).
  renderer.outputColorSpace = SRGBColorSpace;

  // 톤 매핑은 ACES를 써요. 지금의 밝기 값(src/lighting/basic.js, exposure.js)이 ACES에 맞춰져 있어요.
  // AgX는 밝은 창과 노을빛을 더 부드럽게 말아 올리지만, 바꾸면 모든 밝기를 다시 맞춰야 해요. 5단계 다듬기에서 다시 봐요.
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1;

  // 그림자: PCFShadowMap이 부드러운 필터예요(r187에서 PCFSoftShadowMap은 없어졌어요).
  // 매 프레임 다시 그리지 않고, ctx.invalidate('shadows')가 불렸거나 해가 움직였을 때만 갱신해요.
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  renderer.shadowMap.needsUpdate = true;

  const gl = renderer.getContext();
  const size = new Vector2();
  let pixelRatio = 1;
  let adaptScale = 1; // 느릴 때 자동으로 낮추는 배율(1 이하)
  // 화소 배율을 바닥까지 낮추고도 계속 느릴 때 한 단계씩 더 덜어 내요(2026-12-16, 아이패드에서 느릴 때를 위해).
  // 1: 빛 번짐을 꺼요. 2: 후처리를 모두 건너뛰고 바로 그려요. 3: 화소 배율의 바닥을 4분의 3으로 더 낮춰요.
  let lite = 0;
  let atFloor = false;
  let cssW = 0;
  let cssH = 0;
  let dirty = true;
  let contextLost = false;

  function targetPixelRatio(w, h) {
    // 화면 찍기 모드는 배율 1(주소에 dpr이 있으면 그 값)
    if (params.dpr != null) return Math.min(params.dpr, 3);
    if (params.capture) return 1;
    const device = globalThis.devicePixelRatio || 1;
    const byPixels = Math.sqrt(quality.maxPixels / Math.max(1, w * h));
    const wanted = Math.min(device, quality.pixelRatio, 2, byPixels) * adaptScale;
    const floor = Math.min(quality.minPixelRatio, device) * (lite >= 3 ? 0.75 : 1);
    atFloor = wanted <= floor + 1e-3;
    return Math.max(floor, wanted);
  }

  /** 캔버스의 화면 크기가 바뀌었으면 그리는 크기를 맞춰요. */
  function resize(force = false) {
    const w = Math.max(1, Math.floor(canvas.clientWidth || globalThis.innerWidth || 1));
    const h = Math.max(1, Math.floor(canvas.clientHeight || globalThis.innerHeight || 1));
    const pr = targetPixelRatio(w, h);
    if (!force && w === cssW && h === cssH && pr === pixelRatio) return false;
    cssW = w;
    cssH = h;
    pixelRatio = pr;
    renderer.setPixelRatio(pr);
    renderer.setSize(w, h, false);
    return true;
  }

  const markDirty = () => {
    dirty = true;
  };
  globalThis.addEventListener?.('resize', markDirty);
  globalThis.addEventListener?.('orientationchange', markDirty);
  const observer = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(markDirty) : null;
  observer?.observe(canvas);

  const lostListeners = new Set();
  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    contextLost = true;
  });
  canvas.addEventListener('webglcontextrestored', () => {
    contextLost = false;
    dirty = true;
    renderer.shadowMap.needsUpdate = true;
    for (const fn of lostListeners) fn();
  });

  // 느린 기기에서 화소 배율을 한 단계씩 낮춰요(올리지는 않아요).
  let slowMs = 0;
  let sampleMs = 0;
  let sampleFrames = 0;

  return {
    renderer,
    quality,
    gl,

    /** 느려서 덜어 낸 단계(0~3). post.js가 이 값을 보고 빛 번짐과 후처리를 꺼요. */
    get lite() {
      return lite;
    },

    get pixelRatio() {
      return pixelRatio;
    },
    get contextLost() {
      return contextLost;
    },
    get cssSize() {
      return { width: cssW, height: cssH };
    },

    /** 장면을 한 번 그려요. 후처리가 켜져 있으면 post.js가 이 자리를 자기 render로 바꿔 끼워요. */
    render(scene, camera) {
      if (contextLost) return;
      if (dirty) {
        dirty = false;
        resize();
      }
      const aspect = cssW / cssH;
      if (camera.isPerspectiveCamera && Math.abs(camera.aspect - aspect) > 1e-6) {
        camera.aspect = aspect;
        camera.updateProjectionMatrix();
      }
      renderer.render(scene, camera);
    },

    resize,

    /** 다음에 그릴 때 그림자 지도를 다시 그리게 해요(어느 등을 다시 그릴지는 각 등의 shadow.needsUpdate로 정해요). */
    requestShadowUpdate() {
      renderer.shadowMap.needsUpdate = true;
    },

    /** 마지막으로 그린 프레임의 통계 */
    stats() {
      const info = renderer.info;
      return {
        calls: info.render.calls,
        triangles: info.render.triangles,
        geometries: info.memory.geometries,
        textures: info.memory.textures,
        programs: info.programs ? info.programs.length : 0,
      };
    },

    /**
     * 프레임 시간을 알려 주면, 계속 느릴 때 화소 배율을 낮춰요.
     * 주소로 q나 dpr을 정했거나 화면 찍기 모드면 건드리지 않아요.
     */
    adapt(frameMs) {
      if (params.capture || params.dpr != null || params.quality) return;
      sampleMs += frameMs;
      sampleFrames++;
      if (sampleMs < 1000) return;
      const avg = sampleMs / sampleFrames;
      sampleMs = 0;
      sampleFrames = 0;
      // 평균 36 ms(초당 28장 아래)가 3초 이어지면 15% 낮춰요. 아이패드 저전력 모드는 초당 30장(33 ms)으로
      // 묶이는데, 이것을 느린 기기로 알고 화질을 낮추지 않게 30 ms보다 조금 넉넉히 잡아요.
      slowMs = avg > 36 ? slowMs + 1000 : 0;
      if (slowMs >= 3000) {
        slowMs = 0;
        if (!atFloor && adaptScale > 0.5) adaptScale = Math.max(0.5, adaptScale * 0.85);
        else if (lite < 3) lite++;
        else return;
        dirty = true;
      }
    },

    /** 그리는 장치가 되살아났을 때(아이패드에서 앱을 오갔을 때 등) 불려요. */
    onContextRestored(fn) {
      lostListeners.add(fn);
      return () => lostListeners.delete(fn);
    },

    getDrawingBufferSize() {
      return renderer.getDrawingBufferSize(size).clone();
    },

    dispose() {
      globalThis.removeEventListener?.('resize', markDirty);
      globalThis.removeEventListener?.('orientationchange', markDirty);
      observer?.disconnect();
      renderer.dispose();
    },
  };
}
