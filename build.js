const fs = require('fs');
const path = require('path');

console.log('🚀 Starting AWARE ET Production Build...\n');

const distDir = path.join(__dirname, 'dist');

// Remove existing dist directory
if (fs.existsSync(distDir)) {
  fs.rmSync(distDir, { recursive: true, force: true });
}
fs.mkdirSync(distDir, { recursive: true });

const assetsToCopy = [
  'index.html',
  'index.css',
  'app.js',
  'translations.js',
  'chatbot.js',
  'sw.js',
  'manifest.json',
  'icon.svg'
];

let totalSize = 0;

assetsToCopy.forEach((file) => {
  const srcPath = path.join(__dirname, file);
  const destPath = path.join(distDir, file);

  if (!fs.existsSync(srcPath)) {
    console.error(`❌ Missing asset: ${file}`);
    process.exit(1);
  }

  let content = fs.readFileSync(srcPath);

  // If service worker, update cache version with build timestamp
  if (file === 'sw.js') {
    const swContent = content.toString('utf-8');
    const updatedSw = swContent.replace(
      /const CACHE_NAME = ['"][^'"]+['"];/,
      `const CACHE_NAME = 'aware-et-cache-${Date.now()}';`
    );
    content = Buffer.from(updatedSw, 'utf-8');
  }

  fs.writeFileSync(destPath, content);
  const stats = fs.statSync(destPath);
  totalSize += stats.size;
  console.log(`  ✓ Built ${file.padEnd(20)} (${(stats.size / 1024).toFixed(2)} KB)`);
});

// Also create a standalone production runner in dist
const prodServerScript = `const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 8080;
const PUBLIC_DIR = __dirname;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.ico': 'image/x-icon'
};

http.createServer((req, res) => {
  let safePath = path.normalize(decodeURI(req.url.split('?')[0])).replace(/^(\\.\\.[\\/\\\\])+/, '');
  if (safePath === '/' || safePath === '\\\\') safePath = '/index.html';
  let filePath = path.join(PUBLIC_DIR, safePath);

  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) filePath = path.join(PUBLIC_DIR, 'index.html');
    const ext = path.extname(filePath).toLowerCase();
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';
    fs.readFile(filePath, (rErr, content) => {
      if (rErr) {
        res.writeHead(500);
        return res.end('Server error');
      }
      res.writeHead(200, { 'Content-Type': contentType, 'Cache-Control': 'public, max-age=3600' });
      res.end(content);
    });
  });
}).listen(PORT, () => {
  console.log('Production server listening on http://localhost:' + PORT);
});
`;

fs.writeFileSync(path.join(distDir, 'server.js'), prodServerScript);
console.log(`  ✓ Built server.js            (${(Buffer.byteLength(prodServerScript) / 1024).toFixed(2)} KB)`);

console.log(`\n✨ Build completed successfully!`);
console.log(`📦 Output directory: ${distDir}`);
console.log(`📊 Total distribution size: ${(totalSize / 1024).toFixed(2)} KB\n`);
