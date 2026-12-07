/* Reads KEY=value lines from the project's .env file into process.env (values already set in the shell win).
   Only the server reads ATC_* and KITE_* settings. Vite gives the browser nothing except VITE_* names,
   so never give a secret a VITE_ name. */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

export function loadEnv(root) {
  let text = '';
  try { text = readFileSync(join(root, '.env'), 'utf8'); } catch (e) { return; }
  for (const raw of text.split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith('#')) continue;
    const i = line.indexOf('=');
    if (i < 1) continue;
    const key = line.slice(0, i).trim();
    let val = line.slice(i + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) val = val.slice(1, -1);
    if (!(key in process.env)) process.env[key] = val;
  }
}
