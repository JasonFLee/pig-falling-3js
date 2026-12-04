const fs = require('fs');
fs.rmSync('dist', { recursive: true, force: true });
fs.cpSync('site', 'dist', { recursive: true });
console.log('static site copied to dist');
