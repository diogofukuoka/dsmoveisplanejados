import fs from 'fs';

let content = fs.readFileSync('index.html', 'utf-8');
content = content.replace(/style="[^"]*transform:[^"]*"/g, '');
fs.writeFileSync('index.html', content);
console.log('Fixed transforms');
