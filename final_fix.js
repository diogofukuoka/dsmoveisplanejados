import fs from 'fs';
let content = fs.readFileSync('index.html', 'utf-8');

// The grep might not have caught it if it was opacity:0 with no spaces or opacity: 0;
content = content.replace(/opacity:\s*0\s*;?/g, '');
// And make sure I remove any leftover transform from framer motion
content = content.replace(/transform:\s*[^"]*;?/g, '');

fs.writeFileSync('index.html', content);
