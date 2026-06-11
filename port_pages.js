const fs = require('fs');
const path = require('path');

const srcDir = 'd:\\FullStack\\stitch_design\\stitch_the_internet_graveyard';
const destDir = 'd:\\FullStack\\internet-graveyard-project\\src\\app';

const pagesToPort = {
  'developer-portal': 'the_internet_graveyard_developer_portal_aura_radiant',
  'community-tributes': 'the_internet_graveyard_community_tributes_aura_radiant',
  'lost-media-hunt': 'the_internet_graveyard_lost_media_hunt_aura_radiant',
  'chamber-of-shadows': 'the_internet_graveyard_chamber_of_shadows_aura_radiant',
  'api-vault': 'the_internet_graveyard_api_vault_aura_radiant',
  'eulogy-editor': 'the_internet_graveyard_eulogy_editor_aura_radiant',
  'contact': 'the_internet_graveyard_contact_page_aura_radiant',
  'legal': 'the_internet_graveyard_legal_archive_aura_radiant',
  'system-health': 'the_internet_graveyard_system_health_aura_radiant',
  'system-logs': 'the_internet_graveyard_system_logs_aura_radiant',
  'submission-guide': 'the_internet_graveyard_submission_guide_aura_radiant'
};

for (const [route, folder] of Object.entries(pagesToPort)) {
  const htmlPath = path.join(srcDir, folder, 'code.html');
  if (fs.existsSync(htmlPath)) {
    const html = fs.readFileSync(htmlPath, 'utf8');
    
    // Extract everything between <body> and </body>
    const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
    let content = '';
    if (bodyMatch) {
      content = bodyMatch[1];
      
      // Remove the nav and footer since we have layout.tsx? 
      // Actually, for these raw ports, let's keep them or just inject the main.
      // Let's just extract <main>
      const mainMatch = content.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
      if (mainMatch) {
        content = '<main class="pt-32 pb-xl px-lg lg:ml-64 max-w-screen-2xl mx-auto">' + mainMatch[1] + '</main>';
      } else {
        // Remove script tags
        content = content.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '');
      }
    } else {
      content = '<div>No content found</div>';
    }

    // Escape backticks and dollars
    content = content.replace(/`/g, '\\`').replace(/\$/g, '\\$');

    const componentCode = `
export default function ${route.replace(/-/g, '')}Page() {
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
