const fs = require('fs');
const path = require('path');

const distDir = path.join(__dirname, 'dist', 'assets');
const files = fs.readdirSync(distDir).filter(f => f.endsWith('.js'));

for (const file of files) {
    const filePath = path.join(distDir, file);
    const content = fs.readFileSync(filePath, 'utf8');
    
    // Find all occurrences of "fetch" and show context
    const regex = /.{0,60}fetch.{0,60}/g;
    let match;
    console.log(`--- Results for ${file} ---`);
    let count = 0;
    while ((match = regex.exec(content)) !== null) {
        console.log(`MATCH ${++count}: ${match[0]}`);
    }
}
