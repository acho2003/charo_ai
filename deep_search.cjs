const fs = require('fs');
const path = require('path');

function findInDir(dir, pattern) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const fullPath = path.join(dir, file);
        if (fs.lstatSync(fullPath).isDirectory()) {
            if (file === 'node_modules' && dir !== __dirname) continue;
            if (file === '.git' || file === 'dist') continue;
            findInDir(fullPath, pattern);
        } else if (file.endsWith('.js') || file.endsWith('.mjs') || file.endsWith('.ts')) {
            const content = fs.readFileSync(fullPath, 'utf8');
            if (content.includes(pattern)) {
                console.log(`FOUND "${pattern}" in ${fullPath}`);
                const idx = content.indexOf(pattern);
                console.log(content.substring(Math.max(0, idx - 50), idx + 50));
            }
        }
    }
}

console.log("Searching for .fetch =");
findInDir(__dirname, '.fetch =');
console.log("Searching for fetch =");
findInDir(__dirname, 'fetch =');
console.log("Searching for self.fetch =");
findInDir(__dirname, 'self.fetch =');
console.log("Searching for global.fetch =");
findInDir(__dirname, 'global.fetch =');
console.log("Searching for window['fetch'] =");
findInDir(__dirname, "window['fetch'] =");
console.log("Searching for window[\"fetch\"] =");
findInDir(__dirname, 'window["fetch"] =');
console.log("Searching for window.fetch=");
findInDir(__dirname, 'window.fetch=');
console.log("Searching for .fetch=");
findInDir(__dirname, '.fetch=');
console.log("Searching for .fetch =");
findInDir(__dirname, '.fetch =');
