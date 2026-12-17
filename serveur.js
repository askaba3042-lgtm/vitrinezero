// Petit serveur local pour VitrineZéro : ne sert que index.html, sur cette machine uniquement.
const http = require('http'), fs = require('fs'), path = require('path');
const PORT = 8652, file = path.join(__dirname, 'index.html');
http.createServer((req, res) => {
  const p = req.url.split('?')[0];
  if (p !== '/' && p !== '/index.html') { res.writeHead(404); return res.end('404'); }
  fs.readFile(file, (e, d) => {
    if (e) { res.writeHead(500); return res.end('index.html introuvable'); }
    res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store'}); res.end(d);
  });
}).listen(PORT, '127.0.0.1', () => console.log('VitrineZéro : http://localhost:' + PORT));
