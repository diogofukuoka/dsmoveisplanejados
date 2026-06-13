import fs from 'fs';
let content = fs.readFileSync('index.html', 'utf-8');

const styleBlock = `
    .glass-panel {
      background-color: rgba(0, 0, 0, 0.4);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      border: 1px solid rgba(255, 255, 255, 0.05);
      box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
    }
`;

if (!content.includes('.glass-panel {')) {
  content = content.replace('</style>', styleBlock + '</style>');
}

// Top banner translucent
content = content.replace('<header class="fixed top-0 left-0 right-0 z-50 px-6 py-4" >', '<header class="fixed top-0 left-0 right-0 z-50 px-6 py-4 bg-[#070707]/80 backdrop-blur-md border-b border-white/5" >');

fs.writeFileSync('index.html', content);
console.log('Fixed styling');
