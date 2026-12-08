import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadEnv as loadServerEnv } from '../backend/env.mjs';

const here = dirname(fileURLToPath(import.meta.url));   // frontend/
const projectRoot = join(here, '..');                    // the shared .env lives here
loadServerEnv(projectRoot);   // same PORT as the server

// During `npm run dev`, calls to /api go to the backend (backend/simple-api.mjs) on port 8787.
// 127.0.0.1, not "localhost": Node may resolve localhost to IPv6 (::1), where the server doesn't listen.
const API_PORT = process.env.PORT || 8787;
export default defineConfig({
  root: here,
  envDir: projectRoot,
  plugins: [react()],
  server: {
    proxy: { '/api': { target: `http://127.0.0.1:${API_PORT}`, changeOrigin: false } },
    // the dev server may read only the app (frontend/) and its packages: never backend/ (server code, users' data) or .env
    fs: { strict: true, allow: [here, join(projectRoot, 'node_modules')], deny: ['.env', '.env.*', '*.{crt,pem,key}', '**/server-data/**'] },
  },
  build: { outDir: join(here, 'dist'), emptyOutDir: true, chunkSizeWarningLimit: 1500 },
});
