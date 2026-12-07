// Copies the browser libraries the tracker loads on demand into frontend/public/vendor,
// so the app works without any outside CDN.
import { mkdirSync, copyFileSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const out = join(root, 'frontend', 'public', 'vendor');
const files = [
  ['lightweight-charts/dist/lightweight-charts.standalone.production.js', 'lightweight-charts.standalone.production.js'],
  ['xlsx/dist/xlsx.full.min.js', 'xlsx.full.min.js'],
  ['pdfjs-dist/build/pdf.min.js', 'pdfjs/pdf.min.js'],
  ['pdfjs-dist/build/pdf.worker.min.js', 'pdfjs/pdf.worker.min.js'],
  ['xlsx-js-style/dist/xlsx.bundle.js', 'xlsx-js-style.bundle.js'],
  ['jszip/dist/jszip.min.js', 'jszip.min.js'],
];
for (const [from, to] of files) {
  const src = join(root, 'node_modules', from), dst = join(out, to);
  if (!existsSync(src)) { console.warn('[vendor] missing', from); continue; }
  mkdirSync(dirname(dst), { recursive: true });
  copyFileSync(src, dst);
}
console.log('[vendor] libraries copied to frontend/public/vendor');
