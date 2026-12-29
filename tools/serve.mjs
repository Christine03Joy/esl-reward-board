/*
 * Tiny local web server (developer tool, not deployed).
 *   node tools/serve.mjs [folder] [port] [prefix]
 * Default: serves this project at http://localhost:8123/esl-reward-board/
 * (the same sub-path GitHub Pages uses), and logs any file that is missing.
 */
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';

const here = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Z]:)/, '$1'));
const root = path.resolve(process.argv[2] || path.join(here, '..'));
const port = Number(process.argv[3] || 8123);
const prefix = '/' + (process.argv[4] || 'esl-reward-board') + '/';
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.txt': 'text/plain' };

http.createServer((req, res) => {
  const url = decodeURIComponent(req.url.split('?')[0]);
  if (url === '/' || url + '/' === prefix) { res.writeHead(302, { Location: prefix }); return res.end(); }
  if (!url.startsWith(prefix)) { res.writeHead(404); return res.end('Not found'); }
  let file = path.join(root, url.slice(prefix.length));
  if (!file.startsWith(root)) { res.writeHead(403); return res.end(); }
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
  fs.readFile(file, (err, data) => {
    if (err) { console.log('404', url); res.writeHead(404); return res.end('Not found'); }
    res.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream' });
    res.end(data);
  });
}).listen(port, () => console.log('Open http://localhost:' + port + prefix));
