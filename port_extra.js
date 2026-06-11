const fs = require('fs');
const path = require('path');

const srcDir = 'd:\\FullStack\\stitch_design\\stitch_the_internet_graveyard';
const destDir = 'd:\\FullStack\\internet-graveyard-project\\src\\app';

const pagesToPort = {
  'relics': 'the_internet_graveyard_hardware_relics_aura_radiant',
  'archive/vine': 'the_internet_graveyard_memorial_vine'
};

for (const [route, folder] of Object.entries(pagesToPort)) {
  const htmlPath = path.join(srcDir, folder, 'code.html');
  if (fs.existsSync(htmlPath)) {
    const html = fs.readFileSync(htmlPath, 'utf8');
    
    let mainMatch = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
    let content = '';
    if (mainMatch) {
       content = '<main class="pt-24 min-h-screen px-lg max-w-7xl mx-auto">' + mainMatch[1] + '</main>';
    }

    content = content.replace(/`/g, '\\`').replace(/\$/g, '\\$');

    const componentCode = `
export default function PortedPage() {
  return <div dangerouslySetInnerHTML={{ __html: \`${content}\` }} />;
}
`;

    const routeDir = path.join(destDir, route);
    if (!fs.existsSync(routeDir)) {
      fs.mkdirSync(routeDir, { recursive: true });
    }
    
    fs.writeFileSync(path.join(routeDir, 'page.tsx'), componentCode.trim() + '\\n');
    console.log(`Ported ${folder} to /${route}`);
  } else {
    console.log(`Skipped ${folder}: code.html not found`);
  }
}
