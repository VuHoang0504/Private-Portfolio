import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';

const publicFiles = new Map([
  ['/', ['index.html', 'text/html; charset=utf-8']],
  ['/index.html', ['index.html', 'text/html; charset=utf-8']],
  ['/styles.css', ['styles.css', 'text/css; charset=utf-8']],
  ['/portfolio.js', ['portfolio.js', 'text/javascript; charset=utf-8']],
  ['/assets/favicon.svg', ['assets/favicon.svg', 'image/svg+xml']],
  ['/assets/vu-hoang-portrait.jpg', ['assets/vu-hoang-portrait.jpg', 'image/jpeg']],
  ['/assets/vu-hoang-cv.pdf', ['assets/vu-hoang-cv.pdf', 'application/pdf']],
]);
const host = '127.0.0.1';
const port = Number(process.env.PORT ?? 4173);

const server = createServer(async (request, response) => {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.writeHead(405, { Allow: 'GET, HEAD' }).end();
    return;
  }
  const path = request.url.split('?')[0];
  const file = publicFiles.get(path);
  if (!file) {
    response.writeHead(404).end();
    return;
  }
  const [name, type] = file;
  try {
    const content = await readFile(new URL(name, import.meta.url));
    response.writeHead(200, { 'Content-Type': type, 'Content-Length': content.length });
    response.end(request.method === 'HEAD' ? undefined : content);
  } catch (error) {
    console.error(error);
    response.writeHead(500).end();
  }
});

server.listen(port, host, () => {
  console.log('Portfolio: http://' + host + ':' + server.address().port);
});
