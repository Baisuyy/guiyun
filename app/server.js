const http = require('http');
const fs = require('fs');
const os = require('os');
const path = require('path');

const port = Number(process.env.PORT || 3000);
const host = process.env.HOST || '0.0.0.0';
const publicDir = path.join(__dirname, 'public');

const dataDir = path.join(process.env.TMPDIR || os.tmpdir(), 'wszx-cloud');
const savesFile = path.join(dataDir, 'saves.json');
fs.mkdirSync(dataDir, { recursive: true });

let saves = {};
let logs = [];
let saveTimer = null;

try {
  saves = JSON.parse(fs.readFileSync(savesFile, 'utf8')) || {};
} catch {
  saves = {};
}

function persistSaves() {
  if (saveTimer) clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    try {
      fs.writeFileSync(savesFile, JSON.stringify(saves));
    } catch {
      /* 运行环境临时目录不可写时忽略，云端仅保留在内存中 */
    }
  }, 200);
}

function json(res, code, data) {
  res.writeHead(code, {
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': 'no-store'
  });
  res.end(JSON.stringify(data));
}

function readBody(req, callback) {
  const chunks = [];
  let size = 0;
  req.on('data', (chunk) => {
    size += chunk.length;
    if (size > 5 * 1024 * 1024) {
      req.destroy();
      return;
    }
    chunks.push(chunk);
  });
  req.on('end', () => {
    if (!chunks.length) return callback(null, {});
    try {
      callback(null, JSON.parse(Buffer.concat(chunks).toString('utf8')));
    } catch {
      callback(new Error('bad json'));
    }
  });
  req.on('error', (err) => callback(err));
}

function handleApi(req, res, url) {
  const pathname = url.pathname;

  if (pathname === '/api/health') {
    return json(res, 200, {
      ok: true,
      devices: Object.keys(saves).length,
      logs: logs.length,
      at: new Date().toISOString()
    });
  }

  if (pathname === '/api/logs' && req.method === 'GET') {
    const limit = Math.min(Number(url.searchParams.get('limit') || 200) || 200, 500);
    const deviceId = url.searchParams.get('deviceId');
    const items = deviceId ? logs.filter((item) => item.deviceId === deviceId) : logs;
    return json(res, 200, { ok: true, items: items.slice(-limit) });
  }

  if (pathname === '/api/saves' && req.method === 'GET') {
    const deviceId = url.searchParams.get('deviceId');
    if (!deviceId) return json(res, 400, { ok: false, error: 'missing deviceId' });
    const bucket = saves[deviceId] || {};
    const items = Object.keys(bucket).map((slot) => ({
      slot,
      label: bucket[slot].label || '',
      savedAt: bucket[slot].savedAt || 0
    }));
    return json(res, 200, { ok: true, items });
  }

  if (pathname === '/api/save' && req.method === 'GET') {
    const deviceId = url.searchParams.get('deviceId');
    const slot = url.searchParams.get('slot');
    const item = saves[deviceId] && saves[deviceId][slot];
    if (!item) return json(res, 404, { ok: false, error: 'not found' });
    return json(res, 200, { ok: true, item });
  }

  if (req.method !== 'POST') {
    return json(res, 405, { ok: false, error: 'method not allowed' });
  }

  readBody(req, (err, body) => {
    if (err) return json(res, 400, { ok: false, error: 'bad request' });

    if (pathname === '/api/log') {
      const deviceId = String(body.deviceId || 'unknown');
      const items = Array.isArray(body.items) ? body.items : [];
      const now = Date.now();
      items.slice(0, 80).forEach((item) => {
        const entry = {
          at: now,
          deviceId,
          event: String(item.event || '').slice(0, 64),
          detail: item.detail && typeof item.detail === 'object' ? item.detail : {},
          t: Number(item.t) || 0
        };
        logs.push(entry);
        if (logs.length > 500) logs.shift();
        console.log('[cloud]', JSON.stringify(entry));
      });
      return json(res, 200, { ok: true });
    }

    if (pathname === '/api/save') {
      const deviceId = String(body.deviceId || '');
      const slot = String(body.slot || '');
      if (!deviceId || !slot) return json(res, 400, { ok: false, error: 'missing deviceId or slot' });
      if (!saves[deviceId]) saves[deviceId] = {};
      saves[deviceId][slot] = {
        label: String(body.label || '').slice(0, 120),
        savedAt: Number(body.savedAt) || Date.now(),
        state: body.state || null
      };
      persistSaves();
      return json(res, 200, { ok: true });
    }

    if (pathname === '/api/save/delete') {
      const deviceId = String(body.deviceId || '');
      const slot = String(body.slot || '');
      if (saves[deviceId]) {
        delete saves[deviceId][slot];
        persistSaves();
      }
      return json(res, 200, { ok: true });
    }

    return json(res, 404, { ok: false, error: 'not found' });
  });
}

const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml; charset=utf-8'
};

http.createServer((req, res) => {
  const url = new URL(req.url || '/', 'http://localhost');

  if (url.pathname.startsWith('/api/')) {
    handleApi(req, res, url);
    return;
  }

  const urlPath = decodeURIComponent(url.pathname);
  const safePath = urlPath === '/' ? '/index.html' : urlPath;
  const target = path.normalize(path.join(publicDir, safePath));
  if (!target.startsWith(publicDir)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }
  fs.readFile(target, (err, data) => {
    if (err) {
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Not Found');
      return;
    }
    res.writeHead(200, { 'Content-Type': mimeTypes[path.extname(target)] || 'application/octet-stream' });
    res.end(data);
  });
}).listen(port, host, () => {
  console.log('NodeProject running at http://' + host + ':' + port);
});
