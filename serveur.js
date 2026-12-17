// Petit serveur local pour VitrineZéro : ne sert que les fichiers de l'application, sur cette machine uniquement.
const http = require('http'), fs = require('fs'), path = require('path');
const PORT = 8652;
const FILES = {'/': 'index.html', '/index.html': 'index.html', '/manifest.webmanifest': 'manifest.webmanifest', '/sw.js': 'sw.js',
  '/icons/icon-192.png': 'icons/icon-192.png', '/icons/icon-512.png': 'icons/icon-512.png',
  '/icons/icon-maskable-512.png': 'icons/icon-maskable-512.png', '/icons/apple-touch-icon.png': 'icons/apple-touch-icon.png', '/icons/favicon-32.png': 'icons/favicon-32.png'};
const TYPES = {'.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.png': 'image/png', '.webmanifest': 'application/manifest+json'};
http.createServer((req, res) => {
  const f = FILES[req.url.split('?')[0]];
  if (!f) { res.writeHead(404); return res.end('404'); }
  fs.readFile(path.join(__dirname, f), (e, d) => {
    if (e) { res.writeHead(500); return res.end('fichier introuvable'); }
    res.writeHead(200, {'Content-Type': TYPES[path.extname(f)], 'Cache-Control': 'no-store'}); res.end(d);
  });
}).listen(PORT, '127.0.0.1', () => console.log('VitrineZéro : http://localhost:' + PORT));
