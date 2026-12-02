# cloudai-x/threejs-skills — research notes for the procedural photoreal room (three 0.187.0)

Source: https://github.com/cloudai-x/threejs-skills, shallow clone at
`/tmp/claude-0/-home-user/70658606-92cd-59d0-9210-fff23b72258a/scratchpad/refs/threejs-skills`
(commit `0e18186`, dated 2026-10-19, MIT licence).

How these notes were made
- Every file in the repo was read (README, LICENSE, 13 `SKILL.md`). Nothing from the repo was executed or installed.
- The repo targets **three r186** (`three@0.186.1`). Our project uses **r187**. To check accuracy I unpacked
  `three@0.187.0` and `three@0.186.1` from npm into
  `/tmp/claude-0/-home-user/70658606-92cd-59d0-9210-fff23b72258a/scratchpad/three-check/{r187,r186}/package`
  and grepped / diffed the source. Nothing was rendered, so runtime behaviour claims are source-level only.
- Tags used below:
  - **[repo]** — stated by the skills repo.
  - **[r187 ok]** — I confirmed it in the 0.187.0 source.
  - **[r187 differs]** — the repo's statement is outdated or incomplete for 0.187.0.
  - **[mine]** — my own addition or inference; not in the repo; treat as a hypothesis to test.

---

## 1. Repo map

15 tracked files. There are no scripts, no `references/` or `examples/` folders, no hooks, no binaries:
only Markdown with embedded code snippets. Every skill has the same layout: Quick Start, topic sections,
"WebGPU and TSL", "Common Mistakes" (old pattern → current pattern, with the release that changed it), "See Also".

| File (under `skills/`) | Lines | Covers | Value for this project |
|---|---|---|---|
| `threejs-fundamentals/SKILL.md` | 495 | Renderer options, tone mapping, pixel ratio, `Timer`, `setAnimationLoop`, fog one-liners, cameras, Object3D, Color/colour-space rules, cleanup, import maps | High (setup baseline) |
| `threejs-lighting/SKILL.md` | 483 | Light units, directional/spot/point shadow tuning, RectAreaLight, environment (PMREM from scene), light probes and probe grid, contact-shadow blob, static-shadow freezing, light recompiles | **Highest** |
| `threejs-materials/SKILL.md` | 500 | Material types, Standard/Physical parameters (clearcoat, sheen, transmission), UV channels for ao/light maps, blending, polygonOffset, dithering, recompile triggers | High |
| `threejs-textures/SKILL.md` | 500 | Colour spaces, wrap/repeat/anisotropy, `CanvasTexture`, `DataTexture` defaults, render targets, CubeCamera reflections, ORM channel packing, memory | High (canvas/data texture plumbing) |
| `threejs-shaders/SKILL.md` | 497 | `ShaderMaterial` rules in GLSL ES 3.00, tone-mapping/colour-space includes, `onBeforeCompile` injection points, chunk names, shader error handler, TSL equivalents | High (custom sky, material extensions) |
| `threejs-postprocessing/SKILL.md` | 497 | EffectComposer pass order, MSAA for composer, bloom, selective bloom, SSAO, DOF, vignette, custom pass, `renderer.setEffects`, WebGPU `RenderPipeline` | High |
| `threejs-performance/SKILL.md` | 391 | `renderer.info`, frame timing, draw-call reduction, GPU memory maths, fill rate, shadow cost, `matrixAutoUpdate`, `compileAsync` | High (iPad budget, metrics for the loop) |
| `threejs-interaction/SKILL.md` | 500 | Raycasting, pointer events, OrbitControls, FirstPersonControls, PointerLockControls, drag/selection | Medium (desktop only; nothing on touch/collision) |
| `threejs-geometry/SKILL.md` | 500 | Built-in geometries, Extrude/Lathe/Tube, custom BufferGeometry, merge, InstancedMesh, tangents | Medium (furniture modelling in code) |
| `threejs-animation/SKILL.md` | 500 | Mixer/clips/skeletons/morphs, `MathUtils.damp` | Low (door swing, damped motion only) |
| `threejs-loaders/SKILL.md` | 500 | glTF/HDR/KTX2 loading | Not applicable (no downloaded assets) except `RoomEnvironment` + PMREM snippet |
| `threejs-asset-pipeline/SKILL.md` | 239 | gltf-transform CLI | Not applicable |
| `threejs-react-three-fiber/SKILL.md` | 488 | R3F 9.8 / drei 10.7 | Not applicable (no React) |
| `README.md` | 100 | Purpose, install, verification claims | Context only |

What the repo does **not** contain at all (searched for the words): sky/atmosphere models, clouds, sun position,
time of day, procedural texture recipes (wood, wallpaper, fabric), noise functions in GLSL, normal-map generation,
lightmap baking workflow, collision, virtual joystick/touch controls, Safari/iOS/iPad, Playwright/headless/screenshot
loops, critique workflow. It is an **API-correctness reference**, not an art-direction or photorealism guide.

---

## 2. Renderer setup, colour management, tone mapping, pixel ratio, performance

### Baseline setup [repo, r187 ok]
```js
import * as THREE from "three";

const renderer = new THREE.WebGLRenderer({
  antialias: true,                       // MSAA on the default framebuffer
  powerPreference: "high-performance",
  // preserveDrawingBuffer: true,        // only if we read pixels / toDataURL ourselves
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)); // fill cost scales with ratio squared
renderer.setSize(window.innerWidth, window.innerHeight);

renderer.toneMapping = THREE.ACESFilmicToneMapping; // or AgXToneMapping / NeutralToneMapping; default is NoToneMapping
renderer.toneMappingExposure = 1.0;
// renderer.outputColorSpace is SRGBColorSpace by default: leave it alone

renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap; // default and already soft; VSMShadowMap / BasicShadowMap are the alternatives

const timer = new THREE.Timer();
timer.connect(document);                 // freezes the delta while the tab is hidden

renderer.setAnimationLoop(() => {
  timer.update();                        // first thing each frame
  const dt = timer.getDelta();
  renderer.render(scene, camera);
});
```
- `THREE.Clock` is deprecated since r183 and warns on construction; use `THREE.Timer` [r187 ok: `src/core/Clock.js` warns].
- `PCFSoftShadowMap` only warns and falls back to `PCFShadowMap` [r187 ok: message now reads "has been removed. Using PCFShadowMap instead"; the constant is still exported].
- `PCFShadowMap` in r187 = hardware depth-compare sampler + 5-tap Vogel disk rotated by interleaved-gradient noise, radius from `shadow.radius` [r187 ok, read in `shadowmap_pars_fragment.glsl.js`].
- `renderer.physicallyCorrectLights`, `useLegacyLights`, `outputEncoding`, `texture.encoding`, `sRGBEncoding` no longer exist [repo].
- With npm + a bundler, import addons as `three/addons/...` [r187 ok: `package.json` exports `./addons/*`, `./webgpu`, `./tsl`; `./examples/jsm/*` is exported too, so the repo's "does not resolve" warning only concerns browser import maps].
- The repo's import-map URLs point at `cdn.jsdelivr.net/npm/three@0.186.0`. Do not copy them: we install `three@0.187.0` from npm.

### Colour management rules [repo]
- Colour management is on by default. Every texture starts at `NoColorSpace`.
- Canvas/data textures used as **colour** (`map`, `emissiveMap`, sheen/specular colour) need `texture.colorSpace = THREE.SRGBColorSpace`, otherwise they look washed out.
- Scalar data (normal, bump, displacement, roughness, metalness, AO, alpha) keeps `NoColorSpace`. Do not set `LinearSRGBColorSpace` on them.
- `new THREE.Color(0xrrggbb)` and CSS strings are sRGB input converted to the linear working space. `color.setRGB(r, g, b)` is **linear** unless you pass `THREE.SRGBColorSpace` as the fourth argument. `setHSL` likewise.
- A `ShaderMaterial` writes its output as-is. It is only tone-mapped and encoded if the fragment shader ends with:
  ```glsl
  gl_FragColor = vec4(color, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  ```
  Leave `glslVersion` unset (setting `THREE.GLSL3` removes the `gl_FragColor` alias the chunks write to). Inside a composer/render target both includes leave the value linear and `OutputPass` encodes once at the end. This matters for a hand-written sky dome shader.
- `material.toneMapped = false` keeps exact colours (UI overlays). `material.dithering = true` reduces banding in gradients (useful for dusk/night walls and sky).
- `scene.environmentIntensity` dims `scene.environment`; `material.envMapIntensity` only scales a material's own `envMap`.

### Performance guidance [repo]
- Measure first: `renderer.info.render.calls / triangles`, `renderer.info.memory.geometries / textures`, `renderer.info.programs.length`. Counters reset at the start of each `render()`; with several renders per frame set `renderer.info.autoReset = false` and call `renderer.info.reset()` once per frame. Shadow passes are included in the counts.
- Frame interval never drops below one display refresh, so also time `renderer.render()` with `performance.now()` (CPU side only).
- Fill rate: drawing buffer = CSS size × pixel ratio; cost scales with ratio². Cap with `Math.min(devicePixelRatio, 2)`. Overdraw from transparent layers does not show in `renderer.info`, only in frame time.
- Draw calls: one per mesh (per geometry group with a material array). Transparent + `DoubleSide` draws twice (`forceSinglePass: true` avoids it). **Any visible `MeshPhysicalMaterial` with `transmission > 0` makes every opaque object draw a second time** into the transmission buffer.
- Merge static geometry sharing a material with `BufferGeometryUtils.mergeGeometries` (one bounding sphere, so merge per cluster); `InstancedMesh` for repeats (books on a shelf).
- Share material instances; identical settings already share one compiled program.
- Static objects: `mesh.matrixAutoUpdate = false; mesh.updateMatrix();`.
- No allocations in the loop (reuse `Vector3`s).
- Shader stalls: programs compile lazily on first use under new conditions (light count, fog). Call `await renderer.compileAsync(scene, camera)` during loading; shadow-depth programs still compile on the first shadow render.
- Settings compiled into the shader (need `material.needsUpdate = true`, cause a new program): `transparent`, `side`, `blending`, `flatShading`, `vertexColors`, `dithering`, `premultipliedAlpha`, `alphaHash`, adding/removing a map slot. Avoid flipping these at runtime.
- Texture memory: RGBA8 = 4 bytes/pixel, ×1.333 with mipmaps. 2048² colour map ≈ 22 MB; 1024² ≈ 5.6 MB. `renderer.capabilities.maxTextureSize` gives the limit.
- Disposal: `geometry.dispose()`, `material.dispose()` (does not free its textures), `texture.dispose()`; `renderer.dispose()` then `renderer.forceContextLoss()` on teardown.

[mine] iPad implications: a 12.9" iPad is 2732×2048 at DPR 2 (5.6 M pixels). Every full-screen pass costs that again.
Plan a quality switch (pixel ratio 1.25–1.5 when post-processing is on, or dynamic resolution) and count procedural
canvas textures against memory (ten 2048² RGBA canvases with mips ≈ 220 MB of GPU memory, plus the canvases themselves in JS memory).
KTX2 advice in the repo does not apply to textures generated at runtime.

---

## 3. Lighting and shadows for interiors

### Units [repo, r187 ok]
| Light | Shadows | Intensity unit |
|---|---|---|
| AmbientLight, HemisphereLight | no | plain multiplier |
| DirectionalLight | yes | plain multiplier |
| PointLight | yes, 6 faces | candela, inverse-square (`decay` 2) |
| SpotLight | yes, 1 map | candela, inverse-square |
| RectAreaLight | **no** | nits; lights only Standard/Physical materials |
| LightProbe | no | multiplier (spherical harmonics) |

- Point/spot values typically run to the hundreds; `light.power = 800` sets lumens and writes the candela value. `light.distance` is a smooth cutoff (0 = none).
- `new THREE.PointLight(0xffffff, 1, 100)` (old habit) is almost invisible.

### Sun through a window: directional light + tight shadow frustum [repo]
```js
const sun = new THREE.DirectionalLight(0xffffff, 3);
sun.position.set(5, 10, 5);              // direction = position → target; distance only matters to the shadow camera
sun.target.position.set(0, 0, 0);
scene.add(sun, sun.target);              // add the target when you move it
sun.castShadow = true;

const cam = sun.shadow.camera;           // orthographic; near/far are distances from the light
cam.left = -10; cam.right = 10; cam.top = 10; cam.bottom = -10;
cam.near = 0.5; cam.far = 50;
cam.updateProjectionMatrix();            // needed whenever these change after first render

sun.shadow.mapSize.set(2048, 2048);      // default is only 512×512
sun.shadow.normalBias = 0.02;            // acne at grazing light
sun.shadow.bias = -0.0001;               // start tiny; negative fights acne
sun.shadow.radius = 1;                   // >1 widens the PCF filter / VSM blur (no effect with BasicShadowMap)
sun.shadow.intensity = 0.7;              // 0 removes, 1 full darkness: lightens shadows without fill lights
```
- Debug with `new THREE.CameraHelper(sun.shadow.camera)`; call its `update()` after changes.
- Freeze shadow rendering for static scenery and refresh only when something changes:
  `sun.shadow.autoUpdate = false; sun.shadow.needsUpdate = true;` (global variant: `renderer.shadowMap.autoUpdate`).
  [mine] The sun moves about 0.25° per minute, so re-render the sun shadow map only when the computed direction changes by more than a small threshold, or when a door moves.
- VSM: blurs the map (`shadow.blurSamples`, default 8); with VSM every receiver also casts; **not supported for PointLight** (warns and skips) [r187 ok].
- Point/spot shadow cameras are derived every pass: spot fov = `2 × angle × shadow.focus`, far = `light.distance`. Tune through `angle`, `shadow.focus`, `distance`, not `shadow.camera.fov/far`.
- The `SunLight` addon (two cascades fitted to the view) is offered by the repo for large outdoor scenes.
  **[r187 differs]** the r187 source comment says SunLight "is not a good fit for small, bounded scenes like dioramas, single rooms or model-viewers". Use a plain `DirectionalLight` with a room-sized frustum (about ±4 m for our flat).
- [r187 ok, new in r187, not in repo] the shadow pass now honours `light.shadow.camera.layers` when a layer other than 0 is set, so casters can be chosen per light. Lighting itself is still not filtered per mesh by layers [repo].
- [mine] Give walls and ceiling real thickness (boxes) and `castShadow = true` so sunlight only enters through the window openings; keep the shadow frustum fitted to the flat so 2048² gives roughly 4 mm per texel. The shadow pass draws the opposite face side by default (`FrontSide` → `BackSide`, override with `material.shadowSide`) [r187 ok], which matters for thin single-sided walls.

### Sky light / soft fill
- `RectAreaLight` as a window-shaped emitter [repo]:
  ```js
  import { RectAreaLightUniformsLib } from "three/addons/lights/RectAreaLightUniformsLib.js";
  RectAreaLightUniformsLib.init();                     // once, WebGLRenderer
  const windowLight = new THREE.RectAreaLight(0xffffff, 5, width, height); // nits
  windowLight.position.set(x, y, z);
  windowLight.lookAt(tx, ty, tz);                      // emits from its front face
  ```
  No shadows, Standard/Physical only. Good for the blue sky-fill entering a window; furniture will not occlude it.
- `HemisphereLight(skyColor, groundColor, intensity)` and `AmbientLight` are flat fills [repo]. [mine] They flatten interiors; prefer probe-based indirect light and keep these very low.

### Environment map generated in code (no HDR download) [repo, r187 ok]
```js
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
const pmrem = new THREE.PMREMGenerator(renderer);
const room = new RoomEnvironment();
scene.environment = pmrem.fromScene(room, 0.04).texture;   // fromScene(scene, sigma, near, far)
room.dispose(); pmrem.dispose();
scene.environmentIntensity = 1;          // lighting contribution only
scene.environmentRotation.set(0, a, 0);
scene.backgroundBlurriness = 0; scene.backgroundIntensity = 1;
```
- `PMREMGenerator.fromScene` is the path for **generated** environments; for equirect files the renderer prefilters by itself.
- [mine] We can pass our own small scene (procedural sky dome + emissive window cards + room proxy) to `fromScene` per time of day, so reflections and ambient specular match the hour. Regenerate only when the time changes noticeably.
- Local reflections: `CubeCamera` + `WebGLCubeRenderTarget(256)`; hide the reflective mesh, `cubeCamera.update(renderer, scene)`, show it again [repo]. Six scene renders per update: bake once, not per frame.
- `scene.environment` lights Standard/Physical on both renderers, Lambert/Phong only on WebGLRenderer [repo].

### Indirect light approximations: light probes [repo, r187 ok with one correction]
```js
import { LightProbeGenerator } from "three/addons/lights/LightProbeGenerator.js";
const cubeCamera = new THREE.CubeCamera(0.1, 100, new THREE.WebGLCubeRenderTarget(256));
cubeCamera.update(renderer, scene);
const probe = await LightProbeGenerator.fromCubeRenderTarget(renderer, cubeCamera.renderTarget); // async!
scene.add(probe);
```
Position-dependent ambient on WebGLRenderer:
```js
import { LightProbeGridWebGL } from "three/addons/lighting/LightProbeGridWebGL.js";
const grid = new LightProbeGridWebGL(10, 4, 10);  // volume size in world units, centred on its position
grid.position.set(0, 2, 0);
scene.add(grid);
grid.bake(renderer, scene);                        // bake again when static lighting changes
```
- **[r187 differs]** The repo says "size + 1 probes per axis by default". In 0.187.0 the default is
  `Math.max(1, Math.round(size))` probes per axis, placed at **cell centres** (half a cell inside the volume).
  The class now extends `Light`, has a `priority` property for overlapping grids, and grids are selected
  **per fragment** (0.186 chose one grid per object by object origin). Pass explicit probe counts:
  `new LightProbeGridWebGL(w, h, d, wProbes, hProbes, dProbes)`.
- [r187 ok] `bake(renderer, scene, { cubemapSize = 8, near = 0.1, far = 100, bounces = 0, start, count, pass })`.
  `bounces` adds indirect passes (whole-grid bakes only); `start`/`count` allow baking a few probes per frame.
  It stores L2 SH in a 3D render target, all on the GPU, no readback.
- [mine] This is the most promising built-in route to "sunlight bounces off the floor and warms the ceiling" on WebGL2:
  one grid per room (two grids with `priority`), re-baked when the sun or lamps change. Cost and look on iPad and
  under software rendering are untested; each probe is one cube-camera capture (six low-res scene renders) per pass
  [r187 ok], so a 6×4×6 grid with one bounce is 1 728 small renders. Spread with `start`/`count` if it stalls.

### Lightmaps and AO maps [repo]
- `material.lightMap` + `lightMapIntensity` bake indirect light; `material.aoMap` + `aoMapIntensity` bake occlusion.
- Both sample `uv` (channel 0) by default. A separate unwrap goes in `uv1` with `texture.channel = 1`. The old "copy uv to uv2" trick is obsolete.
- ORM packing: `aoMap` reads R, `roughnessMap` reads G, `metalnessMap` reads B, `alphaMap` reads G. One canvas can carry AO + roughness.
- The repo gives no baking workflow. [r187 ok, not in repo] 0.187.0 adds `three/addons/utils/unwrapUVs.js` (CPU `uv1` atlas generation, renderer-neutral) and `three/addons/lighting/LightMapper.js` (**WebGPURenderer only**); `three/addons/misc/ProgressiveLightMap.js` still exists for WebGL.
- [mine] Cheap procedural AO: paint corner/skirting darkening gradients into a canvas and use it as `aoMap` for walls, floor and ceiling (their box UVs are simple), and add blob shadows under furniture.

### Contact shadows (fake, cheap) [repo]
```js
const size = 128;
const canvas = document.createElement("canvas");
canvas.width = canvas.height = size;
const ctx = canvas.getContext("2d");
const g = ctx.createRadialGradient(size/2, size/2, 0, size/2, size/2, size/2);
g.addColorStop(0, "rgba(0,0,0,0.6)"); g.addColorStop(1, "rgba(0,0,0,0)");
ctx.fillStyle = g; ctx.fillRect(0, 0, size, size);
const tex = new THREE.CanvasTexture(canvas);
tex.colorSpace = THREE.SRGBColorSpace;
const blob = new THREE.Mesh(
  new THREE.PlaneGeometry(2, 2),
  new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }));
blob.rotation.x = -Math.PI / 2;
blob.position.y = 0.001;                // avoid z-fighting
```
Silhouette-accurate version: render depth from below into a render target and blur it (official `webgl_shadow_contact` example, `HorizontalBlurShader`/`VerticalBlurShader`). `ContactShadows` is a drei component, not three.js.

### Night lamps and light-count rules [repo]
- The set of lights is compiled into every lit material. **Adding/removing a light or toggling `castShadow` recompiles all lit materials.** Keep every lamp in the scene from the start and switch it with `intensity`.
- Every shadow-casting light adds depth passes (six for a point light). Leave `castShadow` off where the shadow is not needed.
- [mine] For the ceiling lamp prefer a `SpotLight` (one shadow map) pointing down or an unshadowed point light plus blob shadows; a shadowed `PointLight` costs six passes on iPad. Freeze lamp shadows with `shadow.autoUpdate = false`.

---

## 4. Procedural materials and textures made in code

The repo gives the **plumbing** (canvas/data textures, colour space, wrap, filtering, channels, shader hooks) but
**no recipes** for wood, wallpaper, paint or fabric, no noise code and no normal-map generation.

### Canvas texture [repo]
```js
const canvas = document.createElement("canvas");
canvas.width = canvas.height = 1024;
const ctx = canvas.getContext("2d");
// ...draw planks, grain, wallpaper pattern...
const map = new THREE.CanvasTexture(canvas);    // sets needsUpdate on construction
map.colorSpace = THREE.SRGBColorSpace;          // canvas colours are sRGB (colour maps only)
map.wrapS = map.wrapT = THREE.RepeatWrapping;   // default clamps
map.repeat.set(4, 4);
map.anisotropy = renderer.capabilities.getMaxAnisotropy(); // sharp at grazing angles (floors)
// after redrawing the canvas: map.needsUpdate = true;
```
- Wrap, filters, anisotropy, colourSpace and `flipY` apply at upload: set them before the first render or set `map.needsUpdate = true`. `repeat`, `offset`, `rotation`, `center` apply every frame.
- Adding a map to a material that has already rendered needs `material.needsUpdate = true`.
- Non-power-of-two sizes may use mipmaps and repeat wrapping in WebGL 2.
- Share one texture across materials; `texture.clone()` shares the image upload (atlas pattern via `offset`/`repeat`).

### Data texture [repo]
```js
const data = new Uint8Array(size * size * 4);   // RGBA bytes
// fill...
const tex = new THREE.DataTexture(data, size, size);
tex.needsUpdate = true;
```
Defaults differ from `Texture`: `NearestFilter` both ways, `flipY` false, **no mipmaps**.
[mine] For tiling roughness/normal data set `magFilter = LinearFilter`, `minFilter = LinearMipmapLinearFilter`,
`generateMipmaps = true`, `wrapS/T = RepeatWrapping`, otherwise it shimmers.

### GPU-generated textures [repo]
`WebGLRenderTarget` + a full-screen shader pass → use `renderTarget.texture` as any map
(`{ samples: 4 }` for MSAA, `{ count: 2 }` for MRT, `depthTexture` for depth). Useful to bake noise-based
albedo/roughness once at start instead of running noise per pixel every frame.

### Material slots and parameters [repo]
```js
new THREE.MeshStandardMaterial({
  color, map,                     // colour (sRGB map)
  roughness: 1.0, roughnessMap,   // 0 mirror … 1 fully diffuse; multiplied by map G
  metalness: 0.0, metalnessMap,   // multiplied by map B (keep 1 when a map drives it)
  normalMap, normalScale: new THREE.Vector2(1, 1),
  bumpMap,                        // also supported (height → perturbed normal, no normal map needed)
  aoMap, aoMapIntensity: 1,       // R channel
  displacementMap, displacementScale, displacementBias, // needs a subdivided mesh
  emissive, emissiveIntensity, emissiveMap,             // emissive must be non-black for the map to show
  envMap,                         // or rely on scene.environment
});
```
`MeshPhysicalMaterial` extras named by the repo with their use: `clearcoat`/`clearcoatRoughness` (lacquer, car paint),
`sheen`/`sheenColor`/`sheenRoughness` (fabric, velvet), `transmission`/`thickness`/`ior` (1–2.333)/`attenuationDistance`/
`attenuationColor` (glass), `anisotropy`/`anisotropyRotation` (brushed metal), `iridescence`, `dispersion`,
`specularIntensity`/`specularColor`, `retroreflectivity` [r187 ok].

Glass from the repo:
```js
new THREE.MeshPhysicalMaterial({ color: 0xffffff, metalness: 0, roughness: 0, transmission: 1, thickness: 0.5, ior: 1.5 });
// refracts opaque objects and scene.background behind it; scene.environment adds reflections
```
Cost reminder: transmission doubles the opaque pass. [mine] For window panes on iPad, start with a plain
transparent material (low opacity, roughness ≈ 0.03, environment reflections) and only test `transmission` as an optional high tier.

- **[r187 differs]** `iridescenceThicknessRange: [100, 400]` (used in the repo's Physical snippet) is deprecated in r187 → `iridescenceThicknessMinimum` / `iridescenceThicknessMaximum`; the old property still works with a one-time warning.
- [r187 ok, new in r187, not in repo] `MeshPhysicalMaterial.diffuseRoughness` (0–1, EON rough-diffuse model, plus `diffuseRoughnessMap`) "for clay, concrete, unpolished materials". Candidate for matte painted walls.

Other useful material facts [repo]
- `polygonOffset`, `polygonOffsetFactor`, `polygonOffsetUnits` fix z-fighting (posters, switch plates, decals on walls).
- Transparent objects are sorted back-to-front by object and still write depth unless `depthWrite: false`; prefer `alphaTest` cut-outs (stay in the opaque pass).
- Material cost order: Basic < Lambert < Phong < Standard < Physical. Use Physical only where its features show.
- Multi-material boxes: `BoxGeometry` has six groups in order +x, −x, +y, −y, +z, −z.
- Tangents: `geometry.computeTangents()` needs index + position + normal + uv. [mine] Built-in materials do not need a tangent attribute for ordinary tangent-space normal maps.

### PBR parameter ranges
The repo states only the generic meaning of roughness/metalness and the feature-to-material hints above. It has
**no numeric ranges** for specific surfaces. Starting points below are **[mine]** (common PBR practice), to be tuned in the critique loop:

| Surface | Material | Starting values |
|---|---|---|
| Laminate / varnished wood floor | Standard (Physical only if clearcoat shows) | metalness 0; roughness 0.35–0.6 with ±0.1 variation from a roughness map; optional clearcoat 0.2–0.5, clearcoatRoughness 0.2–0.4; subtle plank-gap normal/bump; max anisotropy |
| Matte painted wall | Standard | metalness 0; roughness 0.85–0.95; very faint roller-texture bump; albedo no brighter than about 0.8 linear |
| Wallpaper | Standard | metalness 0; roughness 0.7–0.9; fine embossed bump; repeat sized to real pattern (about 53 cm roll width) |
| Bedding / fabric | Physical | metalness 0; roughness 0.8–1; sheen 0.3–1, sheenRoughness 0.5–0.8, sheenColor a lighter tint; weave bump |
| Window glass | Standard/Physical transparent | metalness 0; roughness 0–0.05; opacity 0.1–0.25 or transmission 1 + ior 1.5 + thin thickness (costly) |
| Metal (handles, chair legs) | Standard | metalness 1; roughness 0.2–0.5; needs an environment map to look like metal |
| Plastic (switches, chair shell) | Standard | metalness 0; roughness 0.3–0.6 |

### Extending built-in materials with shader code [repo]
```js
material.onBeforeCompile = (shader) => {
  shader.uniforms.uTime = { value: 0 };
  material.userData.shader = shader;            // keep for per-frame updates
  shader.fragmentShader = shader.fragmentShader.replace(
    "#include <color_fragment>",
    `#include <color_fragment>
     // diffuseColor is available here: add procedural variation`);
};
material.customProgramCacheKey = () => "wood-v1"; // required when different materials inject different code
```
Injection points: vertex `<begin_vertex>` (`vec3 transformed`), `<beginnormal_vertex>` (`vec3 objectNormal`),
`<project_vertex>`; fragment `<color_fragment>` (`diffuseColor` after map/vertex colours), `<opaque_fragment>`
(writes `gl_FragColor` before tone mapping), `<fog_fragment>`. There is **no** `output_fragment` chunk
(a replace on it silently does nothing). `onBeforeCompile` runs before includes are resolved.
[r187 ok, not in repo] r187 removed the `cube_uv_reflection_fragment` chunk and the `CubeUVReflectionMapping`
constant (PMREM internals were rewritten); do not reference either in custom shaders.

ShaderMaterial rules [repo, r187 ok]: always GLSL ES 3.00 (`texture()`, `dFdx`, `fwidth`, `textureLod` available;
`texture2D`, `gl_FragColor`, `varying` remain as aliases); `uv1`–`uv3` and `tangent` must be declared by hand;
never name a uniform `position`, `normal`, `uv`, `modelViewMatrix` or `cameraPosition`; `material.opacity` is not
uploaded (declare your own uniform); a variable named `texture` breaks. `renderer.debug.onShaderError` receives the
assembled sources on compile failure.

---

## 5. Sky, atmosphere, time of day, fog, clouds

Repo coverage is minimal [repo]:
```js
scene.background = new THREE.Color(0x111318);           // or CubeTexture, or equirect Texture with mapping set
scene.fog = new THREE.Fog(color, near, far);            // linear
scene.fog = new THREE.FogExp2(color, density);          // exponential (pick one)
scene.backgroundBlurriness = 0.5; scene.backgroundIntensity = 1; scene.backgroundRotation.y = Math.PI;
new THREE.HemisphereLight(0x87ceeb, 0x8b6f47, 0.6);     // sky colour from above, ground colour from below
```
- An unmapped texture as `scene.background` is drawn as a flat screen quad, not a sky.
- Under WebGPURenderer the whole frame including the background is tone-mapped (from the R3F skill).
- Fog switching recompiles materials (first frame with fog on a material stalls) → decide fog on/off once.

Nothing on sun position maths, atmospheric scattering, clouds, stars or exposure by time of day.

[r187 ok, not in repo] `three/addons/objects/Sky.js` exists in 0.187.0: a `ShaderMaterial` sky dome (BackSide,
`depthWrite: false`, ends with the tone-mapping and colour-space includes) with uniforms `turbidity`, `rayleigh`,
`mieCoefficient`, `mieDirectionalG`, `sunPosition`, and procedural clouds `cloudScale`, `cloudSpeed`,
`cloudCoverage`, `cloudDensity`, `cloudElevation`, plus `showSunDisc`, `time`. It is unchanged from 0.186.1.
`SkyMesh.js` is the node-material variant. [mine] This covers "sky colour + clouds drawn in code"; render it into
the PMREM environment as well so interior ambient follows the hour. Night sky, moon, city glow and exposure curve
are ours to write.

---

## 6. Post-processing and its cost

### Composer chain order [repo, r187 ok]
`RenderPass` → linear-space effects (bloom, DOF, SSAO, outline) → `SMAAPass` (linear input) → `OutputPass`
(tone mapping + sRGB, exactly once) → `FXAAPass` (needs sRGB input; only if FXAA is used).
```js
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { SMAAPass } from "three/addons/postprocessing/SMAAPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";

const composer = new EffectComposer(renderer,
  new THREE.WebGLRenderTarget(innerWidth, innerHeight, { type: THREE.HalfFloatType, samples: 4 })); // MSAA for the composer
composer.setSize(innerWidth, innerHeight);       // scales by pixel ratio
composer.addPass(new RenderPass(scene, camera));
const bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight), 1.5, 0.4, 0.85); // strength, radius, threshold
composer.addPass(bloom);
composer.addPass(new SMAAPass());                // no arguments
composer.addPass(new OutputPass());
// loop: composer.render();  (not renderer.render)
```
- `antialias: true` on the renderer does **not** reach the composer's buffers; pass your own target with `samples` or use SMAA/FXAA.
- The composer copies the renderer pixel ratio at construction: call `renderer.setPixelRatio()` first (or `composer.setPixelRatio()` later). On resize call `composer.setSize(w, h)` only; never resize passes by hand.
- `UnrealBloomPass`: `strength`, `radius`, `threshold` are live properties; threshold is the luminance above which things glow. Passing a half-size resolution is undone by `addPass` [r187 ok: `addPass` calls `pass.setSize`].
- Forgetting `OutputPass` = no tone mapping/sRGB. `GammaCorrectionShader` is the outdated substitute.
- Selective bloom needs two composers and a darkened-material traverse per frame (scene rendered twice) and `scene.background = null` during the bloom render. [mine] Avoid it: with HDR buffers, let the sun patch, sky through the window and lamp emissives exceed the threshold naturally.
- `SSAOPass(scene, camera, w, h)`: `kernelRadius` (default 8), `minDistance` 0.005, `maxDistance` 0.1; debug views via `ssaoPass.output = SSAOPass.OUTPUT.SSAO | Blur | Depth | Normal`. Must follow a `RenderPass`. [r187 ok, not in repo] `GTAOPass` also ships for WebGL.
- `BokehPass(scene, camera, { focus, aperture, maxblur })`.
- Colour grading: `ShaderPass(VignetteShader)` (`offset`, `darkness`); `ShaderPass(ColorCorrectionShader)` with `powRGB`/`mulRGB`/`addRGB` (default `powRGB` (2,2,2) darkens — start from (1,1,1)); `FilmPass(intensity, grayscale)` for grain; or a custom `ShaderPass` whose `tDiffuse` uniform receives the previous pass. Keep custom grading before `OutputPass` (linear) unless it needs sRGB.

### Built-in effects without a composer [repo, r187 ok]
```js
const renderer = new THREE.WebGLRenderer({ antialias: true, outputBufferType: THREE.HalfFloatType });
renderer.setEffects([bloomPass]);     // then plain renderer.render(scene, camera)
```
- Requires `outputBufferType` HalfFloat/Float (otherwise logs an error and applies nothing). Tone mapping and colour space are applied automatically after the effects; do not add `OutputPass` (warns) or `FXAAPass`.
- Anti-aliasing comes from `antialias: true` [r187 ok: internal HDR target uses 4 samples]. Resizes with `renderer.setSize()`.
- Effects get no delta time, so `FilmPass` grain breaks there [r187 ok: still no delta passed].
- [r187 ok, new in r187] effects may request scene depth via `needsDepthTexture`.
- [mine] Attractive for us: HDR + MSAA + bloom + tone mapping with one fewer resolve than a composer. Needs testing in Safari and in headless software rendering before committing.

### Cost
The repo gives no per-pass timings. What it does say: fragment cost scales with pixel ratio²; each pass is a
full-screen fill; SSAO-type passes re-render scene data; selective bloom renders the scene twice.
[mine] Budget for iPad: bloom (multi-level blur) + one grading pass at pixel ratio ≤1.5 is realistic; screen-space AO
at 2732×2048 probably is not, so get AO from maps, blobs and the probe grid. Software rendering in the screenshot
container will be slow for all of it; keep a URL switch to disable post for fast iteration.

---

## 7. First-person controls, collision, touch input, mobile Safari / iPad

What the repo offers [repo, r187 ok]
- `PointerLockControls(camera, document.body)`: `controls.lock()` from a user gesture, `lock`/`unlock` events, `controls.isLocked`, `controls.pointerSpeed`, `controls.moveForward(d)` / `moveRight(d)` (parallel to the ground), camera is `controls.object` (`getObject()` was removed in r168).
  Movement smoothing pattern:
  ```js
  velocity.z = THREE.MathUtils.damp(velocity.z, 10 * (Number(fwd) - Number(back)), 10, delta);
  controls.moveForward(velocity.z * delta);
  ```
- `FirstPersonControls`: drag-to-look, WASD, `update(delta)` is mandatory (NaN without it); touch = one finger forward, two fingers backward. No `activeLook` property.
- Pointer events (`pointerdown/move/up`) cover mouse, touch and pen with one listener set.
- NDC for picking must use `renderer.domElement.getBoundingClientRect()`.
- Raycasting: pass the smallest explicit list with `recursive = false`; `raycaster.far` limits reach (door interaction within arm's length); `raycaster.layers.set(n)` filters before geometry tests; back faces are not hit unless `DoubleSide`; **invisible meshes are still raycast**, so simple invisible proxies can stand in for complex objects (door hit box).
- The fundamentals skill notes that Euler order matters (`"XYZ"` default, `"YXZ"` available). [mine] Use `"YXZ"` for a yaw-then-pitch camera, as `PointerLockControls` does internally.

Gaps (nothing in the repo): collision, virtual joystick, touch look, Safari/iOS behaviour.
- [r187 ok] `PointerLockControls` listens only to `mousemove` + Pointer Lock events, so it does nothing on touch. iPad needs our own controls.
- [r187 ok] `three/addons/math/Octree.js` and `Capsule.js` exist (used by the official FPS example), but [mine] for an axis-aligned two-room flat, 2D circle-versus-rectangle collision in the XZ plane (walls, furniture footprints, door leaf) is simpler, cheaper and easier to keep in the central layout file.
- [mine] iPad Safari checklist to verify on the device (not from the repo): `touch-action: none` and `user-select: none` on the canvas; block pinch/double-tap zoom and rubber-band scrolling; size with `visualViewport`/`100dvh` and handle rotation; left-thumb virtual stick + right-side drag look with per-pointer ids; no reliance on Pointer Lock, hover or keyboard; handle `webglcontextlost`/`restored` (Safari drops contexts under memory pressure); pause the loop on `visibilitychange` (the `Timer.connect(document)` call already protects the delta); keep total render-target + texture memory modest.

---

## 8. WebGL vs WebGPU / TSL

What the repo says [repo]
- All main examples use `WebGLRenderer`; each skill ends with a WebGPU/TSL section. The README claims the three.js docs now steer LLMs to `WebGPURenderer` + TSL for custom shaders (not verified by me).
- `WebGPURenderer` (`import * as THREE from "three/webgpu"`): must `await renderer.init()` before use; falls back to a WebGL 2 backend automatically; `forceWebGL: true` forces it; `renderer.backend.isWebGPUBackend` tells which runs; canvas is transparent by default; no `renderer.capabilities` (use `renderer.getMaxAnisotropy()`).
- WebGL-only: `ShaderMaterial`, `RawShaderMaterial`, `onBeforeCompile`, `EffectComposer` and its passes, `renderer.setEffects`, `RectAreaLightUniformsLib`, `WebGLCubeRenderTarget`, `LightProbeGridWebGL`, global `renderer.shadowMap.autoUpdate`.
- WebGPU-only: node materials (`MeshStandardNodeMaterial` …), TSL (`three/tsl`), `RenderPipeline` post-processing with nodes from `three/addons/tsl/display/*` (bloom, GTAO `ao()`, `dof`, `fxaa`, `smaa`, `traa`, `lut3D`, `film`), `LightProbeGrid`, `ClusteredLighting`/`DynamicLighting`, coloured shadows (`shadowMap.transmitted`), compute.
- `WebGLNodesHandler` lets WebGLRenderer draw node materials as a migration aid (no VSM shadows, MRT, transmission or WebGPU post stack).
- Behaviour differences on WebGPU: environment does not light Lambert/Phong; `Points` are 1 px; `LineLoop` unsupported; background is tone-mapped.
- TSL replaces GLSL strings with `Fn` graphs; `glslFn`/`wgslFn` are backend-specific; built-in `time`/`deltaTime` nodes; MaterialX noise nodes such as `mx_fractal_noise_float`, `mx_noise_float` are available for procedural patterns.

The repo gives **no recommendation** for mobile or for headless testing.

[mine] Recommendation for this project: **WebGLRenderer (WebGL 2)**.
- The screenshot loop runs in headless Chromium with software rendering; WebGL2 there is already confirmed by the hand-off note, WebGPU there is not. If we used `WebGPURenderer`, the container would likely exercise the WebGL 2 fallback backend while a recent iPad would run the WebGPU backend, so the critique loop would judge a different code path from the one the owner sees.
- Everything we need exists on the WebGL side in 0.187.0: `Sky.js` (ShaderMaterial), `LightProbeGridWebGL`, PCF/VSM shadows, `EffectComposer` or `setEffects`, `onBeforeCompile` for procedural material detail.
- Cost of the choice: r187's new `LightMapper` (lightmap baker) is WebGPU-only.

---

## 9. Verification, screenshots, critique loops

The repo has no workflow for this. Usable fragments [repo]:
- `preserveDrawingBuffer: true` "keep the drawing buffer for readPixels / screenshots".
- `renderer.info` counters and the frame-timing snippet (section 2) as objective metrics.
- `await renderer.compileAsync(scene, camera)` so the first frame is complete.
- Debug views: `SSAOPass.OUTPUT.*`; write UVs/normals to `gl_FragColor`; `CameraHelper(light.shadow.camera)`, `DirectionalLightHelper`, `PointLightHelper`, `SpotLightHelper`, `HemisphereLightHelper`, `RectAreaLightHelper` (must be a child of the light); `renderer.debug.onShaderError`.
- The README's own "Verification" section describes how the *skills* were checked (import paths exist in the package, JS blocks parse, no removed API in examples), not how to verify a scene.

[mine] For our Playwright loop: wait for `compileAsync`, any probe/PMREM bakes and a fixed number of rendered
frames, then set a `window.__ready` flag before the screenshot; log `renderer.info.render.calls/triangles`,
`memory.textures` and `programs.length` per camera spot as a regression metric (frame rate under software rendering
says nothing about iPad); treat any console warning from three (deprecations are logged with clear text) as a test failure;
add URL switches for time, camera spot, post on/off and helper overlays.

---

## 10. API accuracy against three 0.187.0

### Confirmed correct in 0.187.0 (spot checks in source)
`Timer` (`connect`, `update`, `getDelta`, `getElapsed`); `Clock` deprecation warning; `PCFSoftShadowMap` fallback
warning; `LightShadow.intensity`; default `shadow.mapSize` 512; `AgXToneMapping`, `NeutralToneMapping`;
`WebGLRenderer({ outputBufferType })`, `setEffects`, `setNodesHandler`, `compileAsync`; `Object3D.pivot`,
`Object3D.dispose`; `Material.forceSinglePass`; `MeshPhysicalMaterial.retroreflectivity`; `HTMLTexture`;
`Scene.environmentIntensity/environmentRotation/backgroundBlurriness`; ShaderMaterial `#version 300 es` prefix;
`RenderPipeline` exported from `three/webgpu` (`PostProcessing` kept as alias); VSM unsupported for point lights;
`LightProbeGenerator.fromCubeRenderTarget` is async; constructors `SSAOPass(scene, camera, w, h, kernelSize)`,
`SMAAPass()`, `FXAAPass()`, `FilmPass(intensity, grayscale)`, `HalftonePass(params)`,
`UnrealBloomPass(resolution, strength, radius, threshold)`; `EffectComposer` copies pixel ratio and uses a
HalfFloat target without samples; `FirstPersonControls.dampingFactor` exists and `activeLook` does not;
`PointerLockControls.pointerSpeed/moveForward` exist and `getObject` does not. Every addon path the skills import
exists in 0.187.0 (`SunLight`, `SunLightNode`, `LightProbeGridWebGL`, `LightProbeGrid`, `ClusteredLighting`,
`DynamicLighting`, `RectAreaLightUniformsLib`, `RectAreaLightTexturesLib`, `HDRLoader`, `UltraHDRLoader`,
`FXAAPass`, `WebGLNodesHandler`, `BloomNode`, `GTAONode`, `RoomEnvironment`, …). `RGBELoader.js` is still shipped.

### Outdated or incomplete for 0.187.0
1. **`LightProbeGridWebGL` defaults** — repo: "size + 1 probes per axis by default". r187: `round(size)` probes per axis at cell centres; class extends `Light`; new `priority`; per-fragment selection among several grids.
2. **`SunLight`** — r187 docs warn it is unsuitable for single rooms. For WebGPU the registration changed: `renderer.library.addLight(SunLightNode, SunLight)` is deprecated in r187 in favour of `SunLight.registerNode(SunLightNode)`.
3. **`iridescenceThicknessRange`** (in the repo's MeshPhysicalMaterial snippet) — deprecated in r187; use `iridescenceThicknessMinimum/Maximum`.
4. **New in r187, absent from the skills**: `MeshPhysicalMaterial.diffuseRoughness(+Map)`; shadow-caster selection via `shadow.camera.layers`; `setEffects` depth access (`needsDepthTexture`); `three/addons/lighting/LightMapper.js` (WebGPU), `three/addons/utils/unwrapUVs.js`, `three/addons/lighting/vxgi/VXGIIrradiance.js`, `JXLLoader`, TSL `lensDirt`.
5. **Removed in r187**: constant `CubeUVReflectionMapping`, shader chunk `cube_uv_reflection_fragment`, addon `libs/surfaceNet.js`. The skills do not use them, but old snippets from elsewhere might. `PMREMGenerator` was rewritten internally; its public methods (`fromScene`, `fromEquirectangular`, `fromCubemap`, `dispose`) are unchanged.
6. **Version pins**: import-map URLs and the "pin to three@0.186.0" KTX2 note name the old release.

### Doubtful, or not verified by me
- Quick Start blocks call `renderer.setPixelRatio(window.devicePixelRatio)` uncapped, against the repo's own performance advice. Use the capped form.
- "`PCFShadowMap` is already soft": true in mechanism (5 noisy taps), but [mine] it will not give a wide, clean penumbra by itself; expect to tune `shadow.radius`, map size, or try VSM for the sun.
- "`three/examples/jsm/...` does not resolve": only true for browser import maps; under npm the path is exported. Prefer `three/addons/` anyway.
- README claim that three.js docs tell LLMs to prefer WebGPURenderer/TSL: not checked (threejs.org not consulted).
- All TSL rename claims (`label`→`setName`, `PI2`→`TWO_PI`, `rangeFog`, etc.), GTAONode parameter deprecations, WebGPU counters, R3F/drei and gltf-transform statements: not verified against r187 by me, and not needed if we stay on WebGLRenderer without React or downloaded assets.
- Runtime behaviour statements (what recompiles, what warns, FilmPass NaN in `setEffects`) were checked by reading source only, not by running.
- The repo's behaviour in Safari is unknown: it never mentions Safari, iOS or mobile GPUs.

---

## 11. Suspicious content

None found.
- Whole repo = 13 `SKILL.md`, `README.md`, `LICENSE`. No scripts, hooks, binaries, HTML comments, or hidden text. A Unicode scan found only `→`, `—`, `×`, `−`, `–` beyond ASCII; no zero-width, bidi-control or tag characters.
- No text addresses an AI agent with instructions outside three.js guidance. The YAML front matter `description: "... Use when ..."` lines are ordinary skill-trigger metadata about three.js topics.
- Commands that appear, all conventional and none run by me: README install lines (`npx skills add cloudai-x/threejs-skills`; `git clone` + `cp -r threejs-skills/skills/* ~/.claude/skills/`), and in the asset-pipeline skill `npx @gltf-transform/cli ...` and `npx gltfjsx model.glb --transform`.
- External URLs: `skills.sh`, the GitHub repo, `threejs.org`, `cdn.jsdelivr.net/npm/three@0.186.0/...` (import maps), `cdn.example.com` (placeholder). The R3F skill mentions that drei's `useGLTF` fetches a Draco decoder from a pinned gstatic URL (not relevant to us).

Advice on use: keep the repo as read-only reference material. Installing it into `.claude/skills` is the owner's
decision; if installed unmodified it would auto-load r186-specific statements (items 1–3 above) into future sessions.
