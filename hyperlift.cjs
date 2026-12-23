'use strict';
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const mime = {'.html':'text/html; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.css':'text/css; charset=utf-8', '.svg':'image/svg+xml'};
const assets = new Map();
for (const file of ['index.html','atlas.css','atlas.svg','atelier.svg','app.js','blanc.js','sujets.js','parcours.js']) {
  assets.set('/'+file, {type:mime[path.extname(file)], data:fs.readFileSync(path.join(__dirname,'dist',file))});
}
assets.set('/', assets.get('/index.html'));
assets.set('/healthz', {type:'application/json', data:Buffer.from('{"status":"ok","app":"atlas-maths"}')});
function handler(req,res) {
  if (!['GET','HEAD'].includes(req.method)) {
    res.writeHead(405, {Allow:'GET, HEAD'}); return res.end();
  }
  const asset=assets.get(req.url.split('?')[0]);
  if (!asset) { res.writeHead(404); return res.end('404'); }
  res.writeHead(200, {
    'Content-Type':asset.type, 'Content-Length':asset.data.length,
    'Cache-Control':'no-cache', 'X-Content-Type-Options':'nosniff',
    'Content-Security-Policy':"default-src 'self'; img-src 'self' data:; object-src 'none'; base-uri 'none'; frame-ancestors 'none'"
  });
  res.end(req.method === 'HEAD' ? undefined : asset.data);
}
const raw = process.env.APPLICATION_PORT || process.env.PORT || '8080';
if (!/^[1-9][0-9]{0,4}$/.test(raw) || Number(raw) > 65535) {
  throw new Error('APPLICATION_PORT ou PORT doit être un entier de 1 à 65535');
}
const port = Number(raw);
if (process.argv.includes('--healthcheck')) {
  fetch('http://127.0.0.1:' + port + '/healthz', {signal: AbortSignal.timeout(3500)})
    .then(async response => {
      if (!response.ok || (await response.json()).app !== 'atlas-maths') process.exitCode = 1;
    }).catch(() => { process.exitCode = 1; });
} else {
  const server = http.createServer(handler);
  server.listen(port, '0.0.0.0', () => console.log('Atlas Maths : 0.0.0.0:' + port));
  for (const signal of ['SIGTERM', 'SIGINT']) {
    process.once(signal, () => {
      server.close();
      setTimeout(() => server.closeAllConnections(), 4000).unref();
    });
  }
}
