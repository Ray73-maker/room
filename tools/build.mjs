#!/usr/bin/env node
// 묶음 만들기: src/main.js → dist/app.js, index.html → dist/index.html
//   node tools/build.mjs            개발용(소스맵 포함)
//   node tools/build.mjs --single   dist/room.html(스크립트를 안에 넣은 파일 하나)도 함께 만들어요
//   node tools/build.mjs --minify   코드를 줄여서 만들어요(--single이면 자동으로 켜져요)
import { build as esbuild } from 'esbuild';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

export const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
export const DIST = join(ROOT, 'dist');

const SCRIPT_TAG = '<script type="module" src="./app.js"></script>';

/**
 * three의 LightProbeGridWebGL을 묶을 때 두 군데를 고쳐요(원본 파일은 건드리지 않아요).
 *  1. float 질감을 부드럽게 읽지 못하는 기기(아이패드 등)에서는 half float로 계산하게 해요.
 *  2. 여러 프레임에 나눠 계산할 때 매번 그림자를 다시 그리지 않게 해요(updateShadows: false).
 */
const patchLightProbeGrid = {
  name: 'patch-light-probe-grid',
  setup(b) {
    b.onLoad({ filter: /LightProbeGridWebGL\.js$/ }, (args) => {
      let code = readFileSync(args.path, 'utf8');
      const before = code;
      code = code.replaceAll('type: FloatType,', 'type: ( globalThis.__ROOM_GI_HALF ? HalfFloatType : FloatType ),');
      code = code.replace('renderer.shadowMap.needsUpdate = true;', 'if ( options.updateShadows !== false ) renderer.shadowMap.needsUpdate = true;');
      // 측정점이 둘러본 그림에 숫자가 아닌 값(NaN, 무한대)이 한 화소라도 있으면 그 측정점 전체가 망가져요. 그런 화소는 빼요.
      const sample = 'vec3 cw = textureCube( envMap, coord ).rgb * weight;';
      const safe = 'vec3 cs = textureCube( envMap, coord ).rgb; if ( ! ( dot( cs, cs ) < 1e12 ) ) cs = vec3( 0.0 ); vec3 cw = cs * weight;';
      if (!code.includes(sample)) throw new Error('LightProbeGridWebGL.js의 모양이 바뀌어서 고칠 자리를 찾지 못했어요(측정점 그림 읽기).');
      code = code.replace(sample, safe);
      if (code === before || !code.includes('options.updateShadows')) throw new Error('LightProbeGridWebGL.js의 모양이 바뀌어서 고칠 자리를 찾지 못했어요.');
      return { contents: code, loader: 'js' };
    });
  },
};

/** esbuild에 넘기는 공통 설정이에요. serve.mjs도 같은 설정을 써요. */
export function buildOptions({ minify = false, sourcemap = true } = {}) {
  return {
    absWorkingDir: ROOT,
    entryPoints: ['src/main.js'],
    outfile: 'dist/app.js',
    bundle: true,
    format: 'esm',
    target: ['es2020', 'safari15'],
    minify,
    sourcemap: sourcemap ? 'linked' : false,
    legalComments: 'none',
    plugins: [patchLightProbeGrid],
    logLevel: 'silent',
    define: { __BUILD_TIME__: JSON.stringify(new Date().toISOString()) },
  };
}

/** index.html을 dist로 옮겨요. single이면 스크립트를 안에 넣은 room.html도 써요. */
export async function writeHtml({ single = false } = {}) {
  const html = await readFile(join(ROOT, 'index.html'), 'utf8');
  if (!html.includes(SCRIPT_TAG)) {
    throw new Error(`index.html에 ${SCRIPT_TAG} 줄이 있어야 해요.`);
  }
  await mkdir(DIST, { recursive: true });
  // 올린 뒤에 아이패드가 예전 app.js를 캐시에서 쓰지 않게, 내용이 바뀌면 주소 끝의 값도 바뀌게 해요.
  const appJs = await readFile(join(DIST, 'app.js'));
  const version = createHash('sha256').update(appJs).digest('hex').slice(0, 8);
  await writeFile(join(DIST, 'index.html'), html.replace(SCRIPT_TAG, () => SCRIPT_TAG.replace('./app.js', `./app.js?v=${version}`)));
  if (single) {
    const js = await readFile(join(DIST, 'app.js'), 'utf8');
    // 스크립트 안의 </script 와 <!-- 가 HTML을 끊지 않게 바꿔 둬요.
    const safe = js
      .replace(/\/\/# sourceMappingURL=.*$/m, '')
      .replace(/<\/script/gi, '<\\/script')
      .replace(/<!--/g, '<\\!--');
    const inlined = html.replace(SCRIPT_TAG, () => `<script type="module">\n${safe}\n</script>`);
    await writeFile(join(DIST, 'room.html'), inlined);
  }
}

/** 한 번 묶어요. 실패하면 esbuild의 오류를 그대로 던져요. */
export async function build({ single = false, minify = single, sourcemap = !single } = {}) {
  const started = Date.now();
  const result = await esbuild({ ...buildOptions({ minify, sourcemap }), metafile: true });
  await writeHtml({ single });
  const bytes = Object.values(result.metafile.outputs).reduce((sum, o) => sum + o.bytes, 0);
  return { ms: Date.now() - started, bytes, warnings: result.warnings };
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href;
if (isMain) {
  const args = new Set(process.argv.slice(2));
  const single = args.has('--single');
  try {
    const r = await build({ single, minify: single || args.has('--minify') });
    for (const w of r.warnings) console.warn('경고:', w.text, w.location ? `(${w.location.file}:${w.location.line})` : '');
    console.log(
      `dist/app.js, dist/index.html${single ? ', dist/room.html' : ''} 을 만들었어요. (${r.ms} ms, ${(r.bytes / 1024).toFixed(0)} KB)`,
    );
  } catch (e) {
    if (e.errors) {
      for (const err of e.errors) {
        const loc = err.location ? `${err.location.file}:${err.location.line}:${err.location.column} ` : '';
        console.error(`오류: ${loc}${err.text}`);
      }
    } else {
      console.error(e);
    }
    process.exit(1);
  }
}
