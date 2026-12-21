import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 80);
const DATA_DIR = process.env.DATA_DIR || '/data';
const SONGS_FILE = path.join(DATA_DIR, 'songs.json');
const DIST_DIR = path.resolve(__dirname, '../dist');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.otf': 'font/otf',
  '.eot': 'application/vnd.ms-fontobject',
  '.sf2': 'application/octet-stream',
  '.xml': 'application/xml',
  '.txt': 'text/plain; charset=utf-8',
};

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function readSongs() {
  try {
    if (!fs.existsSync(SONGS_FILE)) return null;
    const raw = fs.readFileSync(SONGS_FILE, 'utf-8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : null;
  } catch (err) {
    console.error('Failed to read songs.json:', err);
    return null;
  }
}

function writeSongs(songs) {
  ensureDataDir();
  const tmpFile = `${SONGS_FILE}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(songs, null, 2), 'utf-8');
  fs.renameSync(tmpFile, SONGS_FILE);
}

function sendJson(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(data));
}

function serveStatic(req, res) {
  const urlPath = (req.url || '/').split('?')[0];
  let filePath = path.join(DIST_DIR, urlPath === '/' ? 'index.html' : urlPath);

  if (!filePath.startsWith(DIST_DIR)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    // SPA fallback
    filePath = path.join(DIST_DIR, 'index.html');
  }

  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';
  res.writeHead(200, { 'Content-Type': contentType });
  fs.createReadStream(filePath).pipe(res);
}

const server = http.createServer((req, res) => {
  const urlPath = (req.url || '/').split('?')[0];

  if (urlPath === '/api/health' && req.method === 'GET') {
    return sendJson(res, 200, { ok: true });
  }

  if (urlPath === '/api/songs' && req.method === 'GET') {
    const songs = readSongs();
    return sendJson(res, 200, { songs });
  }

  if (urlPath === '/api/songs' && req.method === 'PUT') {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
      if (body.length > 20 * 1024 * 1024) {
        req.destroy();
      }
    });
    req.on('end', () => {
      try {
        const parsed = JSON.parse(body);
        const songs = Array.isArray(parsed) ? parsed : parsed?.songs;
        if (!Array.isArray(songs)) {
          return sendJson(res, 400, { error: 'songs array is required' });
        }
        writeSongs(songs);
        return sendJson(res, 200, { ok: true, count: songs.length });
      } catch (err) {
        console.error('Failed to save songs:', err);
        return sendJson(res, 400, { error: 'Invalid JSON' });
      }
    });
    return;
  }

  serveStatic(req, res);
});

server.listen(PORT, '0.0.0.0', () => {
  ensureDataDir();
  console.log(`Guitar app server listening on port ${PORT}, data dir: ${DATA_DIR}`);
});
