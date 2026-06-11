const fs = require('fs');
const path = require('path');

const srcDir = 'd:\\FullStack\\stitch_design\\stitch_the_internet_graveyard';
const destDir = 'd:\\FullStack\\internet-graveyard-project\\src\\app';

const pagesToPort = {
  'archive': 'the_internet_graveyard_archive_aura_radiant',
  'timeline': 'the_internet_graveyard_timeline_aura_radiant',
  'rituals': 'the_internet_graveyard_obituary_ritual_aura_radiant',
  'admin': 'the_internet_graveyard_admin_terminal_aura_radiant'
};

for (const [route, folder] of Object.entries(pagesToPort)) {
  const htmlPath = path.join(srcDir, folder, 'code.html');
  if (fs.existsSync(htmlPath)) {
    const html = fs.readFileSync(htmlPath, 'utf8');
    
    const mainMatch = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
    let content = '';
    if (mainMatch) {
      if (route === 'admin') {
         // Admin terminal might not have a typical layout, just take it
         content = '<main class="pt-24 min-h-screen px-lg max-w-7xl mx-auto">' + mainMatch[1] + '</main>';
      } else {
         content = '<main class="pt-24 min-h-screen">' + mainMatch[1] + '</main>';
      }
    } else {
       // if no main, take body
       const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
       if (bodyMatch) {
         content = bodyMatch[1].replace(/<nav[\s\S]*?<\/nav>/i, ''); // Strip nav
         content = content.replace(/<header[\s\S]*?<\/header>/i, ''); // Strip header
       }
    }

    content = content.replace(/`/g, '\\`').replace(/\$/g, '\\$');

    const componentCode = `
export default function ${route.charAt(0).toUpperCase() + route.slice(1)}Page() {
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
