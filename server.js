const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');
const url = require('url');

const PORT = 3000;
const PUBLIC_DIR = __dirname;

const MIME_TYPES = {
  '.html': 'text/html; charset=UTF-8',
  '.css': 'text/css; charset=UTF-8',
  '.js': 'application/javascript; charset=UTF-8',
  '.json': 'application/json; charset=UTF-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2'
};

function serveStatic(req, res, pathname) {
  const decodedPath = decodeURIComponent(pathname);
  let filePath = path.join(PUBLIC_DIR, decodedPath === '/' ? 'index.html' : decodedPath);
  
  if (!fs.existsSync(filePath)) {
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    return res.end('404 Not Found');
  }

  if (fs.statSync(filePath).isDirectory()) {
    filePath = path.join(filePath, 'index.html');
  }

  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';

  fs.readFile(filePath, (err, content) => {
    if (err) {
      res.writeHead(500, { 'Content-Type': 'text/plain' });
      return res.end('500 Server Error');
    }
    res.writeHead(200, { 'Content-Type': contentType });
    res.end(content);
  });
}

function handleProxy(req, res, parsedUrl) {
  const targetUrlStr = parsedUrl.query.url;
  if (!targetUrlStr) {
    res.writeHead(400, { 'Content-Type': 'text/plain' });
    return res.end('Missing url query parameter');
  }

  let target;
  try {
    target = new URL(targetUrlStr);
  } catch (e) {
    res.writeHead(400, { 'Content-Type': 'text/plain' });
    return res.end('Invalid URL');
  }

  const client = target.protocol === 'https:' ? https : http;

  const reqOptions = {
    hostname: target.hostname,
    port: target.port || (target.protocol === 'https:' ? 443 : 80),
    path: target.pathname + target.search,
    method: 'GET',
    headers: {
      'User-Agent': req.headers['user-agent'] || 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8',
      'Accept-Language': 'en-US,en;q=0.9',
      'Accept-Encoding': 'identity'
    }
  };

  const proxyReq = client.request(reqOptions, (proxyRes) => {
    // Handle redirect
    if ([301, 302, 307, 308].includes(proxyRes.statusCode) && proxyRes.headers.location) {
      let redirectUrl = proxyRes.headers.location;
      if (!redirectUrl.startsWith('http')) {
        redirectUrl = new URL(redirectUrl, target.origin).href;
      }
      res.writeHead(302, { 'Location': '/proxy?url=' + encodeURIComponent(redirectUrl) });
      return res.end();
    }

    const headers = { ...proxyRes.headers };
    // Strip security and hop-by-hop headers that block iframe framing or break HTTP framing
    delete headers['x-frame-options'];
    delete headers['content-security-policy'];
    delete headers['content-security-policy-report-only'];
    delete headers['frame-options'];
    delete headers['transfer-encoding'];
    delete headers['connection'];
    delete headers['keep-alive'];
    delete headers['strict-transport-security'];
    delete headers['link'];
    headers['access-control-allow-origin'] = '*';

    const contentType = (headers['content-type'] || '').toLowerCase();

    // If HTML, inject <base> tag so relative CSS/JS/images load properly from target domain
    if (contentType.includes('text/html')) {
      delete headers['content-length'];
      delete headers['content-encoding']; // we will stream/send uncompressed or let client read chunks

      const chunks = [];
      proxyRes.on('data', chunk => chunks.push(chunk));
      proxyRes.on('end', () => {
        let body = Buffer.concat(chunks).toString('utf8');
        const origin = target.origin;
        const baseDir = origin + target.pathname.replace(/\/[^/]*$/, '/');
        const safePath = (target.pathname || '/') + (target.search || '');
        const isNext = body.includes('/_next/');

        // 1. Rewrite root-relative URLs (/foo), document-relative URLs (style.css, assets/img.png),
        //    and Next.js RSC flight payload /_next/ chunk paths so Turbopack/React chunks & images resolve cleanly
        body = body
          .replace(/(href|src|action|poster)=("|\x27)\/(?!\/)/gi, `$1=$2${origin}/`)
          .replace(/(href|src|action|poster)=("|\x27)(?!https?:|\/\/|data:|blob:|#|mailto:|tel:|javascript:)([^"'\s>]+)/gi, `$1=$2${baseDir}$3`)
          .replace(/(srcSet|imageSrcSet)=("|\x27)\/(?!\/)/gi, `$1=$2${origin}/`)
          .replace(/(\\"|"|\x27)\/_next\//g, `$1${origin}/_next/`)
          .replace(/,\s+\/(?!\/)/g, `, ${origin}/`);

        // 2. For non-Next.js SPAs (Vite, static sites), inject <base> so JS-created relative URLs also resolve
        if (!isNext) {
          const baseTag = `<base href="${baseDir}">`;
          if (body.includes('<head>')) {
            body = body.replace('<head>', '<head>' + baseTag);
          } else if (body.includes('<HEAD>')) {
            body = body.replace('<HEAD>', '<HEAD>' + baseTag);
          } else {
            body = baseTag + body;
          }
        } else {
          // For Next.js App Router + Turbopack:
          // - Define window.TURBOPACK_CHUNK_BASE_PATH BEFORE Turbopack scripts execute so dynamic chunk matching works
          // - Rewrite location.pathname from /proxy to target path before hydration
          // - Hide blocking full-screen splash preloaders for instant portfolio card visibility
          const navFix = `<style>div[role="status"][aria-label*="Loading"],.splash-screen{display:none!important;pointer-events:none!important;}</style><script>window.TURBOPACK_CHUNK_BASE_PATH=${JSON.stringify(origin + '/_next/')};try{if(location.pathname==='/proxy')history.replaceState(null,'',${JSON.stringify(safePath)});}catch(e){}</script>`;
          const firstScriptIdx = body.search(/<script\b/i);
          if (firstScriptIdx !== -1) {
            body = body.slice(0, firstScriptIdx) + navFix + body.slice(firstScriptIdx);
          } else if (body.includes('</head>')) {
            body = body.replace('</head>', navFix + '</head>');
          }
        }

        res.writeHead(proxyRes.statusCode, headers);
        res.end(body);
      });
    } else {
      res.writeHead(proxyRes.statusCode, headers);
      proxyRes.pipe(res);
    }
  });

  proxyReq.on('error', (err) => {
    res.writeHead(502, { 'Content-Type': 'text/plain' });
    res.end('Proxy Error: ' + err.message);
  });

  proxyReq.end();
}

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);
  if (parsedUrl.pathname === '/proxy') {
    handleProxy(req, res, parsedUrl);
  } else {
    serveStatic(req, res, parsedUrl.pathname);
  }
});

server.listen(PORT, () => {
  console.log(`Webcraft Studio server with live preview proxy listening at http://localhost:${PORT}`);
});
