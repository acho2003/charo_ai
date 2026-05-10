const fs = require('fs');
const path = require('path');

const distDir = path.join(__dirname, 'dist', 'assets');
if (!fs.existsSync(distDir)) {
  console.log("No dist dir");
  return;
}
const files = fs.readdirSync(distDir).filter(f => f.endsWith('.js'));

for (const file of files) {
    const filePath = path.join(distDir, file);
    const content = fs.readFileSync(filePath, 'utf8');
    const regex = /.{0,40}fetch\s*=[^=].{0,40}/g;
    let match;
    while ((match = regex.exec(content)) !== null) {
        console.log(`[${file}] MATCH: ${match[0]}`);
    }
}
