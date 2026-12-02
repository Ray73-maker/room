#!/usr/bin/env node
// 빌드한 결과물을 gh-pages 브랜치에 올려요. 올라가면 https://ray73-maker.github.io/room/ 에 반영돼요.
//   node tools/deploy.mjs "올리는 이유를 한 줄로"
import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { build, ROOT, DIST } from './build.mjs';

const message = process.argv[2] || '방을 새로 올려요';
const git = (args, cwd = ROOT) => execFileSync('git', args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();

await build({ minify: true, sourcemap: false });
const dir = mkdtempSync(join(tmpdir(), 'room-pages-'));
try {
  git(['fetch', '--depth', '1', 'origin', '+gh-pages:refs/remotes/origin/gh-pages']);
  git(['worktree', 'add', '--detach', dir, 'origin/gh-pages']);
  for (const name of ['index.html', 'app.js']) copyFileSync(join(DIST, name), join(dir, name));
  writeFileSync(join(dir, '.nojekyll'), '');
  git(['add', '-A'], dir);
  if (git(['status', '--porcelain'], dir) === '') {
    console.log('바뀐 것이 없어서 올리지 않았어요.');
  } else {
    git(['commit', '-q', '-m', message], dir);
    git(['-c', 'push.negotiate=true', 'push', 'origin', 'HEAD:gh-pages'], dir);
    console.log('gh-pages에 올렸어요:', git(['log', '--oneline', '-1'], dir));
  }
} finally {
  try { git(['worktree', 'remove', '--force', dir]); } catch { rmSync(dir, { recursive: true, force: true }); }
}
