// Lokal testserver: npm run dev  ->  http://localhost:3000
// Serverar public/ och kör samma API som på Vercel (läget sparas i minnet).
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { existsSync } from 'node:fs';

const PORT = Number(process.env.PORT) || 3000;
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2',
};

http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);

  const apiName = url.pathname.match(/^\/api\/([a-z]+)$/)?.[1];
  if (apiName && existsSync(`./api/${apiName}.js`)) {
    const api = await import(`./api/${apiName}.js`);
    const chunks = [];
    for await (const c of req) chunks.push(c);
    const request = new Request(url, {
      method: req.method,
      headers: { 'content-type': req.headers['content-type'] || '', 'x-admin-key': req.headers['x-admin-key'] || '' },
      body: ['GET', 'HEAD'].includes(req.method) ? undefined : Buffer.concat(chunks),
    });
    const handler = api[req.method];
    const response = handler ? await handler(request) : new Response('Method not allowed', { status: 405 });
    res.writeHead(response.status, Object.fromEntries(response.headers));
    res.end(Buffer.from(await response.arrayBuffer()));
    return;
  }

  let p = path.normalize(decodeURIComponent(url.pathname));
  if (p === '/') p = '/index.html';
  if (!path.extname(p)) p += '.html';
  try {
    const data = await readFile(path.join('public', p));
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(p)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
    res.end(data);
  } catch {
    res.writeHead(404); res.end('Hittades inte');
  }
}).listen(PORT, () => console.log(`Julshow-grafik: http://localhost:${PORT}`));
