// Plugin Vite: menjalankan file api/*.js saat `npm run dev`, meniru Vercel Functions
// (handler Web: export GET/POST/PATCH/DELETE(request) => Response). Tidak ikut ke build.
import { loadEnv } from 'vite';
import path from 'node:path';
import fs from 'node:fs';

export default function devApi() {
  return {
    name: 'careerfolio-dev-api',
    apply: 'serve',
    configureServer(server) {
      const env = loadEnv('development', process.cwd(), '');
      for (const [k, v] of Object.entries(env)) if (!(k in process.env)) process.env[k] = v;

      server.middlewares.use(async (req, res, next) => {
        if (!req.url?.startsWith('/api/')) return next();
        const url = new URL(req.url, `http://${req.headers.host}`);
        const rel = url.pathname.replace(/^\/api\//, '').replace(/\/$/, '');
        if (!/^[a-z0-9/_-]+$/i.test(rel) || rel.split('/').some((p) => p.startsWith('_') || p === '..')) {
          res.statusCode = 404;
          return res.end();
        }
        const file = path.join(process.cwd(), 'api', `${rel}.js`);
        if (!fs.existsSync(file)) {
          res.statusCode = 404;
          res.setHeader('content-type', 'application/json');
          return res.end(JSON.stringify({ error: 'Endpoint tidak ditemukan.' }));
        }
        try {
          const mod = await server.ssrLoadModule(file);
          const fn = mod[req.method];
          if (typeof fn !== 'function') {
            res.statusCode = 405;
            return res.end();
          }
          const chunks = [];
          for await (const c of req) chunks.push(c);
          const body = ['GET', 'HEAD'].includes(req.method) ? undefined : Buffer.concat(chunks);
          const headers = new Headers();
          for (const [k, v] of Object.entries(req.headers)) if (v != null) headers.set(k, Array.isArray(v) ? v.join(', ') : v);
          const response = await fn(new Request(url, { method: req.method, headers, body }));
          res.statusCode = response.status;
          response.headers.forEach((v, k) => {
            if (k !== 'set-cookie') res.setHeader(k, v);
          });
          const cookies = response.headers.getSetCookie?.() || [];
          if (cookies.length) res.setHeader('set-cookie', cookies);
          res.end(Buffer.from(await response.arrayBuffer()));
        } catch (err) {
          console.error('[dev-api]', err);
          res.statusCode = 500;
          res.end(JSON.stringify({ error: 'Kesalahan server lokal.' }));
        }
      });
    },
  };
}
