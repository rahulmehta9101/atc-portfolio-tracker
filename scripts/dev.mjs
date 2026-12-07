// npm run dev: starts the backend (backend/simple-api.mjs, port 8787) and Vite (port 5173) together.
// Ctrl+C stops both; the server saves its data before it stops.
import { spawn } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const kids = [];
let stopping = false;
function run(name, args, cwd = root) {
  const p = spawn(process.execPath, args, { cwd, stdio: 'inherit', env: process.env });
  p.on('exit', code => {
    if (stopping) return;
    console.log(`[${name}] stopped (code ${code}). Stopping everything.`);
    stop(code || 0);
  });
  kids.push(p);
}
function stop(code = 0) {
  if (stopping) return; stopping = true;
  for (const p of kids) { try { p.kill('SIGINT'); } catch (e) {} }
  setTimeout(() => process.exit(code), 1500);
}
process.on('SIGINT', () => stop(0));
process.on('SIGTERM', () => stop(0));

run('server', [join(root, 'backend', 'simple-api.mjs')]);
setTimeout(() => run('vite', [join(root, 'node_modules', 'vite', 'bin', 'vite.js'), ...process.argv.slice(2)], join(root, 'frontend')), 600);
