# dgreenheck/webgpu-claude-skill — research notes for the procedural photoreal room (three 0.187.0)

Source: https://github.com/dgreenheck/webgpu-claude-skill, shallow clone at
`/tmp/claude-0/-home-user/70658606-92cd-59d0-9210-fff23b72258a/scratchpad/refs/webgpu-claude-skill`
(commit `af2319b`, dated 2026-04-10; README says "Last updated: April 1, 2026 — aligned with Three.js r183+").
Licence: README and `plugin.json` say MIT; there is no LICENSE file in the repo.

How these notes were made
- Every tracked file was read (24 files, about 138 KB: README, 2 plugin JSON files, 5 Cursor rule files,
  SKILL.md, REFERENCE.md, 7 docs, 5 examples, 2 templates). Nothing from the repo was executed, installed or imported.
- API claims were checked by grepping the already-unpacked npm tarball of `three@0.187.0` at
  `/tmp/claude-0/-home-user/70658606-92cd-59d0-9210-fff23b72258a/scratchpad/three-check/r187/package`
  (`build/three.tsl.js`, `build/three.webgpu.js`, `build/three.core.js`, `src/`, `examples/jsm/`).
  Nothing was rendered, so every check is source-level only (does the name exist, what is the signature).
- Tags used below:
  - **[repo]** — stated by the repo.
  - **[r187 ok]** — I confirmed the name / signature in the 0.187.0 source.
  - **[r187 differs]** — the repo's statement is wrong or outdated for 0.187.0.
  - **[unsure]** — I could not confirm it from source; test before relying on it.
  - **[mine]** — my own addition or inference, not in the repo; treat as a hypothesis to test.

Bottom line up front: this repo is a **TSL / WebGPURenderer syntax reference**, not a guide to photoreal scenes.
It is valuable only if the room is built on `three/webgpu` + TSL node materials. It contains **nothing** on
interior lighting, shadows, environment maps, procedural canvas textures, sky, fog, first-person controls,
touch input, mobile Safari, or screenshot-based verification. About a third of its post-processing snippets
have wrong import paths or signatures for r187 (table in section 10).

---

## 1. Repo map

| Path (under the clone) | Size | What it covers |
|---|---|---|
| `README.md` | 5.7 KB | Overview, install instructions for Claude Code and Cursor, file tree, compatibility notes (r171+, browser list), version notes. |
| `.claude-plugin/plugin.json`, `.claude-plugin/marketplace.json` | 0.5 KB each | Plugin metadata only (name, author, keywords, `"skills": "./skills/"`). No hooks, no commands, no scripts. |
| `.cursor/rules/webgpu-threejs-tsl.mdc` | 2.1 KB | Cursor entry rule, glob `**/*.{js,jsx,ts,tsx,mjs}`; restates import pattern, node materials, method chaining; `@file` links to the skill docs. |
| `.cursor/rules/post-processing.mdc` | 1.1 KB | Cursor shim. **Stale**: still uses `PostProcessing` and `renderAsync()` (contradicts the docs it links to). |
| `.cursor/rules/compute-shaders.mdc` | 1.0 KB | Cursor shim. **Stale**: says dispatch via `renderer.computeAsync()` (contradicts the docs). |
| `.cursor/rules/wgsl-integration.mdc` | 0.8 KB | Cursor shim for `wgslFn()`. |
| `.cursor/rules/device-loss-and-limits.mdc` | 1.0 KB | Cursor shim for device loss and limits. |
| `skills/webgpu-threejs-tsl/SKILL.md` | 3.2 KB | Skill entry point: quick start, list of contents, four key concepts (import pattern, node materials, method chaining, `Fn()`). |
| `skills/webgpu-threejs-tsl/REFERENCE.md` | 9.1 KB | Cheat sheet: TSL types, operators, swizzling, math functions, geometry/camera/time nodes, material node slots, control flow, compute, post-processing, device loss, limits, version notes. |
| `skills/webgpu-threejs-tsl/docs/core-concepts.md` | 11 KB | TSL language: types, uniforms (incl. auto-updating), operators, `toVar`, `If`/`Switch`/`Loop`, `Fn`, time, oscillators, math, `hash`/`checker`/`remap`/`range`/`rotate`. Contains the most useful single warning in the repo (JS reassignment inside `If`). |
| `skills/webgpu-threejs-tsl/docs/materials.md` | 8.8 KB | Node material types and every `*Node` slot (colour, PBR, normal/bump, clearcoat, transmission, iridescence, sheen, anisotropy, IOR, dispersion), vertex displacement, attribute/camera/screen nodes, five small recipes (animated colour, triplanar, glass, fresnel rim, dissolve). |
| `skills/webgpu-threejs-tsl/docs/post-processing.md` | 13 KB | `RenderPipeline`, `pass()`, bloom, blur, FXAA, SMAA, DOF, motion blur, SSR, AO, film, outline, chromatic aberration, colour adjustments, 3D LUT, custom effects (vignette, CRT, pixelate, Sobel), MRT, selective bloom, chaining, transitions, list of newer effects. |
| `skills/webgpu-threejs-tsl/docs/compute-shaders.md` | 16 KB | GPU compute: storage buffers, particles, boids, workgroups, barriers, atomics. Not needed for the room. |
| `skills/webgpu-threejs-tsl/docs/wgsl-integration.md` | 6.6 KB | `wgslFn()`: gamma, Schlick fresnel, GGX, 2D simplex noise, FBM, WGSL syntax, three shader performance tips. |
| `skills/webgpu-threejs-tsl/docs/device-loss.md` | 9.2 KB | `device.lost`, recovery strategies, saving state, testing with `device.destroy()` and Chrome GPU crash. |
| `skills/webgpu-threejs-tsl/docs/limits-and-features.md` | 5.0 KB | WebGPU limits (`requiredLimits` renderer option) and optional features. |
| `skills/webgpu-threejs-tsl/examples/basic-setup.js` | 2.3 KB | Minimal WebGPU scene: torus knot, ambient + directional light, OrbitControls. |
| `skills/webgpu-threejs-tsl/examples/custom-material.js` | 4.3 KB | Fresnel rim, animated sine pattern, normal displacement, pattern-driven roughness. |
| `skills/webgpu-threejs-tsl/examples/earth-shader.js` | 8.6 KB | Earth with day/night blend, cloud shell, atmosphere shell, stars. Header says "procedural" but it **loads four image textures**. |
| `skills/webgpu-threejs-tsl/examples/post-processing.js` | 5.2 KB | Bloom + saturation + tint + vignette chain driven by uniforms. |
| `skills/webgpu-threejs-tsl/examples/particle-system.js` | 7.3 KB | 100k GPU particles. Not needed. |
| `skills/webgpu-threejs-tsl/templates/webgpu-project.js` | 6.3 KB | Starter template: CONFIG block, renderer, lights, example material, optional post-processing, resize, loop. |
| `skills/webgpu-threejs-tsl/templates/compute-shader.js` | 9.5 KB | Compute starter. Not needed. (Bug: `mix` is used in `createPointsVisualization` but not imported.) |

There is no build system, no test, no executable script, no binary, no hook. The `.js` files are illustrative
modules, not something to run.

---

## 2. Renderer setup, colour management, tone mapping, pixel ratio, performance

### What the repo gives

Renderer bring-up, repeated identically in every example **[repo] [r187 ok]**:

```js
import * as THREE from 'three/webgpu';            // not 'three'
import { color, float, uniform, Fn /* ... */ } from 'three/tsl';

renderer = new THREE.WebGPURenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));   // templates cap at 2; examples do not cap
document.body.appendChild(renderer.domElement);
await renderer.init();                     // required before first render / compute
renderer.setAnimationLoop(animate);        // not requestAnimationFrame

function onWindowResize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
}
```

- `package.json` of three 0.187.0 exports `three/webgpu` → `build/three.webgpu.js`, `three/tsl` → `build/three.tsl.js`,
  `three/addons/*` → `examples/jsm/*` **[r187 ok]**. With npm plus a bundler no import map is needed; the repo's
  "requires `three/webgpu` import map entry" applies to bare browser modules only.
- Frame delta clamp used in every loop: `dt = Math.min(clock.getDelta(), 0.1)` **[repo]** — useful for a walking
  camera so that a stalled frame does not teleport the player through a wall.
  **[r187 differs]** `THREE.Clock` is deprecated since r183 and logs a warning ("Please use THREE.Timer instead"). Use `THREE.Timer`.
- Auto-updating uniforms **[repo] [r187 ok]** (`onFrameUpdate`, `onRenderUpdate`, `onObjectUpdate` exist on `Node`):

```js
const sunDirection = uniform(new THREE.Vector3(1, 0.2, 0.5).normalize());   // earth-shader.js pattern
sunDirection.value.set(x, y, z).normalize();                                 // update from JS, no recompile

const animatedValue = uniform(0).onFrameUpdate((frame) => Math.sin(frame.time));
```

### What the repo does not give

- **Colour management: nothing.** No mention of `renderer.outputColorSpace`, working colour space, or which
  textures are colour vs data. The only line is `tex.colorSpace = THREE.SRGBColorSpace`, and `earth-shader.js`
  applies it to all four textures **including the bump map and the cloud mask** — that is a mistake to avoid:
  only albedo / emissive textures are sRGB; height, normal, roughness and masks must stay `NoColorSpace`.
  `docs/wgsl-integration.md` shows a hand-written `gammaCorrect(color, 2.2)`; do not apply manual gamma in a
  material, the renderer already converts on output.
- **Tone mapping: nothing.** No `renderer.toneMapping`, no exposure, no advice on ACES / AgX / Neutral.
- **Pixel ratio:** only the `Math.min(devicePixelRatio, 2)` cap in the two templates. No adaptive resolution.
- **Performance:** scattered, generic hints only:
  - WGSL tips (apply equally to TSL): replace branches by `mix(b, a, step(edge, x))`, cache repeated
    sub-expressions, sample a texture once and reuse the result.
  - "boxBlur — mobile-friendly" (one comment), lower-poly geometry for instancing, request only the device limits you need.
  - Nothing about draw calls, shadow-map cost, overdraw, texture memory, or Apple mobile GPUs.

### Related r187 facts I checked (not from the repo) **[mine] [r187 ok]**

- `WebGPURenderer` options in r187 source: `antialias` (MSAA, 4 samples by default), `samples`, `forceWebGL`,
  `reversedDepthBuffer`, `logarithmicDepthBuffer`, `outputBufferType` (default `HalfFloatType`; "To save memory
  and bandwidth, `UnsignedByteType` might be used. This will reduce rendering quality though."), `requiredLimits`.
- `WebGPURenderer` "falls backs to a WebGL 2 backend" when WebGPU is unavailable (class doc comment). See section 8.
- Tone-mapping functions exist as TSL nodes: `toneMapping`, `toneMappingExposure`, `acesFilmicToneMapping`,
  `agxToneMapping`, `neutralToneMapping`, `renderOutput`. `RenderPipeline.outputColorTransform` defaults to `true`
  (tone mapping + colour-space conversion applied automatically at the end of the node chain).

---

## 3. Lighting and shadows for interiors

**The repo has no interior-lighting guidance.** What exists:

- Every example uses the same throwaway rig **[repo]**: `AmbientLight(0x404040)` (sometimes intensity 0.5) plus
  `DirectionalLight(0xffffff, 1)` at `(5, 5, 5)` or `(5, 10, 5)`, or a `PointLight(0xffffff, 50…100)` at `(5, 10, 5)`.
  This is exactly the flat "ambient + one light" look a photoreal room must avoid.
- Shadows: `templates/webgpu-project.js` sets `directionalLight.castShadow = true` but never enables
  `renderer.shadowMap`, never sets `castShadow` / `receiveShadow` on meshes, and never configures the shadow
  camera, map size, bias or radius — so the template renders **no shadows**. `particle-system.js` sets
  `floor.receiveShadow = true` with no shadow-casting light. Do not copy either as a shadow recipe.
- Environment: one snippet in `docs/materials.md`:
  ```js
  import { cubeTexture, envMap } from 'three/tsl';
  material.envMapNode = cubeTexture(envCubeMap);
  material.lightsNode = lights();
  ```
  **[r187 differs]** `envMap` is not exported from `three/tsl`; node materials have `envNode`, not `envMapNode`
  (`src/materials/nodes/NodeMaterial.js`). `lightsNode` and `lights([...])` exist. Nothing on PMREM,
  `scene.environment`, `RoomEnvironment`, light probes, lightmaps or baked GI.
- AO: one post-processing snippet (wrong import path, outdated compositing — section 6).
- Sun through windows, soft shadows, bounce-light approximation, lamps at night: **not covered at all.**

What can still be reused for our lighting **[mine], built on repo patterns**:

- One shared `uniform(Vector3)` for the sun direction (the `earth-shader.js` pattern) feeding every material or
  sky node that needs it, updated from the computed azimuth / elevation — no shader recompiles when time changes.
- A scalar "day factor" node in the style of `earth-shader.js`:
  `const dayNight = smoothstep(0.4, 0.6, orientation)` then `mix(nightColor, dayColor, dayNight)`. The same shape
  works for sky colour, window-glass emissive, and lamp intensity, driven by sun elevation instead of `normalWorld·sun`.
- Selective bloom through MRT emissive (section 6) so that lamps and the sun disc bloom while white walls do not.

Pointers that exist in r187 but are **not in this repo** (file listing only, not studied here) **[mine]**:
`examples/jsm/lights/SunLight.js`, `SunLightNode.js`, `SunLightShadow.js`, `SunShadowNode.js`;
`examples/jsm/tsl/lighting/LightProbeGridNode.js`; `examples/jsm/tsl/shadows/TileShadowNode.js`;
`examples/jsm/lights/RectAreaLightTexturesLib.js`; `examples/jsm/environments/RoomEnvironment.js`;
TSL exports `shadow`, `builtinShadowContext`, `PCFShadowFilter`, `VSMShadowFilter`, `materialLightMap`, `builtinAOContext`.

---

## 4. Procedural materials and textures made in code

### Node-material slots (the genuinely useful part) **[repo]**

```js
const m = new THREE.MeshStandardNodeMaterial();     // or MeshPhysicalNodeMaterial
m.colorNode     = texture(map);                      // instead of m.map
m.roughnessNode = texture(roughnessMap).r;           // or float(0.5)
m.metalnessNode = float(0.0);
m.emissiveNode  = color(0xff0000).mul(2.0);
m.normalNode    = normalMap(texture(nTex), float(0.5));   // strength as 2nd arg
m.normalNode    = bumpMap(texture(heightTex), 0.05);      // height map -> perturbed normal
m.opacityNode   = float(0.8);  m.transparent = true;
m.alphaTestNode = float(0.5);
m.positionNode  = positionLocal.add(normalLocal.mul(displacement));   // vertex displacement
```

Physical extras (`MeshPhysicalNodeMaterial`) **[repo]**: `clearcoatNode`, `clearcoatRoughnessNode`,
`clearcoatNormalNode`, `transmissionNode`, `thicknessNode`, `attenuationDistanceNode`, `attenuationColorNode`,
`iridescenceNode`, `iridescenceIORNode`, `iridescenceThicknessNode`, `sheenNode`, `sheenRoughnessNode`,
`anisotropyNode`, `specularIntensityNode`, `specularColorNode`, `iorNode`, `dispersionNode` — all **[r187 ok]**.
**[r187 differs]** `sheenColorNode` and `anisotropyRotationNode` do not exist as node slots; in r187 `sheenNode`
is itself the sheen **colour** (`Node<vec3>`), so the repo's `sheenNode = float(1.0)` + `sheenColorNode = color(...)` is wrong.

Why these matter for us: `bumpMap(texture(height), scale)` lets one canvas / data height texture (wood-grain
grooves, wallpaper emboss, fabric weave) drive the normal without authoring a normal map, and roughness can be
derived from the same pattern node, as `custom-material.js` does:

```js
material.roughnessNode = float(0.3).add(pattern.mul(0.4));     // pattern is any 0..1 node
```

### Noise and patterns in the shader **[repo]**

```js
// cheap hash "noise" (REFERENCE.md)
const noise = fract(position.dot(vec3(12.9898, 78.233, 45.543)).sin().mul(43758.5453));
// built-in
hash(seed)          // 0..1 pseudo-random
checker(uv())       // 0 or 1
remap(x, 0, 1, -1, 1)
rotate(vec2(1, 0), angle)
```

`docs/wgsl-integration.md` contains a complete 2D simplex noise and an FBM loop written in WGSL via `wgslFn()`:

```js
const fbm = wgslFn(`
  fn fbm(p: vec2<f32>, octaves: i32) -> f32 {
    var value = 0.0; var amplitude = 0.5; var frequency = 1.0; var pos = p;
    for (var i = 0; i < octaves; i = i + 1) {
      value = value + amplitude * snoise(pos * frequency);
      amplitude = amplitude * 0.5; frequency = frequency * 2.0;
    }
    return value;
  }
`);
```

Caveats:
- **[mine]** `wgslFn` code is WGSL, so it can only compile on the WebGPU backend. On the WebGL 2 fallback backend
  (which is what headless software Chromium, and any iPad without WebGPU, would use) it cannot work. For a
  project that must render on both, prefer pure-TSL noise. r187 exports `mx_noise_float`, `mx_fractal_noise_float`,
  `mx_worley_noise_float`, `mx_cell_noise_float`, `triNoise3D`, `interleavedGradientNoise` from `three/tsl`
  **[r187 ok]** (existence checked; the repo does not mention them).
- **[unsure]** The repo's `fbm` snippet calls `snoise`, which is declared inside a different `wgslFn` string. Whether
  that links without passing the first function as an include is not shown; treat the snippet as incomplete.

### Recipes in the repo **[repo]**

Glass (`docs/materials.md`):

```js
const material = new THREE.MeshPhysicalNodeMaterial();
material.colorNode = color(0xffffff);
material.transmissionNode = float(0.95);
material.roughnessNode = float(0.0);
material.metalnessNode = float(0.0);
material.iorNode = float(1.5);
material.thicknessNode = float(0.5);
```

**[mine]** For window panes this is a starting point only: transmission in three renders an extra opaque-scene
pass with mip chain, which is expensive on mobile and in software rendering. A thin window pane is usually
better done as a cheap transparent, low-roughness surface with an environment reflection. `thickness 0.5`
(half a metre) is wrong for a 4–6 mm pane.

Triplanar mapping (`docs/materials.md`), handy for walls / box furniture without authored UVs:

```js
material.colorNode = triplanarTexture(texture(diffuseMap), null, null, float(0.1));
```

**[r187 differs]** signature is `triplanarTextures(textureX, textureY = null, textureZ = null, scale = float(1),
position = positionLocal, normal = normalLocal)`. The 4th argument is the **texture scale**, not "blend
sharpness" as the repo comments. It projects in local space by default; pass `positionWorld` / `normalWorld` for
world-space tiling across separate wall meshes **[mine]**.

Fresnel (`REFERENCE.md`), usable for glancing-angle sheen on varnished wood, glass edge brightening, fabric rim:

```js
const viewDir = cameraPosition.sub(positionWorld).normalize();
const fresnel = float(1).sub(normalWorld.dot(viewDir).saturate()).pow(3);
```

### PBR parameter ranges

The repo gives **no material-specific ranges**. The only numbers anywhere are: glass (above), clearcoat `1.0` /
clearcoat roughness `0.1` ("car paint"), sheen `1.0` / sheen roughness `0.5` ("fabric"), a chrome sphere
(`roughness 0.1, metalness 1.0`), glossy emissive spheres (`roughness 0.2, metalness 0.8`), Earth surface roughness
`0.4…0.8`. Nothing for wood floor, painted wall, wallpaper, fabric, plastic or brushed metal.

### Canvas / DataTexture generation

**Not covered.** The repo never creates a texture in code (no `CanvasTexture`, no `DataTexture`, no
render-to-texture baking). Its only "procedural" content is per-pixel shader math.

### Mapping our materials onto what the repo offers **[mine]**

| Our surface | Slots / helpers from this repo worth using | Numeric starting points (mine, to be tuned in the screenshot loop) |
|---|---|---|
| Wood laminate floor | `colorNode` from plank pattern, `bumpMap()` or `normalMap()` for grooves / grain, pattern-driven `roughnessNode`, optional low `clearcoatNode` | roughness 0.35–0.6, metalness 0, clearcoat 0–0.3 |
| Painted wall / wallpaper | `colorNode` with very low-contrast noise, `bumpMap()` with tiny scale, triplanar in world space | roughness 0.8–0.95, metalness 0 |
| Fabric (bedding, chair) | `sheenNode` (colour) + `sheenRoughnessNode`, weave height through `bumpMap()` | roughness 0.8–1.0, sheen colour dim, sheen roughness 0.5–0.8 |
| Glass | glass recipe above or plain transparent material | roughness 0–0.05, ior 1.5 |
| Metal (handles, lamp, chair legs) | `metalnessNode`, `roughnessNode`, `anisotropyNode` for brushed look | metalness 1, roughness 0.2–0.5 |
| Plastic (switches, appliances) | plain standard material, slight roughness variation by `hash` | metalness 0, roughness 0.3–0.6 |

---

## 5. Sky, atmosphere, time of day, fog, clouds

**Nothing usable directly.** The only related material is `examples/earth-shader.js`, which is a planet seen from
space:

- Atmosphere: a slightly larger back-side sphere with fresnel-driven opacity, colour blended between
  `atmosphereTwilightColor = 0xbd5f1b` and `atmosphereDayColor = 0x4db2ff` by `normalWorld·sunDirection`.
- Clouds: an image texture on a shell with a scrolling UV (`uv().x + time * cloudSpeed`), `depthWrite = false`.
- Stars: 2000 random `Points` on a sphere of radius 50–100.
- Sun: a `uniform(Vector3)` direction; an animated day/night cycle is left as a commented-out stub.

No sky dome, no physical sky model, no sun-position maths, no fog, no clouds made in code, no time-of-day
handling, no URL parameters. `docs/post-processing.md` lists `godrays` in one line, with a wrong signature.

Transferable ideas **[mine]**: the two-colour blend keyed on a sun-angle factor is the simplest possible
horizon-tint model; the shared sun-direction uniform is the right plumbing.

r187 pointers not in the repo **[mine] [r187 ok — existence only]**: `examples/jsm/objects/SkyMesh.js` (TSL sky
for `WebGPURenderer`), `examples/jsm/objects/Sky.js` (WebGLRenderer), TSL `fog`, `rangeFogFactor`,
`densityFogFactor`, `exponentialHeightFogFactor` (the older `rangeFog` / `densityFog` are no longer exported).

---

## 6. Post-processing and its cost

### Core pattern **[repo] [r187 ok]**

```js
import * as THREE from 'three/webgpu';
import { pass, mrt, output, emissive, screenUV, float, saturation, uniform } from 'three/tsl';
import { bloom } from 'three/addons/tsl/display/BloomNode.js';

const renderPipeline = new THREE.RenderPipeline(renderer);    // PostProcessing was renamed in r183
const scenePass = pass(scene, camera);
const sceneColor = scenePass.getTextureNode('output');

const bloomPass = bloom(sceneColor);          // r187 signature: bloom(node, strength, radius, threshold)
bloomPass.threshold.value = 0.5;
bloomPass.strength.value = 1.0;
bloomPass.radius.value = 0.5;

renderPipeline.outputNode = sceneColor.add(bloomPass);

function animate() { renderPipeline.render(); }   // instead of renderer.render(scene, camera)
```

`RenderPipeline`, `pass()`, `getTextureNode()`, `setMRT()`, `getViewZNode()`, bloom's `.threshold/.strength/.radius`
uniform nodes, and `renderPipeline.render()` are all confirmed in r187. `PostProcessing` still exists but warns.

### Selective bloom through MRT — the most useful snippet in the repo **[repo] [r187 ok]**

Identical to the usage comment inside r187's own `BloomNode.js`:

```js
scenePass.setMRT(mrt({ output, emissive }));
const colorTexture    = scenePass.getTextureNode('output');
const emissiveTexture = scenePass.getTextureNode('emissive');

const bloomPass = bloom(emissiveTexture);
bloomPass.threshold.value = 0.0;     // bloom everything that is emissive
bloomPass.strength.value = 1.5;
bloomPass.radius.value = 0.5;

renderPipeline.outputNode = colorTexture.add(bloomPass);
```

"This approach prevents non-emissive bright areas (like white surfaces) from blooming." For a room with white
walls and a bright window this is the right design: lamp shades, bulbs, the monitor and the sky / sun disc get an
`emissiveNode`; sunlit wall patches do not bloom. **[mine]** The cost is one extra colour attachment on the
scene pass (more memory bandwidth, relevant on iPad at high pixel ratio).

### Chaining and custom effects **[repo]**

```js
let out = sceneColor;
out = out.add(bloom(out).mul(0.5));
out = saturation(out, 1.2);                               // 0 grey, 1 neutral, >1 saturated
out = out.mul(colorTint);                                 // uniform(new THREE.Color(1.0, 0.95, 0.9)) warm tint
const dist = screenUV.sub(0.5).length();
out = out.mul(float(1.0).sub(dist.mul(vignetteIntensity).pow(2.0)).saturate());   // vignette
out = fxaa(out);
renderPipeline.outputNode = out;
```

Effect parameters are `uniform()` nodes so they can be changed per time of day without rebuilding the pipeline
(`examples/post-processing.js` exports them for exactly that purpose). Colour helpers `grayscale`, `saturation`,
`hue`, `vibrance`, `posterize`, `luminance` are exported from `three/tsl` **[r187 ok]**. A 3D LUT node exists
(`lut3D(node, lut, size, intensity)` in `Lut3DNode.js`).

**[mine] ordering problem in the repo's chain.** With the default `renderPipeline.outputColorTransform = true`,
tone mapping and sRGB conversion run **after** the whole node chain, so the repo's `fxaa(output)` runs on linear
HDR values, which is where FXAA performs worst. r187 has `renderOutput()` and the `outputColorTransform` flag
for this; the intended pattern (from three's own FXAA example, quoted from memory, **[unsure]** on exact form) is:

```js
renderPipeline.outputColorTransform = false;
const outputPass = renderOutput(scenePass);     // tone mapping + colour space here
renderPipeline.outputNode = fxaa(outputPass);   // FXAA on display-referred colour
```

The same applies to grading: saturation / tint written before tone mapping act on scene-linear values.

### Anti-aliasing **[repo]**

`fxaa`, `smaa`, and a one-line mention of `traa` ("replaces FXAA/SMAA for better quality"). No guidance on MSAA
versus post AA. **[mine] [r187 ok]** `PassNode` takes its sample count from `renderer.samples` unless
`pass(scene, camera, { samples })` overrides it, so `antialias: true` gives 4x MSAA inside the pipeline too.
r187 also ships `SSAAPassNode`, `TAAUNode`, `FSR1Node`, `SharpenNode` (existence only).

### Ambient occlusion **[repo, outdated]**

```js
import { ao } from 'three/addons/tsl/display/AmbientOcclusionNode.js';   // file does not exist in r187
const aoPass = ao(depthNode, normalNode, camera);
renderPipeline.outputNode = scenePassColor.mul(aoPass);
```

**[r187 differs]** `ao` lives in `three/addons/tsl/display/GTAONode.js` (there is also `ssao` in `SSAONode.js`).
The repo's snippet also omits the MRT needed to get a `normal` texture, and multiplies AO over the final colour
(darkens direct light and emissive too). The r187 usage comment in `GTAONode.js` applies AO inside the lighting
of the scene pass instead:

```js
const prePass = pass(scene, camera);
prePass.setMRT(mrt({ output: normalView }));
const prePassNormal = prePass.getTextureNode();
const prePassDepth  = prePass.getTextureNode('depth');

const scenePass = pass(scene, camera);
const aoPass = ao(prePassDepth, prePassNormal, camera);
const aoPassOutput = aoPass.getTextureNode();
scenePass.contextNode = builtinAOContext(aoPassOutput.sample(screenUV).r);
renderPipeline.outputNode = scenePass;
```

**[mine]** That is a depth/normal pre-pass plus the AO pass plus the scene pass: three scene-sized passes. On iPad
it needs measuring; contact shadows in a room can also be faked far cheaper (baked AO in vertex colours or a
canvas texture, since our geometry is static and generated by us).

### Cost

The repo gives **no numbers and no cost ranking**. The only hints: "boxBlur — mobile-friendly", "hashBlur —
single-pass". **[mine]** Each effect is at least one full-screen draw (bloom is a mip chain of blurs; GTAO, SSR,
SSGI, TRAA need extra G-buffer attachments), and the default buffers are half-float. In this container
everything runs on a software rasteriser, so each extra full-screen pass adds directly to screenshot time.

### Other effects listed

DOF `dof(colorNode, viewZNode, focusDistance, focalLength, bokehScale)` **[r187 ok]**; motion blur, SSR, film
grain, outline, chromatic aberration, sepia, transitions, god rays, lens flare, denoise, SSGI, TRAA, bilateral /
box / hash blur. Many of these have wrong paths or signatures for r187 — see section 10 before copying any.

---

## 7. First-person controls, collision, touch input, mobile Safari / iPad

**Not covered at all.** Every example uses `OrbitControls` with damping. There is no pointer lock, no
first-person camera, no collision, no touch joystick, no gesture handling, no iOS / Safari notes, no viewport or
orientation handling, no `visibilitychange` handling.

The only indirectly relevant items:
- Delta clamp `Math.min(dt, 0.1)` (section 2).
- Device loss (`docs/device-loss.md`): a WebGPU device can be lost after "driver crashes, extreme resource
  pressure, long-running shaders (GPU watchdog ~10 s), driver updates"; the Cursor rule adds "tab backgrounded
  for too long, … OS suspend". Recovery pattern **[repo]**:

```js
const device = renderer.backend.device;          // only exists on the WebGPU backend
device.lost.then((info) => {                      // never `await` this promise
  if (info.reason === 'unknown') {                // 'destroyed' = intentional
    renderer.domElement.remove();
    renderer.dispose();
    setTimeout(init, 100);                        // re-create renderer and scene
  }
});
```

  Keep restorable state (camera position, settings) outside the renderer; do not persist transient state.
  **[mine]** Relevant to iPad because Safari discards GPU resources of backgrounded tabs under memory pressure.
  `renderer.backend.device` is undefined on the WebGL 2 fallback (`WebGLBackend.js` never sets `this.device`
  **[r187 ok]**), so guard the access. r187's `Renderer` also has an overridable `renderer.onDeviceLost`
  callback (`src/renderers/common/Renderer.js`), which looks like the backend-neutral hook; its exact behaviour
  was not studied **[unsure]**.

---

## 8. WebGL vs WebGPU / TSL guidance

- **[repo]** The repo's position is absolute: "Always use the WebGPU entry point" (`three/webgpu`), node materials
  (`MeshStandardNodeMaterial` etc.) and TSL from `three/tsl`. It never discusses `WebGLRenderer`, never mentions
  that `WebGPURenderer` has a WebGL 2 fallback, and never compares cost or maturity.
- **[repo, outdated]** README compatibility: "Chrome 113+, Edge 113+, Firefox (behind flag), Safari (WebGPU
  preview)". **[mine, from general knowledge, not checked here]** Safari has shipped WebGPU by default since
  Safari 26 (iOS / iPadOS 26), so newer iPads take the WebGPU backend while older iPadOS versions take the
  WebGL 2 fallback.
- **[r187 ok]** `new THREE.WebGPURenderer({ forceWebGL: true })` forces the WebGL 2 backend.
- **[mine] decision input for the builders** — this repo only helps on the `WebGPURenderer` + TSL path. Points to
  weigh before committing to that path:
  1. Our critique loop renders in headless Chromium without a GPU. WebGPU is probably unavailable there, so
     `WebGPURenderer` would silently use its WebGL 2 backend in screenshots while a current iPad uses the WebGPU
     backend. What gets critiqued would then not be exactly what ships. Options: force one backend everywhere
     with `forceWebGL: true`, or check early (a probe page that prints which backend was chosen) that both look the same.
  2. TSL materials are backend-independent, but `wgslFn` is not (section 4).
  3. All TSL post-processing nodes in `three/addons/tsl/display/` require `WebGPURenderer` (either backend);
     they do not work with the classic `WebGLRenderer` + `EffectComposer`, and vice versa.
  4. TSL method-chaining syntax (`a.mul(b).add(c)`) and the `Fn` / `toVar` / `If` rules below are the main thing
     this repo teaches well.

### TSL rules worth keeping (the best-written part of the repo) **[repo]**

```js
// Arithmetic is method chaining
time.mul(2.0).add(offset).sin().mul(0.5).add(0.5)          // sin(time*2+offset)*0.5+0.5

// Reusable shader function with defaults
const fresnel = Fn(([power = 2.0]) => float(1.0).sub(normalWorld.dot(viewDir).saturate()).pow(power));

// JS reassignment inside If() is invisible to TSL
let v = someNode;
If(cond, () => { v = v.add(1.0); });        // WRONG: returns the original node
const w = someNode.toVar();
If(cond, () => { w.assign(w.add(1.0)); });  // right
const x = select(cond, a, b);               // preferred for simple conditionals
```

| Pattern | Works? |
|---|---|
| `node.y = value` (property setter on a vector node) | yes |
| `node.x.assign(value)`, `v.addAssign(...)` on a `.toVar()` | yes |
| `variable = variable.add(1)` inside `If` / `Loop` | no |

Also **[repo] [r187 ok]**: `Switch().Case().Default()`, `Loop(n, ({ i }) => …)`, `Break()`, `Continue()`,
`Discard()`, `Return()`, `toVar('name')` to name a variable in generated shader code (helps debugging),
`PI`, `TWO_PI`, `HALF_PI`, `EPSILON`.

---

## 9. Verification, screenshots, critique loops

**Nothing about screenshots, visual regression, Playwright, or critique loops.** The only verification-like
content:

- Device-loss testing: `renderer.backend.device.destroy()` behind a debug key; Chrome `about:gpucrash`; Chrome
  flags `--disable-domain-blocking-for-3d-apis --disable-gpu-process-crash-limit` (advice for a human at a
  desktop browser; not relevant to our loop and not something to run here).
- Debugging: log adapter limits; "Check Chrome DevTools console for WebGPU validation errors".
- `examples/post-processing.js` and `earth-shader.js` export their uniforms "for external control (e.g., GUI)".
  **[mine]** The same idea suits our loop: expose time-of-day, exposure and grading uniforms on `window` so a
  Playwright script can set a state and capture, without rebuilding the scene.

---

## 10. API accuracy against three 0.187.0

### Confirmed correct **[r187 ok]**

- `three/webgpu`, `three/tsl` entry points; `WebGPURenderer`, `await renderer.init()`, `setAnimationLoop`.
- `RenderPipeline` (renamed from `PostProcessing` in r183; old name warns).
- `PI2` deprecated (comment in source says r181; the repo says r178 — either way use `TWO_PI`);
  `transformedNormalView` / `transformedNormalWorld` are gone from the exports.
- `renderAsync()`, `clearAsync()` etc. deprecated since r181 in favour of sync calls after `await renderer.init()`.
- `bloom` (`BloomNode.js`), `fxaa` (`FXAANode.js`), `smaa` (`SMAANode.js`), `dof` with the five-argument
  signature (`DepthOfFieldNode.js`), `lut3D` (`Lut3DNode.js`), `transition` (`TransitionNode.js`), `denoise`,
  `ssgi`, `traa`, `lensflare`, `bilateralBlur` paths.
- GaussianBlur `resolution` → `resolutionScale` (r180).
- TSL names: `instancedArray`, `attributeArray`, `viewportSharedTexture`, `texture3DLoad`, `texture3DLevel`,
  `triplanarTexture`, `bumpMap`, `normalMap`, `mrt`, `output`, `emissive`, oscillators, `hash`, `checker`,
  `remap`, `range`, `rotate`, screen / viewport nodes, tangent / bitangent nodes, atomics, barriers, compute
  built-ins, `Switch`, `Return`, `property`, `wgslFn`, `select`.
- `requiredLimits` renderer option; `renderer.backend.device`.

### Wrong or outdated **[r187 differs]**

| Repo says | r187 reality |
|---|---|
| `import { ao } from 'three/addons/tsl/display/AmbientOcclusionNode.js'` | File does not exist. `ao` is in `GTAONode.js`; `ssao` in `SSAONode.js`. Recommended compositing is `builtinAOContext`, not `color.mul(ao)`. |
| `import { motionBlur } from '.../MotionBlurNode.js'` | File is `MotionBlur.js`. Needs `velocity` in the pass MRT (not shown by the repo). |
| `import { sepia } from '.../SepiaNode.js'` | File is `Sepia.js`. |
| `import { retroPass } from '.../RetroNode.js'` | File is `RetroPassNode.js`; signature `retroPass(scene, camera, options)`. |
| `import { anamorphic } from '.../AnamorphicNode.js'` | No such file in r187. |
| `import { boxBlur } from '.../BoxBlurNode.js'`, `hashBlur` from `HashBlurNode.js` | Files are `boxBlur.js` and `hashBlur.js`. |
| `gaussianBlur(color, vec2(2.0)) // sigma` | Signature is `gaussianBlur(node, directionNode, sigma, options)`; the 2nd argument is the direction, not sigma. |
| `film(color, { intensity, grayscale })` | `film(inputNode, intensityNode, uvNode)`; no options object. |
| `outline(scene, camera, selectedObjects, { edgeStrength, … })` | `outline(scene, camera, params)` with `selectedObjects` inside `params`. |
| `chromaticAberration(color, { offset: vec2 })` | `chromaticAberration(node, strength = 1.0, center = null, scale = 1.1)`. |
| `ssr(colorNode, depthNode, normalNode, camera)` | `ssr(colorNode, depthNode, normalNode, options)` where options carry `metalnessNode`, `roughnessNode`, `camera`, etc. |
| `godrays(scenePassColor, depthNode, camera, lightPosition)` | `godrays(depthNode, camera, light)`. |
| `transition(A, B, progress, texture(tex))` | `transition(nodeA, nodeB, mixTextureNode, mixRatio, threshold, useTexture)` — argument order differs. |
| `material.envMapNode = cubeTexture(...)`, `import { envMap } from 'three/tsl'` | Slot is `envNode`; `envMap` is not exported. |
| `sheenColorNode`, `anisotropyRotationNode` | Not node-material slots. `sheenNode` is the sheen colour (vec3). |
| `triplanarTexture(tex, null, null, float(0.1)) // Blend sharpness` | 4th argument is texture scale. |
| `import { …, atan2 } from 'three/tsl'` | `atan2` is not exported; use `atan(y, x)`. |
| `new THREE.Clock()` in every loop | Deprecated since r183, logs a warning; use `THREE.Timer`. |
| "`computeAsync()` is deprecated since r181" | In r187 source `computeAsync` carries no deprecation warning (it awaits `init()` and calls `compute()`); the sync form is still the right default. Irrelevant to the room. |
| `.cursor/rules/post-processing.mdc`: `new PostProcessing(renderer)`, `postProcessing.renderAsync()` | Both deprecated; contradicts the repo's own docs. |
| `.cursor/rules/compute-shaders.mdc`: `renderer.computeAsync()` | Contradicts the repo's own docs. |
| README: "Safari (WebGPU preview)", "Firefox (behind flag)" | Outdated browser status (my general knowledge; not checked here). |

### Doubtful **[unsure]**

- `docs/materials.md` "Dissolve" recipe calls `If(noise.lessThan(threshold), () => { Discard(); })` at module
  level, outside any `Fn()`. In r187 `If` is literally `currentStack.If(...)` (`src/nodes/tsl/TSLCore.js`), and a
  stack only exists while an `Fn` body runs, so by source reading this should throw (not run here). It would
  have to sit inside the `Fn` assigned to `colorNode` (or use `alphaTestNode` / `maskNode`).
- "CRT" custom effect samples `viewportSharedTexture(uv)` inside a `RenderPipeline` output node. Sampling the
  pass texture at an offset UV (`scenePassColor.sample(uv)`, the form r187's own GTAO comment uses) is the safer way.
- `lut3D(scenePassColor, lutTexture, size)` passes a raw `Data3DTexture`; r187 wraps the argument with
  `nodeObject(lut)`, so a `texture3D(lutTexture)` node is probably required.
- MRT snippet lists `depth: depth` as an attachment; in r187 the pass depth is available as
  `scenePass.getTextureNode('depth')` without declaring it (GTAO comment does exactly that).
- "Function with Context" (`Fn(({ material, geometry, object }) => …)`) and nested `Loop(width, height, …)`: not verified.
- `earth-shader.js` creates a `PointsNodeMaterial` with `sizeNode = float(2.0)`; point-size behaviour differs
  between backends and was not checked.
- Colour-space tagging of data textures in `earth-shader.js` is wrong (section 2).
- Default WebGPU limit values in `docs/limits-and-features.md` were not checked against the spec.

---

## 11. Suspicious content

**None found.** Checks made:

- Read every file in full, including the hidden `.claude-plugin/` and `.cursor/` folders.
- Scanned all files for zero-width / bidirectional / tag-block Unicode: none. Non-ASCII characters present are
  only em dashes, arrows, box-drawing characters and three emoji (warning sign, check mark, cross mark).
- No HTML comments. No hooks, commands, MCP configuration, scripts, package manifests, or network calls.
- Text addressed to an agent is all on-topic Three.js guidance ("Always use the `three/webgpu` entry point — not
  `three`", "Use this skill when working with Three.js WebGPU…").

Not suspicious, but not to be acted on in this project:

- README install line `/skill install webgpu-threejs-tsl@<your-github-username>/webgpu-claude-skill` and the
  suggestion to copy the folder to `~/.claude/skills/` — these would change the agent's configuration.
- `docs/device-loss.md` shell lines that launch Chrome with `--disable-domain-blocking-for-3d-apis
  --disable-gpu-process-crash-limit`, and the `about:gpucrash` tip — human desktop testing advice.
- `.cursor/rules/webgpu-threejs-tsl.mdc` auto-attaches to every JS/TS file (`**/*.{js,jsx,ts,tsx,mjs}`) and pushes
  the WebGPU entry point unconditionally; that is an opinion, not a fact about our project's requirements.
- `docs/limits-and-features.md` mentions the external site webgpureport.org; not needed and not to be fetched.

---

## 12. What to take, what to leave

Take:
1. The bring-up skeleton (`three/webgpu`, `await renderer.init()`, `setAnimationLoop`, DPR cap, resize handler).
2. The TSL mutation rule (`toVar().assign()` / `select()`; never reassign a JS variable inside `If`).
3. Node-material slot names, corrected per section 10 (`envNode`, `sheenNode` as colour).
4. `bumpMap(texture(height), scale)` plus pattern-driven `roughnessNode` for code-made surfaces.
5. MRT `emissive` selective bloom.
6. Uniform-driven effect chain (bloom → saturation → tint → vignette) with uniforms exposed for the capture script.
7. One shared `uniform(Vector3)` sun direction and a smoothstep day factor.
8. Device-loss handler that re-inits and restores camera state (guarded for the WebGL 2 backend).
9. `Math.min(dt, 0.1)` delta clamp (with `THREE.Timer`, not `Clock`).
10. Shader micro-rules: `mix(step())` over branches, sample once, cache sub-expressions.

Leave: compute shaders, particle system, WGSL integration (WebGPU-only), limits and features, earth shader as a
whole, every post-processing import path that section 10 lists as wrong, the lighting rigs, the shadow lines in
the templates.

Must come from elsewhere (not in this repo): tone mapping and exposure, colour management rules, shadow-map
setup for sun through windows, environment / indirect light, light probes or baked lighting, canvas- and
data-texture generation, sky model and sun position, fog, first-person movement and collision, touch controls,
iPad Safari specifics, performance budgets, screenshot / critique tooling.
