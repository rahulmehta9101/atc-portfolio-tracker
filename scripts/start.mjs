// npm start: builds the frontend when frontend/dist/ is missing or older than the source, then runs the server (http://localhost:8787).
import { spawnSync, spawn } from 'node:child_process';
import { existsSync, statSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const newest = dir => {
  let t = 0;
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    t = Math.max(t, e.isDirectory() ? newest(p) : statSync(p).mtimeMs);
  }
  return t;
};
const built = join(root, 'frontend', 'dist', 'index.html');
const src = Math.max(newest(join(root, 'frontend', 'src')), newest(join(root, 'frontend', 'public', 'legacy')), statSync(join(root, 'frontend', 'index.html')).mtimeMs,
  existsSync(join(root, '.env')) ? statSync(join(root, '.env')).mtimeMs : 0);
if (!existsSync(built) || statSync(built).mtimeMs < src) {
  console.log('Building the app (first start or code changed)…');
  const r = spawnSync(process.execPath, [join(root, 'node_modules', 'vite', 'bin', 'vite.js'), 'build'], { cwd: join(root, 'frontend'), stdio: 'inherit' });
  if (r.status !== 0) { console.error('Build failed.'); process.exit(r.status || 1); }
}
const s = spawn(process.execPath, [join(root, 'backend', 'simple-api.mjs')], { cwd: root, stdio: 'inherit' });
s.on('exit', code => process.exit(code || 0));
for (const sig of ['SIGINT', 'SIGTERM']) process.on(sig, () => s.kill(sig));
