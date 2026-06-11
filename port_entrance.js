const fs = require('fs');
const html = fs.readFileSync('d:\\FullStack\\stitch_design\\stitch_the_internet_graveyard\\the_internet_graveyard_entrance_aura_radiant\\code.html', 'utf8');
const mainMatch = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
if (mainMatch) {
  let content = '<main class="flex-1 lg:ml-64 p-lg md:p-xl mt-16 md:mt-0">' + mainMatch[1] + '</main>';
  content = content.replace(/`/g, '\\`').replace(/\$/g, '\\$');
  const jsx = `
export default function EntrancePage() {
  return <div dangerouslySetInnerHTML={{ __html: \`${content}\` }} />;
}
`;
  fs.writeFileSync('d:\\FullStack\\internet-graveyard-project\\src\\app\\page.tsx', jsx.trim() + '\n');
  console.log('Successfully replaced page.tsx with Entrance html');
}
