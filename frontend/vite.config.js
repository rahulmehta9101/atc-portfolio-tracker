import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { dirname, join, normalize } from 'node:path';
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { loadEnv as loadServerEnv } from '../backend/env.mjs';

const here = dirname(fileURLToPath(import.meta.url));   // frontend/
const projectRoot = join(here, '..');                    // the shared .env lives here
loadServerEnv(projectRoot);   // same PORT as the server

/* `npm run dev`: like the real server, the app lives only at "/" (its pages are #addresses); any other page address
   gets the "Page not found" page (public/404.html) with status 404, instead of Vite showing the app there. */
const notFoundPages = () => ({
  name: 'atc-404',
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      const url = decodeURIComponent((req.url || '/').split('?')[0]);
      const page = req.method === 'GET' && (req.headers['sec-fetch-dest'] === 'document' || /text\/html/.test(req.headers.accept || ''));
      if (!page || url === '/' || url === '/index.html' || url.startsWith('/api/') || url.startsWith('/@')) return next();
      if (existsSync(join(here, 'public', normalize(url)))) return next();   // a real file (404.html itself, legacy/app.js…)
      res.statusCode = 404;
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      res.end(readFileSync(join(here, 'public', '404.html')));
    });
  },
});

// During `npm run dev`, calls to /api go to the backend (backend/simple-api.mjs) on port 8787.
// 127.0.0.1, not "localhost": Node may resolve localhost to IPv6 (::1), where the server doesn't listen.
const API_PORT = process.env.PORT || 8787;
export default defineConfig({
  root: here,
  envDir: projectRoot,
  plugins: [react(), notFoundPages()],
  server: {
    proxy: { '/api': { target: `http://127.0.0.1:${API_PORT}`, changeOrigin: false } },
    // the dev server may read only the app (frontend/) and its packages: never backend/ (server code, users' data) or .env
    fs: { strict: true, allow: [here, join(projectRoot, 'node_modules')], deny: ['.env', '.env.*', '*.{crt,pem,key}', '**/server-data/**'] },
  },
  build: { outDir: join(here, 'dist'), emptyOutDir: true, chunkSizeWarningLimit: 1500 },
});
