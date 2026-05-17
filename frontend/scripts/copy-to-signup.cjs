const fs = require('fs');
const path = require('path');

const src = path.resolve(__dirname, '..', 'public', 'assets', 'login-bg.png');
const destDir = path.resolve(__dirname, '..', 'public', 'assets');
const dest = path.join(destDir, 'signup-bg.png');

try {
  if (!fs.existsSync(src)) throw new Error(`Source not found: ${src}`);
  if (!fs.existsSync(destDir)) fs.mkdirSync(destDir, { recursive: true });
  fs.copyFileSync(src, dest);
  console.log('Copied', src, 'to', dest);
} catch (err) {
  console.error('Error copying file:', err.message);
  process.exit(1);
}
