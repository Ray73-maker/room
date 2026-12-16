#!/usr/bin/env node
// 개발용 서버: dist 폴더를 127.0.0.1에서 보여 줘요. 페이지를 열 때마다 소스가 바뀌었으면 다시 묶어요.
//   node tools/serve.mjs [포트=5173]
import http from 'node:http';
import { context } from 'esbuild';
import { readFile, readdir, stat } from 'node:fs/promises';
import { extname, join, normalize, resolve, sep } from 'node:path';
import { pathToFileURL } from 'node:url';
import { ROOT, DIST, buildOptions, writeHtml } from './build.mjs';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.map': 'application/json',
  '.json': 'application/json',
  '.css': 'text/css; charset=utf-8',
  '.png': 'image/png',
};

/** src 폴더와 index.html에서 가장 늦게 고친 시각을 구해요. */
async function newestSourceTime() {
  let newest = (await stat(join(ROOT, 'index.html'))).mtimeMs;
  const walk = async (dir) => {
    for (const entry of await readdir(dir, { withFileTypes: true })) {
      const p = join(dir, entry.name);
      if (entry.isDirectory()) await walk(p);
      else newest = Math.max(newest, (await stat(p)).mtimeMs);
    }
  };
  await walk(join(ROOT, 'src'));
  return newest;
}

function errorPage(error) {
  const lines = (error.errors || []).map((e) => {
    const loc = e.location ? `${e.location.file}:${e.location.line}:${e.location.column}  ` : '';
    return loc + e.text;
  });
  const text = (lines.length ? lines.join('\n') : String(error.stack || error))
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;');
  return `<!doctype html><html lang="ko"><meta charset="utf-8"><title>묶기 실패</title>
<body style="font:14px/1.5 monospace;background:#1b1b1f;color:#f4d6d6;padding:24px">
<h1 style="font-size:18px">코드를 묶지 못했어요</h1><pre>${text}</pre></body></html>`;
}

/**
 * 서버를 시작해요.
 * @param {{port?: number, host?: string, rebuild?: boolean, quiet?: boolean}} options
 *   port 0이면 빈 포트를 골라요. rebuild가 false면 dist에 있는 파일을 그대로 보여 줘요.
 */
export async function startServer({ port = 5173, host = '127.0.0.1', rebuild = true, quiet = false, dir = process.env.ROOM_DIST || DIST } = {}) {
  // dir: 보여 줄 폴더. 긴 시험을 돌리는 동안 dist를 다시 묶어도 시험이 흔들리지 않게, 베껴 둔 폴더를 ROOM_DIST로 줄 수 있어요.
  let ctx = null;
  let builtAt = 0;
  let building = null;
  let lastError = null;

  async function ensureBuilt() {
    if (!rebuild) return;
    if (building) return building;
    building = (async () => {
      try {
        const newest = await newestSourceTime();
        if (newest <= builtAt && !lastError) return;
        const started = Date.now();
        if (!ctx) ctx = await context(buildOptions({ sourcemap: true }));
        try {
          await ctx.rebuild();
          await writeHtml();
          lastError = null;
          builtAt = Math.max(newest, started);
          if (!quiet) console.log(`다시 묶었어요 (${Date.now() - started} ms)`);
        } catch (e) {
          lastError = e;
          builtAt = newest;
          if (!quiet) console.error('묶기 실패:', (e.errors || []).map((x) => x.text).join('; ') || e.message);
        }
      } finally {
        building = null;
      }
    })();
    return building;
  }

  const server = http.createServer(async (req, res) => {
    try {
      let path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
      if (path.endsWith('/')) path += 'index.html';
      const isPage = path.endsWith('.html');
      if (isPage) await ensureBuilt();
      if (isPage && lastError) {
        res.writeHead(500, { 'content-type': MIME['.html'], 'cache-control': 'no-store' });
        res.end(errorPage(lastError));
        return;
      }
      const file = normalize(join(dir, path));
      if (file !== dir && !file.startsWith(dir + sep)) {
        res.writeHead(403).end();
        return;
      }
      const body = await readFile(file);
      res.writeHead(200, {
        'content-type': MIME[extname(file)] || 'application/octet-stream',
        'cache-control': 'no-store',
      });
      res.end(body);
    } catch {
      res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' }).end('없는 주소예요');
    }
  });

  await new Promise((ok, fail) => {
    server.once('error', fail);
    server.listen(port, host, ok);
  });
  const url = `http://${host}:${server.address().port}`;

  return {
    url,
    port: server.address().port,
    /** 지금 바로 묶어 보고, 실패했으면 그 오류를 돌려줘요. */
    async build() {
      await ensureBuilt();
      return lastError;
    },
    async close() {
      server.closeAllConnections?.();
      await new Promise((ok) => server.close(() => ok()));
      await ctx?.dispose();
    },
  };
}

const isMain = process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href;
if (isMain) {
  const port = Number(process.argv[2] || process.env.PORT || 5173);
  const server = await startServer({ port });
  await server.build();
  console.log(`방 3D 개발 서버: ${server.url}/`);
  console.log('예) ?t=12:20  ?t=21:00&lights=on  ?cam=window&debug=1');
  const stop = async () => {
    await server.close();
    process.exit(0);
  };
  process.on('SIGINT', stop);
  process.on('SIGTERM', stop);
}
