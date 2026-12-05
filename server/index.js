import http from 'node:http';
import { GET as healthHandler } from '../api/health.js';
import { GET as spacesHandler } from '../api/spaces.js';
import { POST as inquiriesHandler } from '../api/inquiries.js';
import { POST as newsletterHandler } from '../api/newsletter.js';
import { POST as synthesizeHandler } from '../api/studio/synthesize.js';

const PORT = Number(process.env.API_PORT || 4000);

const ROUTES = {
  'GET /api/health': healthHandler,
  'GET /api/spaces': spacesHandler,
  'POST /api/inquiries': inquiriesHandler,
  'POST /api/newsletter': newsletterHandler,
  'POST /api/studio/synthesize': synthesizeHandler,
};

async function readBody(req) {
  const chunks = [];
  for await (const chunk of req) {
    chunks.push(chunk);
  }
  return chunks.length > 0 ? Buffer.concat(chunks) : undefined;
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || '/', `http://127.0.0.1:${PORT}`);
  const routeKey = `${req.method} ${url.pathname}`;
  const handler = ROUTES[routeKey];

  if (!handler) {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ ok: false, error: `Route not found: ${routeKey}` }));
    return;
  }

  try {
    const body = req.method !== 'GET' && req.method !== 'HEAD' ? await readBody(req) : undefined;
    const webReq = new Request(url.toString(), {
      method: req.method,
      headers: req.headers,
      body,
    });

    const webRes = await handler(webReq);
    const responseHeaders = Object.fromEntries(webRes.headers.entries());
    const text = await webRes.text();

    res.writeHead(webRes.status, responseHeaders);
    res.end(text);
  } catch (error) {
    console.error('Local Node API error:', error);
    res.writeHead(500, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ ok: false, error: 'Internal server error' }));
  }
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`AUREVA Node.js API server listening at http://127.0.0.1:${PORT}`);
});
