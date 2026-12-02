# Research notes: majidmanzarpour/threejs-game-skills

- Source: https://github.com/majidmanzarpour/threejs-game-skills (shallow clone, HEAD `8cbda8b` "Update Tripo, Gemini Image, and ElevenLabs integrations to current 2026 APIs"), MIT licence.
- Local copy: `/tmp/claude-0/-home-user/70658606-92cd-59d0-9210-fff23b72258a/scratchpad/refs/threejs-game-skills` (abbreviated below as `REPO/`).
- How it was read: every `SKILL.md`, every `references/*.md`, `AGENTS.md`, `README.md`, the whole VFX kit (`*.ts`), the whole Vite scaffold (`src/`, `tests/`, configs), the canvas inspector (`.mjs`), `check_evidence.py`, `generate_image.py`, `validate_skills.py`, `install.sh`, the credential probe, all `agents/openai.yaml`, and the three scorecard JPGs. The two large provider clients (`threejs_3d_asset.py` 78 KB, `threejs_audio_asset.py`) and the maintainer tests in `REPO/scripts/tests/` were skimmed and pattern-searched (network calls, file writes, env reads, shell use), not read line by line. Nothing from the repo was executed.
- API claims were checked against the real `three@0.187.0` npm tarball, unpacked read-only at `/tmp/claude-0/-home-user/70658606-92cd-59d0-9210-fff23b72258a/scratchpad/refs/three-187-src/package` (abbreviated `THREE187/`). Items marked **[verified r187]** come from reading that source; items marked **[unverified]** are my judgement.
- Text marked **ADAPTATION** is my own translation of a repo idea to our interior. It is not in the repo and has not been run.

---

## 0. Verdict

The repo is a pack of ten agent "skills" for building arcade/action **games** (racers, tower defence, dogfights) with Three.js `^0.184`. Its art direction is stylised neon, not photoreal, and it has **no content at all** on the things that define our project: interiors, sunlight through windows, indirect light, light probes, lightmaps, SSAO/GTAO, time-of-day, sun position, clouds, wood/wallpaper/fabric textures, normal maps, first-person look controls, wall collision, or WebGPU/TSL. About a third of the text (three of the ten skills, 157 KB of 505 KB) is about paid external generators (Tripo 3D, Gemini images, ElevenLabs audio), which our "everything in code, no other hosts" rule excludes outright; another fifth (the VFX builder, 95 KB) is combat effects such as spells and explosions.

What is worth taking is narrow but good:

1. the **verification harness** (deterministic test hooks, capture manifest with run IDs, canvas pixel metrics, console-error capture, software-GPU detection) — this maps almost one-to-one onto our "camera spots x 4 times of day" loop;
2. the **HDR/bloom discipline** (bloom threshold above 1.0 so only true emissives glow, NaN guards in GLSL);
3. a compact **PBR parameter table** and the **`onBeforeCompile` rules**;
4. working **seamless noise / FBM / Voronoi `DataTexture`** code;
5. **mobile render budgets** and the order in which to cut cost;
6. **touch-input hygiene** (pointer capture, cancel, `touch-action`, safe areas).

Expect to source all interior lighting, sky, materials and first-person guidance elsewhere.

---

## 1. Repo map

```
REPO/
  README.md                 install + usage of the skill pack; demo links; optional API keys
  AGENTS.md                 short agent policy: start at the director skill; default stack; quality bar
  install.sh                copies skills/ into ~/.claude/skills, ~/.codex/skills, ~/.gemini/config/skills
  package.json              maintainer scripts only (syntax check, validate, tests)
  scripts/                  maintainer validators + unit tests (mocked providers)
  skills/
    threejs-game-director/            ORCHESTRATION. scope rules, phase routing, evidence ownership
      references/evidence-manifest.md   capture manifest format + test-hook contract   <-- useful
      references/asset-recovery.md      paid-job failure handling (not relevant)
      references/workflow-evaluations.md  how maintainers compare pack revisions
      scripts/check_evidence.py         verifies declared captures exist / match run ID
      scripts/probe_asset_credentials.sh  sources shell profiles, prints KEY=SET|MISSING
    threejs-aaa-graphics-builder/     GRAPHICS. the most relevant skill
      references/authoring-recipes.md   modelling principles, renderer/lighting/fog/post overview
      references/shader-cookbook.md     env map, PBR recipes, glass, onBeforeCompile, sky dome, post chain, cheap tricks  <-- most useful file
      references/technical-art.md       render budgets, material kit roles, instancing/LOD
      references/visual-scorecard.md    10-category 0-3 rubric, thresholds, automatic failures, pixel-metric thresholds
      assets/scorecard-anchors/*.jpg    3 neon game screenshots as rubric anchors (not relevant to photoreal)
    threejs-aaa-vfx-builder/          COMBAT VFX (spells, explosions). Mostly irrelevant, except:
      references/vfx-architecture.md    depth pre-pass + HDR composer wiring, mobile tier table
      references/vfx-shaders-and-textures.md  NaN-safety rules, depth-fade GLSL, noise atlas spec
      assets/vfx-kit/ProceduralVfxTextures.ts  seamless value noise / FBM / Voronoi / flowmap DataTextures  <-- reusable code
      assets/vfx-kit/VfxShaders.ts      depth-fade GLSL, stylised ShaderMaterials
      assets/vfx-kit/ImpactPostPass.ts  one ShaderPass with a dormant fast-path (pattern only)
      assets/vfx-kit/VfxGeometry.ts, VfxTimeline.ts  ribbons, lightning, easing, seeded RNG
    threejs-gameplay-systems/         game loop/feel + the Vite scaffold
      references/game-feel.md           hitstop, screenshake, tweens (not relevant; tween helper is fine)
      references/genre-design.md        genre design (not relevant)
      references/physics-engine-selection.md  custom collision vs Rapier ladder; fixed timestep
      assets/threejs-vite-game/         Vite + TS scaffold: Renderer.ts, Loop.ts, InputController.ts (virtual stick),
                                        Game.ts (test hooks + diagnostics), styles.css (touch CSS), Playwright config + tests
      scripts/create_threejs_game.py    copies the scaffold
    threejs-game-ui-designer/         HUD/menus; touch-control and overlay pointer-event traps  <-- small but useful
    threejs-debug-profiler/           triage tables for blank canvas, bloom NaN, perf profiling order  <-- useful
    threejs-qa-release/               QA pass; canvas inspector; visual baselines; bot playtest
      scripts/inspect-threejs-canvas.mjs  Playwright capture + pixel metrics + budget rows  <-- useful to read, re-implement
      references/visual-test-harness.md   determinism contract for screenshots
      references/playtest-bot.md          headless WebGL caveats (SwiftShader)
      references/release-checks.md        mobile + release traps
    threejs-3d-generator/             Tripo API client (paid, external)        -- not usable here
    threejs-image-generator/          Gemini image API client (paid, external) -- not usable here
    threejs-audio-generator/          ElevenLabs API client (paid, external)   -- not usable here
```

---

## 2. Renderer setup, colour management, tone mapping, pixel ratio, performance

### 2.1 What the repo says

Scaffold renderer (`REPO/skills/threejs-gameplay-systems/assets/threejs-vite-game/src/core/Renderer.ts`):

```ts
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
```

Resize that only touches the buffer when it actually changed (called every frame, cheap):

```ts
export function resizeRenderer(renderer, camera, maxDpr = 2): boolean {
  const canvas = renderer.domElement;
  const width = Math.max(1, Math.floor(canvas.clientWidth));
  const height = Math.max(1, Math.floor(canvas.clientHeight));
  const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
  const needsResize = canvas.width !== Math.floor(width * dpr) || canvas.height !== Math.floor(height * dpr);
  if (needsResize) {
    renderer.setPixelRatio(dpr);
    renderer.setSize(width, height, false);   // false: CSS owns the canvas size
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  }
  return needsResize;
}
```

Rules from `authoring-recipes.md` / `shader-cookbook.md`:

- `ACESFilmicToneMapping` "suits cinematic stylized scenes; simpler tone mapping can read better for bright arcade games". No mention of AgX or Neutral.
- "Tune exposure against active gameplay, not a static title view."
- "Cap DPR: start at `Math.min(devicePixelRatio, 1.5)` on mobile, `2` on desktop, then profile."
- "Resize updates canvas, renderer, camera, composer, and UI CSS variables together."
- Frame loop clamps delta: `Math.min((time - last) / 1000, 0.05)`; one `requestAnimationFrame` loop only.
- Canvas textures used as albedo get `texture.colorSpace = THREE.SRGBColorSpace`; data/noise textures are left linear.

### 2.2 Render budgets (`technical-art.md`) — "starting contracts, not universal limits"

| Metric (worst view) | Desktop | Mobile |
| --- | --- | --- |
| Draw calls (`renderer.info.render.calls`) | <= 300 | <= 150 |
| Triangles | <= 750k | <= 300k |
| Geometries | <= 300 | <= 200 |
| Textures | <= 60 | <= 40 |
| Texture memory (est.) | <= 256 MB | <= 128 MB |
| Shadow-casting lights | <= 2 | 1 |
| Shadow map size | <= 2048 | <= 1024 |
| DPR cap | 2 | 1.5-2 |
| Post passes beyond render+output | <= 2 | 0-1 |

Quality tiers from `vfx-architecture.md`:

| Tier | DPR cap | Depth pre-pass | MSAA samples | Bloom |
| --- | --- | --- | --- | --- |
| Desktop / High | 2.0 | on | 4 | on |
| Mobile / Mid | 1.5 | off | 0 | on (half-res or lower DPR) |
| Low-end | 1.25 | off | 0 | off (plain `renderer.render`) |

Cost-cutting order: "When performance drops, cut post and shadow cost first, then cull/LOD/instance, then reduce asset density where it is least visible." And: "HDR MSAA targets scale with DPR squared. Drop `samples` to 0 and cap DPR to 1.25-1.5 before adding passes; on low-end devices bypass the composer."

Profiling order (`debug-playbook.md`): fix the scenario (viewport, DPR, camera view) -> baseline (frame time, calls, triangles, geometries, textures, render targets, heap) -> classify the bottleneck (CPU / GPU draw / GPU fragment / GPU vertex / memory) -> change one thing -> re-measure the same scenario.

Diagnostics object the scaffold publishes each frame (useful for our screenshot harness):

```ts
window.__THREE_GAME_DIAGNOSTICS__ = {
  frame, elapsed,
  renderer: { calls: info.render.calls, triangles: info.render.triangles,
              geometries: info.memory.geometries, textures: info.memory.textures },
  canvas: { clientWidth, clientHeight, width: canvas.width, height: canvas.height, dpr },
};
```

### 2.3 Relevance to us

- The budget table is a sensible first target for iPad. A small room should sit far below the draw-call and triangle rows; the binding constraints will be **fill rate** (DPR x post x shadow sampling) and **texture memory** from procedural maps.
- iPad reports `devicePixelRatio = 2`; start the cap at 1.5 and expose it via URL parameter so it can be tuned on the device.
- The repo never discusses AgX/Neutral tone mapping. All of `NoToneMapping, Linear, Reinhard, Cineon, ACESFilmic, Custom, AgX, Neutral` exist in r187 **[verified r187]**. For a photoreal interior with a very bright window, compare ACES, AgX and Neutral in the critique loop rather than taking the repo's ACES default on trust.

---

## 3. Lighting and shadows for interiors

### 3.1 What the repo says (all of it is generic game lighting)

`authoring-recipes.md`:

> A small readable stack: key (defines form), fill (keeps gameplay objects legible), rim/back (separates player and hazards from background), practical/emissive (beacons, engines, pickups, arena markers), and contact shadows or blobs (grounding).
>
> Real shadows go to hero, major hazards, and large world anchors. Use smaller shadow maps and fewer casters when profiling shows cost; cheap contact discs or transparent planes for pickups and hovering objects; tune bias against acne and peter-panning. Prefer baked-looking emissive cues, light cards, and small unlit decals over many unmeasured dynamic lights.

Scaffold light rig (`Game.ts`) — one hemisphere plus one shadowed directional with a tightly fitted orthographic shadow camera:

```ts
const hemisphere = new THREE.HemisphereLight('#f6f1df', '#2b322d', 1.7);
const sun = new THREE.DirectionalLight('#fff1bf', 2.6);
sun.position.set(-5, 9, 6);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.camera.near = 0.5;  sun.shadow.camera.far = 30;
sun.shadow.camera.left = -14;  sun.shadow.camera.right = 14;
sun.shadow.camera.top = 12;    sun.shadow.camera.bottom = -12;
```

Environment map prerequisite (`shader-cookbook.md`) — "Metals and glossy dielectrics read as flat gray without an environment map to reflect":

```ts
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture; // no HDR file needed
scene.environmentIntensity = 1.0;
pmrem.dispose();
```

Cheap grounding tricks (`shader-cookbook.md`, "Cheap Tricks"):

- **Vertex-colour AO**: `geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))`, material `{ vertexColors: true }`, darken cavities and creases. One attribute, zero draw calls.
- **Fake contact shadow**: flat `PlaneGeometry` with a radial-gradient `CanvasTexture`, `{ transparent: true, depthWrite: false }`, under the object.
- **Polygon-offset decals**: `{ polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1, transparent: true }` to avoid z-fighting on coplanar marks.
- **Emissive cues / light cards** in place of extra dynamic lights.

Budget: one shadow-casting light and a shadow map of at most 1024 on mobile.

Scorecard wording for lighting: 1 = "fog and bloom used as the style"; 2 = "intentional tone mapping, exposure, key/fill/rim, contact, depth"; 3 = "cinematic but readable, disciplined post". Automatic failure: "Fog, darkness, bloom, or particles are standing in for missing authored geometry."

### 3.2 Not covered by the repo (must come from elsewhere)

Sun through window openings; shadow frustum fitting to a room; soft penumbra control; light leaking at wall/floor seams; bounce light and colour bleeding; `LightProbe` / probe grids; lightmaps (`lightMap`, `uv1`); baked or screen-space AO (SSAO/GTAO, `aoMap`); `RectAreaLight` window fill; night lamps (`PointLight`/`SpotLight` shadows, their cost); environment maps captured from the actual room; exposure changes between noon and night.

### 3.3 ADAPTATION for our room (not from the repo; untested)

- The scaffold's "tight orthographic shadow camera" idea carries over directly: the whole flat fits in a box of at most about 6.7 x 4.8 x 2.3 m (depending on how the two spaces join), so a directional sun with a shadow frustum fitted to the room bounds gives very high texel density even at 1024-2048. In r187 `PCFShadowMap` is a 5-tap Vogel-disk filter rotated per pixel by interleaved gradient noise, with softness driven by `light.shadow.radius` **[verified r187: `THREE187/src/renderers/shaders/ShaderChunk/shadowmap_pars_fragment.glsl.js`]**; `shadow.intensity`, `shadow.radius` (default 1) and `shadow.blurSamples` (default 8, VSM) exist on `LightShadow` **[verified r187]**.
- Replace `RoomEnvironment` with a PMREM bake of our own sky + room shell, re-baked only when the time of day changes meaningfully (it is "one PMREM bake at startup, near-zero per frame" in the repo's words, so re-baking on a slow cadence is affordable).
- Vertex-colour AO and gradient contact-shadow planes are the cheapest way to get corner darkening and furniture grounding on iPad without an AO pass.
- r187 ships things the repo does not know about that are directly relevant; see section 10.3.

---

## 4. Procedural materials and textures made in code

### 4.1 PBR parameter recipes (`shader-cookbook.md`, copied)

"Use `MeshStandardMaterial` unless a `MeshPhysicalMaterial`-only feature (clearcoat, transmission, sheen) is visible during play." `envMapIntensity` values assume an environment map is set.

```ts
// Painted metal — dielectric paint over metal, read via clearcoat.
new THREE.MeshPhysicalMaterial({ color: 0x1f6feb, metalness: 0.0, roughness: 0.5,
  clearcoat: 0.9, clearcoatRoughness: 0.15, envMapIntensity: 1.0 });
// Bare brushed metal — needs the env map to look metallic.
new THREE.MeshStandardMaterial({ color: 0xaeb4bd, metalness: 1.0, roughness: 0.4, envMapIntensity: 1.1 });
// Rubber — near-black, kills the env map.
new THREE.MeshStandardMaterial({ color: 0x0a0a0b, metalness: 0.0, roughness: 0.92, envMapIntensity: 0.35 });
// Matte plastic — dielectric, mid roughness, muted reflection.
new THREE.MeshStandardMaterial({ color: 0xd23b3b, metalness: 0.0, roughness: 0.62, envMapIntensity: 0.6 });
// Glossy ceramic — sharp reflection, clearcoat for wet look.
new THREE.MeshPhysicalMaterial({ color: 0xf5f5f5, metalness: 0.0, roughness: 0.12,
  clearcoat: 1.0, clearcoatRoughness: 0.05, envMapIntensity: 1.0 });
// Emissive signal — dark base so only the glow reads; intensity > 1 feeds bloom.
new THREE.MeshStandardMaterial({ color: 0x101010, emissive: 0x18e0ff, emissiveIntensity: 2.5,
  metalness: 0.0, roughness: 0.4 });
// Cloth / fabric — high roughness + sheen for the soft edge highlight.
new THREE.MeshPhysicalMaterial({ color: 0x3a4a6b, metalness: 0.0, roughness: 0.9,
  sheen: 1.0, sheenRoughness: 0.5, sheenColor: new THREE.Color(0x8899bb), envMapIntensity: 0.5 });
```

Rule: "separate roles by roughness/metalness contrast (matte vs glossy, metal vs plastic), not hue alone."

Glass, real vs fake:

```ts
// REAL refractive glass
new THREE.MeshPhysicalMaterial({ metalness: 0.0, roughness: 0.05, transmission: 1.0,
  thickness: 0.5, ior: 1.5, envMapIntensity: 1.0 });
// "Cost: high. Each transmissive material triggers an extra scene render into a transmission
//  buffer every frame; fill-rate heavy and multiplies with resolution."

// CHEAP fake glass — no transmission buffer
new THREE.MeshPhysicalMaterial({ color: 0x88ccff, metalness: 0.0, roughness: 0.1,
  transparent: true, opacity: 0.25, clearcoat: 1.0, envMapIntensity: 1.5, depthWrite: false });
```

For window panes on iPad the cheap variant is the right default (r187 does expose `renderer.transmissionResolutionScale` if real transmission is ever wanted **[verified r187]**).

Material-kit discipline (`technical-art.md`): define named shared roles and reuse the instance everywhere the role appears; "unique material count grows faster than geometry count, so share roles aggressively". For us the roles would be e.g. `wallPaint`, `ceilingPaint`, `floorWood`, `furnitureLaminate`, `metalHandle`, `fabricBedding`, `plasticWhite`, `windowGlass`, `lampEmissive`.

### 4.2 Canvas texture example in the repo (prototype grade only)

`Game.ts` `createFloorTexture()` draws a 256 px grid on a 2D canvas, wraps it in `THREE.CanvasTexture`, sets `colorSpace = SRGBColorSpace`, `RepeatWrapping`, `repeat.set(...)`. That is the whole of the repo's canvas-texture content. Guidance sentence (`authoring-recipes.md`): "Set filtering, mipmaps, repeat/wrap, color space, and anisotropy deliberately; avoid unique full-size textures for tiny repeated marks."

There is **nothing** on wood grain, plank layout, wallpaper, plaster, fabric weave, normal-map generation from height, roughness maps, or anisotropic filtering values.

### 4.3 Seamless noise / FBM / Voronoi `DataTexture` code (reusable)

From `REPO/skills/threejs-aaa-vfx-builder/assets/vfx-kit/ProceduralVfxTextures.ts`. The key property is that the lattice wraps modulo a period at every octave, so the texture tiles with no seam:

```ts
function hash2(ix: number, iy: number, seed: number): number {
  let n = (ix * 374761393 + iy * 668265263 + seed * 1442695041) | 0;
  n = Math.imul(n ^ (n >>> 13), 1274126177);
  n = n ^ (n >>> 16);
  return (n >>> 0) / 4294967295;
}

function periodicNoise(x: number, y: number, px: number, py: number, seed: number): number {
  const fx = Math.floor(x), fy = Math.floor(y);
  const tx = x - fx, ty = y - fy;
  const ux = tx * tx * (3 - 2 * tx), uy = ty * ty * (3 - 2 * ty);
  const x0 = ((fx % px) + px) % px, x1 = (x0 + 1) % px;
  const y0 = ((fy % py) + py) % py, y1 = (y0 + 1) % py;
  const a = hash2(x0, y0, seed), b = hash2(x1, y0, seed), c = hash2(x0, y1, seed), d = hash2(x1, y1, seed);
  return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
}

function periodicFbm(u: number, v: number, basePx: number, basePy: number, octaves: number, seed: number): number {
  let sum = 0, amp = 0.5, norm = 0, px = basePx, py = basePy;
  for (let o = 0; o < octaves; o += 1) {
    sum += amp * periodicNoise(u * px, v * py, px, py, seed + o * 31);
    norm += amp; amp *= 0.5; px *= 2; py *= 2;   // period doubles with frequency -> still tiles
  }
  return sum / norm;
}

function finalizeDataTexture(data: Uint8Array, size: number, wrap: THREE.Wrapping): THREE.DataTexture {
  const tex = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  tex.wrapS = wrap; tex.wrapT = wrap;
  tex.magFilter = THREE.LinearFilter;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.generateMipmaps = true;
  tex.needsUpdate = true;
  return tex;
}
```

Useful tricks in the same file:

- **Anisotropic periods** give directional streaks: `periodicFbm(u, v, 3, 14, 4, seed)` is stretched 4:1, `(4, 24)` is 8:1. That is exactly the shape of wood grain and brushed metal.
- **Domain warping**: sample two low-frequency FBMs `wx, wy`, then `periodicFbm(u + wx * 0.26, v + wy * 0.26, ...)` for organic variation (plaster mottling, fabric unevenness).
- **Periodic Voronoi edge** `1 - (d2 - d1) * 2.5` with wrapped cell indices — usable for cracked paint or tile-like cells.
- **Channel packing**: four different masks in one RGBA texture ("4 textures total, < 1.5 MB GPU memory"). On iPad, packing roughness/height/AO/variation into one texture halves sampler count and memory.
- Sizes used: 256-320 px baked once at startup.

ADAPTATION (untested): pack `R = fine grain FBM (1:16)`, `G = broad colour variation`, `B = pore/knot mask`, `A = plank-edge distance` into one tiling data texture and drive wood albedo, roughness and a derived normal from it inside `onBeforeCompile`. A normal map can be derived on the CPU from a height array with central differences (the repo's flowmap builder shows the same wrap-around finite-difference loop: `psi[y*size + xp] - psi[y*size + xm]`).

### 4.4 `onBeforeCompile` rules (`shader-cookbook.md`) — keep stock PBR lighting, add procedural detail

- "any material whose `onBeforeCompile` injects code MUST set `customProgramCacheKey` returning a string unique to that injection. Without it three can hand back a cached program compiled from a different (un-injected) material of the same type, silently dropping your code."
- `onBeforeCompile` runs once per compiled program; reuse one material instance across meshes; for per-object variation use separate instances with the same cache key.
- Animate by stashing the shader: `material.userData.shader = shader`, then each frame `if (m.userData.shader) m.userData.shader.uniforms.uTime.value = t;`.
- Injection points used: `#include <begin_vertex>` (object-space `transformed`, add your own varying for UV or local position), `#include <emissivemap_fragment>` (add to `totalEmissiveRadiance`), `#include <dithering_fragment>` (last-moment colour edits). `vNormal`, `vViewPosition` (view space) and `saturate()` are available in the Standard/Physical fragment shader. All of these chunk names and variables still exist in r187 **[verified r187]**.

Pattern (private UV varying so it works without a `map`):

```ts
material.onBeforeCompile = (shader) => {
  shader.uniforms.uTime = { value: 0 };
  material.userData.shader = shader;
  shader.vertexShader = 'varying vec2 vCookUv;\n' + shader.vertexShader.replace(
    '#include <begin_vertex>', '#include <begin_vertex>\n vCookUv = uv;');
  shader.fragmentShader = 'uniform float uTime;\nvarying vec2 vCookUv;\n' +
    shader.fragmentShader.replace('#include <emissivemap_fragment>',
      `#include <emissivemap_fragment>
       /* custom code here */`);
};
material.customProgramCacheKey = () => 'unique-key';
```

ADAPTATION: for wood/wall detail, inject after `#include <color_fragment>` / `#include <roughnessmap_fragment>` (to modulate `diffuseColor.rgb` and `roughnessFactor`) using world- or object-space position, which removes the need for UVs on boxy furniture. The repo does not show these two chunks. Both exist in r187 and are included by the physical shader in the order `map_fragment`, `color_fragment`, ..., `roughnessmap_fragment` **[verified r187]**; the injection itself is untested.

### 4.5 GLSL NaN-safety (matters as soon as the frame buffer is half-float)

From `shader-cookbook.md` and `vfx-shaders-and-textures.md`:

> Under a `HalfFloatType` `EffectComposer` + `UnrealBloomPass`, a single `NaN` pixel propagates across the blur mip chain and blacks out the entire screen. In GLSL ES 3.0, `pow(x, y)` is undefined whenever `x < 0` (or `x == 0 && y <= 0`), even for `pow(x, 2.0)`.

Rules: `x * x` for squares; `pow(max(0.0001, x), p)` for fractional powers; `normalize(v + vec3(1e-5))` when a vector can collapse; `max(denom, 1e-4)` on every division; `e0 < e1` in `smoothstep`; clamp peak emissive multipliers ("<= 4.0-6.0"). Symptom table entry in `debug-playbook.md`: "Black screen ONLY when bloom is on or a specific shader/angle enters view" -> toggle bloom off and audit `pow()`.

This is especially relevant to a hand-written sky/sun shader on Apple GPUs (Metal via ANGLE).

---

## 5. Sky, atmosphere, time-of-day, fog, clouds

### 5.1 What the repo has: one stylised gradient dome

```ts
const skyUniforms = {
  uTop:      { value: new THREE.Color(0x3a6fb0) },
  uHorizon:  { value: new THREE.Color(0xcfe4f5) },
  uSunColor: { value: new THREE.Color(0xfff2cc) },
  uSunDir:   { value: new THREE.Vector3(0.4, 0.28, 0.6).normalize() },
};
const sky = new THREE.Mesh(
  new THREE.SphereGeometry(500, 32, 16),
  new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, uniforms: skyUniforms,
    vertexShader: `varying vec3 vDir;
      void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,
    fragmentShader: `varying vec3 vDir;
      uniform vec3 uTop, uHorizon, uSunColor, uSunDir;
      void main(){
        float h = clamp(vDir.y * 0.5 + 0.5, 0.0, 1.0);
        vec3 col = mix(uHorizon, uTop, pow(max(0.0001, h), 0.6));
        float d = clamp(dot(normalize(vDir + vec3(1e-5)), normalize(uSunDir + vec3(1e-5))), 0.0, 1.0);
        col += uSunColor * (pow(max(0.0001, d), 800.0) + pow(max(0.0001, d), 8.0) * 0.25); // disc + halo
        gl_FragColor = vec4(col, 1.0);
      }`,
  })
);
sky.frustumCulled = false;
```

"One draw call, no cubemap textures, no mips." The structure (direction varying, horizon-to-zenith mix, sun disc as a very high power of `dot`, halo as a low power) is a fine skeleton for a time-of-day sky whose colours are driven by sun elevation.

Fog (`authoring-recipes.md`): "Fog reveals depth and mood; it does not stand in for an empty world." Scaffold uses `scene.fog = new THREE.Fog('#151713', 20, 44)`. Nothing else.

### 5.2 Not covered

Sun azimuth/elevation from date, time and latitude/longitude; physically based sky (Preetham/Hosek); dusk/dawn colour ramps; stars/moon at night; clouds (the repo's "smoke puff" and noise atlas are for explosion VFX); exterior backdrop seen through a window; volumetric light shafts.

### 5.3 Caveat on the repo's colour note (see 10.2 item 3)

The cookbook says a raw `ShaderMaterial` "bypasses tone mapping and sRGB conversion — author colors in display space". That is only true when rendering straight to the canvas, and it conflicts with how `THREE.Color` uniforms work. For our HDR pipeline write the sky in **linear HDR** and let the output stage tone-map it, or append `#include <tonemapping_fragment>` and `#include <colorspace_fragment>` at the end of the fragment shader when rendering directly to screen (both chunks exist in r187 **[verified r187]**).

---

## 6. Post-processing and its cost

### 6.1 The repo's chain (`shader-cookbook.md`)

```ts
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

const hdrTarget = new THREE.WebGLRenderTarget(innerWidth, innerHeight, {
  type: THREE.HalfFloatType,
  samples: renderer.capabilities.isWebGL2 ? 4 : 0,     // MSAA on the HDR target
});
const composer = new EffectComposer(renderer, hdrTarget);
composer.setPixelRatio(Math.min(devicePixelRatio, 2));
composer.addPass(new RenderPass(scene, camera));

// UnrealBloomPass(resolution, strength, radius, threshold)
const bloom = new UnrealBloomPass(new THREE.Vector2(innerWidth, innerHeight),
  0.38,   // strength 0.25-0.5
  0.28,   // radius 0.2-0.35
  1.05);  // threshold > 1.0: ONLY true HDR emissives bloom, never white walls/skies
composer.addPass(bloom);
composer.addPass(new OutputPass());                    // tone mapping + sRGB, once
composer.addPass(new ShaderPass(VignetteShader));      // display-space finishing AFTER OutputPass
// loop:   composer.render()
// resize: composer.setPixelRatio(dpr); composer.setSize(w, h); bloom.resolution.set(w, h);
```

Vignette shader (display space):

```glsl
vec4 c = texture2D(tDiffuse, vUv);
float d = distance(vUv, vec2(0.5));
c.rgb *= mix(1.0, smoothstep(uSize, uSize - 0.45, d), uStrength);   // uStrength 0.35, uSize 0.78
gl_FragColor = c;
```

Rules worth keeping:

- **Selective bloom by threshold**: with a half-float buffer and `threshold >= 1.05`, only pixels brighter than display white bloom. Author glow sources with `emissiveIntensity` 1.5-3.5. For us: the sun disc/sky near the sun, the window opening at noon, and lamp bulbs at night bloom; white-painted walls do not. This is the single most transferable idea in the repo for "sun bloom" realism.
- "Post is a finishing pass: bloom on authored emissive elements only, subtle vignette, low-opacity grain ... Compare screenshots with post on and off, and profile the cost."
- Order: tone mapping + colour-space conversion happen once (`OutputPass`), display-space effects (vignette, grain) after it.
- One combined `ShaderPass` with an early-out is cheaper than several passes (`ImpactPostPass.ts`: `if (activeSum <= 0.001) { gl_FragColor = texture2D(tDiffuse, vUv); return; }`). ADAPTATION: fold vignette + grain + colour grade into a single final pass.
- Budget: mobile gets 0-1 passes beyond render + output; MSAA `samples: 0` on mobile HDR targets; low tier bypasses the composer.

### 6.2 Depth pre-pass pattern (only if a custom depth-reading effect is needed)

`vfx-architecture.md` renders the opaque scene a second time into a target with a `DepthTexture`, hiding every mesh that samples that depth while doing so ("If a shader samples `tDepth` while rendering into `depthTarget`, WebGL triggers `GL_INVALID_OPERATION: Feedback loop` and renders black"). Linearisation helper:

```glsl
float linearizeSceneDepth(float z) {
  float ndc = z * 2.0 - 1.0;
  return (2.0 * uCameraNear * uCameraFar) /
         max(0.0001, uCameraFar + uCameraNear - ndc * (uCameraFar - uCameraNear));
}
```

It doubles scene draw cost; the repo itself turns it off on mobile. Not recommended for us unless we hand-write a depth-based effect (e.g. window light shafts).

### 6.3 Not covered

AO passes (SSAO/GTAO/SAO), anti-aliasing passes (FXAA/SMAA/TAA), colour grading/LUTs, depth of field, film grain implementation, and any measured cost numbers. All of these passes exist in r187 addons (`THREE187/examples/jsm/postprocessing/`: `GTAOPass`, `SSAOPass`, `SAOPass`, `FXAAPass`, `SMAAPass`, `TAARenderPass`, `SSAARenderPass`, `LUTPass`, `BokehPass`, `FilmPass`) **[verified r187: files present]**.

---

## 7. First-person controls, collision, touch input, mobile Safari / iPad

### 7.1 What the repo has

The scaffold is a third-person top-down arena; there is **no first-person camera, no look control, no pointer lock, no wall collision**. What transfers:

**Virtual joystick with pointer capture** (`InputController.ts`), condensed:

```ts
stick.addEventListener('pointerdown', (e) => {
  e.preventDefault();
  const rect = stick.getBoundingClientRect();
  state.active = true; state.id = e.pointerId;
  state.centerX = rect.left + rect.width / 2; state.centerY = rect.top + rect.height / 2;
  state.radius = rect.width * 0.42;
  try { stick.setPointerCapture(e.pointerId); } catch { /* synthetic events may not be capturable */ }
  updatePointer(e.clientX, e.clientY);
});
stick.addEventListener('pointermove', (e) => {
  if (!state.active || e.pointerId !== state.id) return;    // track ONE pointer id per control
  e.preventDefault(); updatePointer(e.clientX, e.clientY);
});
const up = (e) => { if (e.pointerId !== state.id) return; state.active = false; state.id = null; pointer.set(0, 0); };
stick.addEventListener('pointerup', up);
stick.addEventListener('pointercancel', up);                // a missed cancel leaves the stick stuck
```

Keyboard and stick write into the same movement vector (`readMovement(target)`), normalised when longer than 1 — one intent path for all input devices.

**CSS** (`styles.css`, `index.html`):

```html
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
```
```css
html, body, #app { width: 100%; height: 100%; margin: 0; overflow: hidden; }
#game-canvas   { display: block; width: 100vw; height: 100vh; touch-action: none; outline: none; }
#hud           { top: max(16px, env(safe-area-inset-top)); left: max(16px, env(safe-area-inset-left)); pointer-events: none; }
#touch-controls{ pointer-events: none; bottom: max(18px, env(safe-area-inset-bottom)); display: none; }
#touch-stick   { width: clamp(96px, 24vw, 132px); pointer-events: auto; touch-action: none; }
@media (pointer: coarse), (max-width: 760px) { #touch-controls { display: flex; } }
```

**Checklists** (`ui-patterns.md`, `release-checks.md`, `debug-playbook.md`):

- Handle `pointerup`, `pointercancel`, `lostpointercapture`, window blur and `visibilitychange`; "a missed cancel leaves a control stuck down".
- Full-screen overlay wrappers get `pointer-events: none`; only real buttons opt in with `pointer-events: auto` ("Controls/orbit drag dead over part of canvas" = HUD container swallowing events).
- Touch targets about 44 CSS px, separated; safe-area insets; `touch-action` scoped so page scroll cannot steal input.
- "Orientation change and resize preserve canvas and HUD"; "DPR making controls tiny or the GPU hot".
- "Desktop input still works after touch controls were added."
- Audio: `AudioContext` must be created/resumed from a user gesture; the scaffold falls back to `webkitAudioContext`; "mobile Safari needing its own unlock path".
- "Mobile UI passes a screenshot but the controls do not work" is listed as a classic shipped bug: test the control path with real (or synthesised) pointer input, not only screenshots.

**Collision** (`physics-engine-selection.md`): a ladder — custom collision first ("anywhere authored feel matters more than simulation"), Rapier only when real simulation is needed. "Never collide against detailed visual meshes"; character controllers are "capsule colliders, locked rotations, kinematic movement". Update order: input intents -> fixed-step physics -> game state -> camera/UI -> render. Fixed-step accumulator with a clamp:

```ts
accumulator += Math.min(deltaSeconds, 0.1);
while (accumulator >= fixedDt) { step(fixedDt); accumulator -= fixedDt; }
```

The scaffold's own "collision" is just clamping the player position to arena bounds plus circle-overlap tests.

**Frame-rate-independent smoothing** used throughout the scaffold: `factor = 1 - Math.exp(-rate * delta)` (player acceleration, camera lag). Use it for look and move smoothing.

### 7.2 Not covered

Look controls (drag-to-look, second touch zone, gyroscope); `PointerLockControls` (exists in r187 addons **[verified r187]**; pointer lock is a mouse feature and does not serve touch input, and its availability in iPad Safari is **[unverified]**); eye height; wall sliding with AABB/capsule vs boxes; doorway traversal; iOS Safari specifics such as `100vh` vs `100dvh` with the dynamic toolbar, double-tap zoom, rubber-band scroll, context loss after backgrounding, memory limits, WebGL2 MSAA-with-half-float support on Apple GPUs. The Playwright "mobile" project is Chromium with an iPhone 13 viewport; the config comment itself says "Confirm Safari-specific behavior on a real device."

ADAPTATION (untested): our room is two axis-aligned rectangles plus box furniture, so the repo's "custom collision first" advice applies — a 2D circle (radius about 0.25 m) against a short list of AABBs with axis-separated resolution gives wall sliding with no physics engine.

---

## 8. WebGL vs WebGPU / TSL

The repo's entire guidance is one line in `AGENTS.md`: "WebGPU is conditional: `WebGPURenderer` only when the project benefits, with a WebGL/WebGL2 fallback." Every snippet, the scaffold and the VFX kit are `WebGLRenderer` + GLSL (`ShaderMaterial`, `onBeforeCompile`, `EffectComposer`). There is no TSL, no node material, no `three/webgpu` import anywhere.

Consequences for us:

- Nothing in this repo helps decide WebGL vs WebGPU on iPad Safari. That decision needs another source.
- Everything reusable from the repo (GLSL chunks, `onBeforeCompile`, `EffectComposer` passes) is **WebGL-only**. `onBeforeCompile` and `ShaderMaterial` GLSL do not carry over to `WebGPURenderer`.
- Our verification environment is headless Chromium with software rendering; a WebGL2 path is the one that will certainly render there.

---

## 9. Verification, screenshots, critique loops (the most reusable part)

### 9.1 Deterministic test-hook contract (`visual-test-harness.md`, `evidence-manifest.md`, `vite-env.d.ts`)

```ts
interface ThreeGameTestHooks {
  seed(value: number): void | Promise<void>;                              // all randomness flows through one seeded RNG
  setState(name: string): { state: string } | Promise<{ state: string }>; // set up the scene, await assets, ACK; throw on unknown names
  setPausedForScreenshot(paused: boolean): void | Promise<void>;          // stop simulation immediately; keep rendering
  setReducedMotion(enabled: boolean): void | Promise<void>;               // freeze ambient animation without needing a tick
  hideDebugUi(hidden: boolean): void | Promise<void>;
}
window.__THREE_GAME_TEST_HOOKS__ = hooks;
```

Capture order used by both the inspector and the baseline template: unpause -> seed -> `await setState(name)` and check the returned `{state}` equals the request -> pause immediately -> reduced motion -> hide debug UI -> `await document.fonts.ready` -> wait two `requestAnimationFrame`s -> screenshot. The whole preparation has a 10 s deadline enforced both in-page and host-side (covers a hung `evaluate`).

Why the acknowledgement matters (`release-checks.md` trap list): "A capture was labeled with a requested state that its hook never applied, or old inspector reports were reused as current-run evidence." Silent no-op hooks "capture a live animating scene and then every rerun diffs".

Seeded RNG (mulberry32, `utils/random.ts`):

```ts
export function createSeededRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
```

"`Math.random` in any gameplay or effect path ... breaks the deterministic test hooks and screenshot baselines." Drive time-based effects from accumulated game time, not `performance.now()`/`Date.now()`. For us this means procedural textures, cloud layout and any dust/flicker must be seeded, and the clock must be injectable (the URL time override already gives us that).

### 9.2 Capture manifest with run IDs (`evidence-manifest.md`)

```json
{
  "version": 1,
  "runId": "pass-1",
  "captures": [
    { "mode": "desktop", "state": "active-play", "report": "artifacts/pass-1/desktop-active-play.json" },
    { "mode": "mobile",  "state": "active-play", "report": "artifacts/pass-1/mobile-active-play.json" }
  ]
}
```

Rules: declare the capture set **before** capturing; "Do not drop a required entry because its capture failed"; "Use a fresh run ID and output directory when code or assets change; never relabel old reports as new evidence"; the checker only establishes "artifact coverage, not aesthetic quality". One browser, one fresh context per capture, one summary line per capture, full JSON report on disk.

ADAPTATION: our matrix is `spot x time` — e.g. states named `desk-morning`, `desk-noon`, `desk-dusk`, `desk-night`, `bed-morning`, ... — each implemented as a real `setState` that moves the camera and sets the clock, at an iPad viewport (1024x1366 or 1180x820 CSS px) plus one desktop viewport.

### 9.3 Objective pixel metrics (`inspect-threejs-canvas.mjs`, `visual-scorecard.md`)

Computed on a coarse 160x90 luminance grid of the screenshot (crop to the canvas rect):

| Metric | How | Repo's warning threshold | Reading |
| --- | --- | --- | --- |
| `colorEntropyBits` | Shannon entropy over 12-bit colour buckets (`r>>4,g>>4,b>>4`) | below about 3.0 | sparse/flat scene |
| `dominantColorShare` | share of the most common bucket | above about 0.6 | one flat colour dominates |
| `edgeDensity` | share of grid cells whose luminance differs from the right/down neighbour by more than 12 | below about 0.04 | empty or primitive framing |
| `luminance.contrast` | p95 - p5 of Rec.709 luminance (0-255) | below about 60 | fog/darkness compression |
| blank check | `max - min > 8` or more than 3 colour buckets, and enough non-transparent pixels | fail | blank canvas |

"These are advisory signals; a low value needs an explanation, not a higher score. Do not add noise, clutter, or particles just to raise pixel metrics." ADAPTATION: night captures of a real room will legitimately have low contrast; use the metrics for regression detection (a noon shot that suddenly measures contrast 20 is broken) rather than as a quality score, and add our own checks (e.g. sunlit-patch pixels present on the floor at noon; no pure-white clipping over more than N% of the frame).

Also recorded per capture: console errors and page errors (deduplicated, counted, capped at 20; **any error fails the capture**), `gl.getParameter(UNMASKED_RENDERER_WEBGL)` with `softwareRendered = /swiftshader|llvmpipe|software|basic render/i`, canvas rect vs drawing-buffer size, and `renderer.info` counts compared against the budget table.

Implementation details worth copying:

- `page.goto(url, { waitUntil: 'load' })` then `waitForSelector('canvas')` — not `networkidle`.
- `page.screenshot({ fullPage: true, scale: 'css' })` — CSS-pixel screenshots keep images small ("a device-pixel mobile capture costs several times the image tokens and screenshot time for no extra evidence").
- Playwright `workers: 1` for WebGL suites ("Parallel contexts contend for the GPU, so game time drifts from wall time and ... baselines flake").
- `toHaveScreenshot(..., { maxDiffPixelRatio: 0.015 })` for baselines; low for stable UI, slightly higher for WebGL AA/post variance.

### 9.4 Headless caveats (`playtest-bot.md`)

- Playwright's default `chromium_headless_shell` "has no GPU backend and silently renders on SwiftShader (CPU), about 4x slower, so its FPS numbers mean nothing". The repo's fix is `channel: 'chromium'` on a machine with a GPU. **Our container has no GPU at all**, so every capture will be software-rendered whichever channel is used. Consequences: pixels and `renderer.info` budgets are valid evidence; frame time is not; and software rendering of 2048 shadow maps + half-float MSAA + bloom at DPR 2 may be slow enough to need generous timeouts and a "render N frames then freeze" hook.
- "Headless FPS on a real GPU is a desktop signal, not a phone. Validate mobile performance on real hardware."

### 9.5 Critique loop and rubric (`visual-scorecard.md`, director `SKILL.md`)

- Score real viewing positions, "not title screens, not isolated showroom models".
- Scale 0-3 per category; "Premium: every category >= 2, average >= 2.3". The ten categories are game-specific (hero, enemies, rewards, HUD ...) and should be replaced with interior ones (geometry/proportion, materials, direct light and shadow, indirect light/AO, sky and exterior, exposure/tone, small-object detail, night lighting, performance evidence, input/comfort).
- Automatic-failure idea is worth keeping: any one condition fails the pass regardless of scores, e.g. "Fog, darkness, bloom, or particles are standing in for missing authored geometry"; "No renderer diagnostics after major graphics work".
- Independent review: "Supply raw captures/code and the relevant rubric; ask for concrete defects rather than endorsement of the lead's score. Resolve findings without recursive review cycles."
- Reporting: "Give each category a before/after number with one line of evidence"; "never invent a score"; "If a category is below threshold, name the next pass that fixes it."
- "Compare screenshots with post on and off."
- Core ordering rule (`threejs-aaa-graphics-builder/SKILL.md`): "Glow does not make primitives look AAA. Build authored forms first, then materials, then lighting, then effects — in that order."
- Progress note: keep one file (`artifacts/game-progress.md`) with intent, constraints, decisions, completed work, defects, next actions; re-read it after an interruption.

### 9.6 Debug triage table (`debug-playbook.md`), entries relevant to us

| Symptom | Likely cause | First check |
| --- | --- | --- |
| Black screen only when bloom is on / at certain angles | NaN in a custom shader poisoning the half-float bloom chain | disable the bloom pass; audit `pow()`, `normalize()`, divisions |
| Black canvas + `GL_INVALID_OPERATION: Feedback loop` | sampling a texture while rendering into it | hide readers during the pre-pass |
| Blank canvas | check in order: canvas has non-zero CSS size and buffer; context created, no `webglcontextlost`, exactly one rAF loop; composer actually outputs to screen (`OutputPass`); camera aspect/near/far; lights + env map present for PBR; resize updates renderer, camera, composer, bloom resolution together | |
| Drag dead over part of the canvas | overlay swallowing pointer events | `pointer-events: none` on wrappers |
| Fine locally, terrible in Playwright | software rasteriser | read the GPU string |

---

## 10. API accuracy against three r187

The repo states it targets "three.js `^0.184`"; the scaffold pins `"three": "^0.184.0"`, `"@types/three": "^0.184.1"`, Vite 8, TypeScript 6, Playwright 1.60. npm confirms `three@0.187.0` is `latest`, published 2026-10-30 (0.184.0 was 2026-04-16).

### 10.1 Confirmed correct for r187 [verified r187]

- `renderer.shadowMap.type = THREE.PCFShadowMap` and avoiding `PCFSoftShadowMap`. In r187 `PCFSoftShadowMap` is marked "@deprecated since r186" and the renderer logs "PCFSoftShadowMap has been removed. Using PCFShadowMap instead." (The repo attributes this to r184; the recommendation is right, the version attribution may be off by a release or two.)
- `new RoomEnvironment()` takes no arguments; `scene.environmentIntensity` exists.
- `renderer.outputColorSpace`, `ACESFilmicToneMapping`, `toneMappingExposure`, `PMREMGenerator.fromScene(scene, sigma)`.
- `UnrealBloomPass(resolution, strength, radius, threshold)`; its internal targets are half-float.
- `OutputPass`, `ShaderPass`, `RenderPass`, `EffectComposer.setPixelRatio/setSize` under `three/addons/postprocessing/`.
- Shader chunk names `begin_vertex`, `emissivemap_fragment`, `dithering_fragment`, `project_vertex`; `vViewPosition`, `totalEmissiveRadiance`, `saturate()` in the physical shader.
- GLSL1-style `texture2D(...)`, `varying`, `gl_FragColor` in `ShaderMaterial` still compile: the program prefix defines `texture2D -> texture` and `gl_FragColor -> pc_fragColor`.
- `MeshPhysicalMaterial` parameters used (`clearcoat`, `sheen*`, `transmission`, `thickness`, `ior`), `envMapIntensity`, `customProgramCacheKey`, `DynamicDrawUsage`, `DataTexture`, `CanvasTexture`, `renderer.info.render/memory`.

### 10.2 Wrong, outdated or doubtful

1. **"default `new EffectComposer(renderer)` allocates an 8-bit `UnsignedByteType` buffer that clamps HDR"** — repeated in `shader-cookbook.md`, `vfx-architecture.md`, `debug-playbook.md` and the VFX `SKILL.md`. **False for r187**: `EffectComposer` creates `new WebGLRenderTarget(w * pr, h * pr, { type: HalfFloatType })` by default (`THREE187/examples/jsm/postprocessing/EffectComposer.js` line 69). Passing your own target is still the way to get MSAA (`samples: 4`) on the scene buffer, so the recipe works; the stated reason and the matching "symptom -> cause" row in the debug table are wrong.
2. **`renderer.capabilities.isWebGL2 ? 4 : 0`** — `isWebGL2` is hard-coded `true` "for backwards compatibility" in r187. Harmless, but the `uHasDepth` / "WebGL1 fallback" logic built on it is dead code. Choose MSAA samples by device tier instead.
3. **Sky colour-space note** ("A raw `ShaderMaterial` bypasses tone mapping and sRGB conversion — author colors in display space; if the scene runs ACES, nudge them brighter"). Misleading: (a) `new THREE.Color(0x3a6fb0)` uniforms are converted to linear working space by colour management, so writing them straight to an sRGB canvas shows them too dark, not "as authored"; (b) inside a half-float composer the sky is written into the linear HDR buffer and **is** tone-mapped and encoded later by `OutputPass`. In r187 the built-in material path applies tone mapping only when the target is the screen (`_currentRenderTarget === null`). Treat sky output as linear HDR.
4. **"`gl_FragColor.rgb += ...; // post-tonemap add feeds bloom`"** in the dissolve snippet — when rendering into a composer target no in-material tone mapping has happened, so "post-tonemap" is inaccurate. Irrelevant to us but shows the comments are not fully reliable.
5. **The repo does not know r187's built-in HDR output path.** `WebGLRenderer` now accepts `outputBufferType` (default `UnsignedByteType`; "Use `HalfFloatType` for HDR rendering with tone mapping and post-processing support") and has `renderer.setEffects([...passes])`. With it the scene renders into an internal target (4x MSAA when `antialias: true`), the passes ping-pong between two half-float targets, and tone mapping + sRGB are applied automatically at the end; adding `OutputPass` triggers the warning "OutputPass is not needed in setEffects()" (`THREE187/src/renderers/WebGLRenderer.js` ~line 749, `THREE187/src/renderers/webgl/WebGLOutput.js`). Effects can request scene depth via `needsDepthTexture` / `setDepthTexture`. This may replace the `EffectComposer` recipe entirely. **[unverified]**: I did not test which addon passes (e.g. `UnrealBloomPass`, `GTAOPass`) behave correctly under `setEffects`; no addon in the tarball declares `needsDepthTexture`. Prototype before committing.
6. **Depth pre-pass with `new THREE.DepthTexture(w, h, THREE.FloatType)`** — works, but it is a second full scene render per frame and float depth; the repo disables it on mobile. Do not copy for iPad.
7. **`composer.setPixelRatio(Math.min(devicePixelRatio, 2))` with a 4x MSAA half-float target** is presented as the default. On an iPad at DPR 2 that is a very large multisampled float buffer. Follow the repo's own mobile row (`samples: 0`, DPR 1.25-1.5) on iPad. **[unverified]** whether multisampled half-float colour targets are reliable on iPad Safari; test on the device.
8. **Tone mapping advice stops at ACES.** AgX and Neutral are available and are not mentioned.
9. **`THREE.Clock`** is deprecated since r183 in favour of `THREE.Timer` **[verified r187]**. The repo does not use `Clock` (it uses `requestAnimationFrame` timestamps), so nothing breaks, but do not add `Clock` when adapting.
10. **Playwright "mobile" = Chromium with `devices['iPhone 13']`**, not WebKit, and not an iPad profile. It checks layout and touch plumbing only.
11. **`npx playwright install --no-shell chromium` / `channel: 'chromium'` as the GPU fix** — does nothing useful in a container with no GPU. **[unverified]** whether that flag set matches the Playwright version we will install.
12. **Scorecard anchors and thresholds** are calibrated on dark neon games (I viewed the three JPGs: a primitive arena, a tower-defence board, a neon runner). They say nothing about photoreal quality.
13. **Third-party API details** (Tripo v3 endpoints and model IDs, Gemini image model names and shutdown dates, ElevenLabs model IDs, an OpenAI "gpt-6-astra" guide link) cannot be checked from here and are irrelevant to us. Treat as unverified.

### 10.3 r187 features the repo does not mention but our project should look at [verified r187: files present, headers read; not tested]

- `three/addons/objects/Sky.js` — Preetham analytic sky for `WebGLRenderer`, with uniforms `turbidity`, `rayleigh`, `mieCoefficient`, `mieDirectionalG`, `sunPosition`, `showSunDisc`, and built-in cloud uniforms `cloudScale`, `cloudSpeed`, `cloudCoverage`, `cloudDensity`, `cloudElevation`, `time`. (`SkyMesh.js` is the WebGPU/TSL version.)
- `three/addons/lighting/LightProbeGridWebGL.js` — "A 3D grid of L2 Spherical Harmonic irradiance probes that provides position-dependent diffuse global illumination", `WebGLRenderer` only, baked on the GPU; constructor `(width, height, depth, widthProbes, heightProbes, depthProbes)`. The core renderer has matching uniforms (`NUM_LIGHT_PROBE_GRIDS`).
- `three/addons/misc/ProgressiveLightMap.js` — accumulating lightmap baker for `WebGLRenderer`.
- `three/addons/lighting/LightMapper.js` — irradiance lightmap baker, **WebGPU/TSL only**.
- `three/addons/lights/SunLight.js` — CSM sun; its own docs say it "is not a good fit for small, bounded scenes like dioramas, single rooms". Use a plain `DirectionalLight` with a fitted frustum.
- `three/addons/lights/RectAreaLightUniformsLib.js`, `LightProbeGenerator.js`, `three/addons/postprocessing/GTAOPass.js` ("better quality than SSAOPass but ... more expensive"), `SMAAPass` (must run before `OutputPass`), `FXAAPass`.
- `three/addons/controls/PointerLockControls.js` for desktop mouse look.
- `WebGLRenderer({ reversedDepthBuffer })`, `renderer.transmissionResolutionScale`.

---

## 11. Suspicious content

**No prompt injection, hidden instructions, exfiltration or obfuscated code found.**

Checks done: read all instruction/reference files; searched every text file for invisible/format Unicode (none — only em dashes, arrows, middle dots, degree signs, etc.), HTML comments in Markdown (none), very long lines (none), unusual dotfiles or git hooks (none); listed every URL (GitHub/X/Netlify demo links, the three provider API hosts, OpenAI docs links, `cdn.jsdelivr.net` for `fflate`, `127.0.0.1`, test placeholders); searched scripts for shell/network/file operations (network calls go only to `openapi.tripo3d.ai`, `api.elevenlabs.io` and the Google GenAI SDK, using keys read from `TRIPO_API_KEY`, `GEMINI_API_KEY`, `ELEVENLABS_API_KEY`); both lockfiles resolve only to `registry.npmjs.org`.

The following are on-topic for a game-building skill pack and are **not** attacks, but they are instructions to an agent that do not fit our project and must not be followed here. Quoted verbatim:

1. Default to paid external generation (director `SKILL.md`): "With keys set, premium hero surfaces get generated assets: player, boss, creature, vehicle, ship, weapon, signature building. Respect an explicit procedural-only style or external-generation restriction." — conflicts with "everything generated in code" and "do not reach other hosts". (The repo itself says a procedural-only brief overrides this.)
2. Credential probing (director `SKILL.md`): "`bash <director-skill-dir>/scripts/probe_asset_credentials.sh` ... It sources the user's shell profile, which the agent process usually does not inherit, and prints `KEY=SET|MISSING` for all three providers." The script sources `~/.zprofile`, `~/.zshrc` or `~/.bash_profile`, `~/.bashrc`. It prints no key values, but it executes the user's shell profiles; do not run it. `asset-recovery.md` additionally suggests launching helpers inside a profile-loaded shell so they inherit keys.
3. Turn-persistence directive (director `SKILL.md`): "Until the requested bar is met, don't end a turn with a summary that announces the next step, an offer to continue, or a list of decisions that don't block the work; take the next step instead."
4. Global installation (`README.md`): "`npx skills add majidmanzarpour/threejs-game-skills --skill '*' -a claude-code -g -y`" and `install.sh`, which writes into `~/.claude/skills` (and with `--force` runs `rm -rf` on same-named skill folders there). Do not install; read the files in place.

---

## 12. Files to re-read (absolute paths)

Most useful first.

1. `/tmp/claude-0/-home-user/70658606-92cd-59d0-9210-fff23b72258a/scratchpad/refs/threejs-game-skills/skills/threejs-aaa-graphics-builder/references/shader-cookbook.md` — env map, PBR parameter recipes, real vs fake glass, `onBeforeCompile` rules, sky dome skeleton, bloom chain, cheap AO/contact-shadow/decal tricks. Read with the corrections in 10.2.
2. `/tmp/claude-0/-home-user/70658606-92cd-59d0-9210-fff23b72258a/scratchpad/refs/threejs-game-skills/skills/threejs-qa-release/scripts/inspect-threejs-canvas.mjs` — reference implementation of the capture + pixel-metric + error-capture harness; re-implement for our spot x time matrix.
3. `/tmp/claude-0/-home-user/70658606-92cd-59d0-9210-fff23b72258a/scratchpad/refs/threejs-game-skills/skills/threejs-game-director/references/evidence-manifest.md` — manifest format, run IDs, state acknowledgement and pause rules.
4. `/tmp/claude-0/-home-user/70658606-92cd-59d0-9210-fff23b72258a/scratchpad/refs/threejs-game-skills/skills/threejs-qa-release/references/visual-test-harness.md` — determinism contract and capture ordering for stable screenshots.
5. `/tmp/claude-0/-home-user/70658606-92cd-59d0-9210-fff23b72258a/scratchpad/refs/threejs-game-skills/skills/threejs-aaa-vfx-builder/assets/vfx-kit/ProceduralVfxTextures.ts` — seamless periodic value noise, FBM, Voronoi and finite-difference code to adapt for wood, plaster and fabric maps.
6. `/tmp/claude-0/-home-user/70658606-92cd-59d0-9210-fff23b72258a/scratchpad/refs/threejs-game-skills/skills/threejs-aaa-graphics-builder/references/technical-art.md` — mobile render budget table and material-kit discipline.
7. `/tmp/claude-0/-home-user/70658606-92cd-59d0-9210-fff23b72258a/scratchpad/refs/threejs-game-skills/skills/threejs-debug-profiler/references/debug-playbook.md` — symptom table (bloom NaN blackout, feedback loop, blank canvas order) and profiling order.
8. `/tmp/claude-0/-home-user/70658606-92cd-59d0-9210-fff23b72258a/scratchpad/refs/threejs-game-skills/skills/threejs-aaa-graphics-builder/references/visual-scorecard.md` — rubric structure, automatic failures and metric thresholds to adapt into an interior rubric.
9. `/tmp/claude-0/-home-user/70658606-92cd-59d0-9210-fff23b72258a/scratchpad/refs/threejs-game-skills/skills/threejs-gameplay-systems/assets/threejs-vite-game/src/core/InputController.ts` — pointer-captured virtual stick sharing one intent vector with the keyboard.
10. `/tmp/claude-0/-home-user/70658606-92cd-59d0-9210-fff23b72258a/scratchpad/refs/threejs-game-skills/skills/threejs-gameplay-systems/assets/threejs-vite-game/src/styles.css` — `touch-action`, safe-area and `pointer-events` CSS for touch overlays (with `index.html` beside it for the viewport meta).
11. `/tmp/claude-0/-home-user/70658606-92cd-59d0-9210-fff23b72258a/scratchpad/refs/threejs-game-skills/skills/threejs-gameplay-systems/assets/threejs-vite-game/src/game/Game.ts` — working `installTestHooks()` and `publishDiagnostics()` to copy the shape of.
12. `/tmp/claude-0/-home-user/70658606-92cd-59d0-9210-fff23b72258a/scratchpad/refs/threejs-game-skills/skills/threejs-qa-release/references/playtest-bot.md` — headless WebGL caveats (software rendering, one worker).
13. `/tmp/claude-0/-home-user/70658606-92cd-59d0-9210-fff23b72258a/scratchpad/refs/threejs-game-skills/skills/threejs-aaa-vfx-builder/references/vfx-shaders-and-textures.md` — NaN-safety rules and depth-linearisation GLSL.
14. `/tmp/claude-0/-home-user/70658606-92cd-59d0-9210-fff23b72258a/scratchpad/refs/threejs-game-skills/skills/threejs-game-ui-designer/references/ui-patterns.md` — touch-control and overlay pointer-event traps.

Skip entirely: `threejs-3d-generator/`, `threejs-image-generator/`, `threejs-audio-generator/`, `threejs-game-director/references/asset-recovery.md`, `threejs-gameplay-systems/references/genre-design.md` and `game-feel.md`, the VFX geometry/timeline kit, `install.sh`.
