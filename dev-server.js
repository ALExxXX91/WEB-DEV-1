/* ============================================================================
 * FILE: dev-server.js
 * PROJECT: Ranit Karmakar — Flagship Portfolio (Local Development Workflow)
 * DESCRIPTION:
 *   Zero-dependency Node.js local development server with automatic browser
 *   live-reload powered by Server-Sent Events (SSE) and native fs.watch.
 *
 * ARCHITECTURE & KEY DECISIONS:
 *   - Serves static files directly from the existing project root (__dirname)
 *     without duplicating, relocating, or modifying any website source files.
 *   - Injects a tiny SSE live-reload client script in memory into HTML
 *     responses only, keeping index.html on disk 100% clean for GitHub Pages.
 *   - Watches HTML, CSS, JavaScript, JSON, and media files recursively with
 *     120ms debouncing so Windows editor saves trigger a single clean reload.
 *   - Disables HTTP caching (Cache-Control: no-store) so every edit renders
 *     immediately.
 *   - Requires zero npm packages (Node.js built-ins only: http, fs, path,
 *     child_process) and works directly via `node dev-server.js` even when
 *     Windows PowerShell blocks npm.ps1 scripts.
 *
 * USAGE:
 *   node dev-server.js                 # Start on http://localhost:3000
 *   node dev-server.js --open          # Start and open default browser
 *   node dev-server.js --port 8080     # Start on custom port
 *   Ctrl + C                           # Stop the server cleanly
 * ============================================================================ */

'use strict';

const http = require('http');
const fs = require('fs');
const path = require('path');
const { exec } = require('child_process');

const ROOT_DIR = __dirname;
const LIVE_RELOAD_PATH = '/__live_reload';
const DEBOUNCE_MS = 120;

const WATCHED_EXTENSIONS = new Set([
  '.html',
  '.htm',
  '.css',
  '.js',
  '.mjs',
  '.json',
  '.svg',
  '.png',
  '.jpg',
  '.jpeg',
  '.gif',
  '.webp',
  '.avif',
]);

const IGNORED_NAMES = new Set([
  '.git',
  'node_modules',
  'dev-server.js',
  'package.json',
  'package-lock.json',
]);

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.htm': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.otf': 'font/otf',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.pdf': 'application/pdf',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
};

/* Parse CLI arguments (--port, --open) */
function parseArgs(argv) {
  const options = {
    port: Number(process.env.PORT) || 3000,
    host: process.env.HOST || '127.0.0.1',
    open: false,
  };

  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--open' || arg === '-o') {
      options.open = true;
    } else if (arg === '--port' || arg === '-p') {
      const next = Number(argv[i + 1]);
      if (Number.isInteger(next) && next > 0 && next < 65536) {
        options.port = next;
        i += 1;
      }
    } else if (arg.startsWith('--port=')) {
      const parsed = Number(arg.split('=')[1]);
      if (Number.isInteger(parsed) && parsed > 0 && parsed < 65536) {
        options.port = parsed;
      }
    }
  }

  return options;
}

const OPTIONS = parseArgs(process.argv.slice(2));

/* Live-reload client script injected in memory into HTML responses */
const LIVE_RELOAD_SNIPPET = `
<!-- Local Dev Server Live Reload (injected in memory; not in source HTML) -->
<script>
(() => {
  if (!('EventSource' in window)) return;
  let source;
  let reconnectTimer;
  let wasDisconnected = false;

  function connect() {
    source = new EventSource('${LIVE_RELOAD_PATH}');
    source.addEventListener('open', () => {
      if (wasDisconnected) {
        window.location.reload();
      }
      wasDisconnected = false;
    });
    source.addEventListener('reload', () => {
      window.location.reload();
    });
    source.addEventListener('error', () => {
      wasDisconnected = true;
      source.close();
      clearTimeout(reconnectTimer);
      reconnectTimer = setTimeout(connect, 1000);
    });
  }

  connect();
})();
</script>
`;

const sseClients = new Set();

function injectLiveReload(htmlContent) {
  if (/<\/body>/i.test(htmlContent)) {
    return htmlContent.replace(/<\/body>/i, `${LIVE_RELOAD_SNIPPET}</body>`);
  }
  return htmlContent + LIVE_RELOAD_SNIPPET;
}

/* Safely resolve requested URL path inside ROOT_DIR */
function resolveFilePath(urlPathname) {
  let decodedPath;
  try {
    decodedPath = decodeURIComponent(urlPathname);
  } catch {
    return null;
  }

  const normalizedPath = decodedPath === '/' ? '/index.html' : decodedPath;
  const candidate = path.resolve(ROOT_DIR, `.${normalizedPath}`);

  if (!candidate.startsWith(ROOT_DIR)) {
    return null;
  }

  if (fs.existsSync(candidate) && fs.statSync(candidate).isDirectory()) {
    const indexCandidate = path.join(candidate, 'index.html');
    return fs.existsSync(indexCandidate) ? indexCandidate : null;
  }

  return candidate;
}

/* HTTP request handler */
const server = http.createServer((req, res) => {
  const reqUrl = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);

  /* SSE endpoint for live reload */
  if (reqUrl.pathname === LIVE_RELOAD_PATH) {
    res.writeHead(200, {
      'Content-Type': 'text/event-stream; charset=utf-8',
      'Cache-Control': 'no-cache, no-transform',
      Connection: 'keep-alive',
    });
    res.write(': connected\n\n');
    sseClients.add(res);

    req.on('close', () => {
      sseClients.delete(res);
    });
    return;
  }

  if (req.method !== 'GET' && req.method !== 'HEAD') {
    res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Method Not Allowed');
    return;
  }

  const filePath = resolveFilePath(reqUrl.pathname);
  if (!filePath) {
    res.writeHead(403, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Forbidden');
    return;
  }

  fs.readFile(filePath, (err, data) => {
    if (err) {
      const status = err.code === 'ENOENT' ? 404 : 500;
      res.writeHead(status, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end(status === 404 ? `404 Not Found: ${reqUrl.pathname}` : 'Internal Server Error');
      return;
    }

    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    const headers = {
      'Content-Type': contentType,
      'Cache-Control': 'no-store, no-cache, must-revalidate',
      Pragma: 'no-cache',
      Expires: '0',
    };

    if (ext === '.html' || ext === '.htm') {
      const injected = Buffer.from(injectLiveReload(data.toString('utf8')), 'utf8');
      headers['Content-Length'] = injected.length;
      res.writeHead(200, headers);
      res.end(req.method === 'HEAD' ? undefined : injected);
      return;
    }

    headers['Content-Length'] = data.length;
    res.writeHead(200, headers);
    res.end(req.method === 'HEAD' ? undefined : data);
  });
});

/* Recursive file watcher with debounce */
function shouldTriggerReload(filename) {
  if (!filename) return false;
  const normalized = filename.replace(/\\/g, '/');
  const segments = normalized.split('/');
  if (segments.some((seg) => IGNORED_NAMES.has(seg))) {
    return false;
  }
  const ext = path.extname(normalized).toLowerCase();
  return WATCHED_EXTENSIONS.has(ext);
}

let reloadTimer = null;
let lastChangedFile = '';

function broadcastReload(changedFile) {
  const payload = `event: reload\ndata: ${JSON.stringify({ file: changedFile, time: Date.now() })}\n\n`;
  for (const client of sseClients) {
    client.write(payload);
  }
  const count = sseClients.size;
  const label = count === 1 ? '1 connected browser' : `${count} connected browsers`;
  console.log(`[live-reload] Changed: ${changedFile} -> refreshed ${label}`);
}

const watcher = fs.watch(ROOT_DIR, { recursive: true }, (_eventType, filename) => {
  if (!shouldTriggerReload(filename)) return;
  lastChangedFile = filename.replace(/\\/g, '/');
  clearTimeout(reloadTimer);
  reloadTimer = setTimeout(() => {
    broadcastReload(lastChangedFile);
  }, DEBOUNCE_MS);
});

/* Keep-alive heartbeat so idle SSE connections stay open */
const heartbeat = setInterval(() => {
  for (const client of sseClients) {
    client.write(': ping\n\n');
  }
}, 25000);
heartbeat.unref();

/* Optional browser auto-open */
function openBrowser(url) {
  const platform = process.platform;
  const cmd =
    platform === 'win32'
      ? `start "" "${url}"`
      : platform === 'darwin'
        ? `open "${url}"`
        : `xdg-open "${url}"`;
  exec(cmd, () => {});
}

/* Start listening with automatic port fallback if busy */
function startServer(port, attemptsLeft = 10) {
  server.once('error', (err) => {
    if (err.code === 'EADDRINUSE' && attemptsLeft > 0) {
      console.log(`[dev-server] Port ${port} is busy, trying ${port + 1}...`);
      startServer(port + 1, attemptsLeft - 1);
      return;
    }
    console.error(`[dev-server] Failed to start: ${err.message}`);
    process.exit(1);
  });

  server.listen(port, OPTIONS.host, () => {
    const url = `http://localhost:${port}`;
    console.log('');
    console.log('  Local Development Server Running');
    console.log('  -----------------------------------------');
    console.log(`  Preview URL : ${url}`);
    console.log(`  Serving Dir : ${ROOT_DIR}`);
    console.log('  Live Reload : Enabled (HTML, CSS, JS, JSON & media)');
    console.log('  Stop Server : Press Ctrl + C');
    console.log('');

    if (OPTIONS.open) {
      openBrowser(url);
    }
  });
}

/* Graceful shutdown */
function shutdown() {
  console.log('\n[dev-server] Stopping local development server...');
  clearTimeout(reloadTimer);
  clearInterval(heartbeat);
  watcher.close();
  for (const client of sseClients) {
    client.end();
  }
  sseClients.clear();
  server.close(() => {
    process.exit(0);
  });
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);

startServer(OPTIONS.port);
