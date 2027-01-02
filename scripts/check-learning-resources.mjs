import fs from 'node:fs';
import path from 'node:path';

// Local editorial gate. Network availability and teaching quality need separate review.
const root = 'src/content/docs';
function isSearchResult(url) {
  const { hostname, pathname } = new URL(url);
  // Match search endpoints, preserving legitimate documentation such as developers.google.com/search/docs.
  return (/(^|\.)youtube\.com$/.test(hostname) && pathname === '/results') ||
    (['google.com', 'www.google.com'].includes(hostname) && pathname === '/search');
}
function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const file = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(file) : /\.mdx?$/.test(file) ? [file] : [];
  });
}
let topics = 0, resources = 0, errors = 0;
// The HTML instructions and raw Markdown are equivalent for web and local agents.
const steeringPath = 'public/seek-learning-agent.md';
const steeringPagePath = path.join(root, 'resources/ai-assisted-learning/agent-instructions.md');
const steering = fs.readFileSync(steeringPath, 'utf8').replace(/\r\n/g, '\n');
const steeringPage = fs.readFileSync(steeringPagePath, 'utf8').replace(/\r\n/g, '\n');
const steeringHeading = /^# (.+)\n\n/.exec(steering);
const steeringPageHeader = /^---\ntitle: (.+)\n[\s\S]*?\n---\n\n/.exec(steeringPage);
if (!steeringHeading || !steeringPageHeader || steeringHeading[1] !== steeringPageHeader[1] ||
    steering.slice(steeringHeading[0].length).trim() !== steeringPage.slice(steeringPageHeader[0].length).trim()) {
  console.error('Learning-agent instructions differ between the Markdown file and the web page.');
  errors++;
}
const videoGaps = [];
const tracks = new Set();
for (const file of walk(root)) {
  const source = fs.readFileSync(file, 'utf8');
  if (!/^## What to know\s*$/m.test(source) || !/^## Learn\s*$/m.test(source)) continue;
  const learn = source.split(/^## Learn\s*$/m)[1].split(/^## /m)[0];
  const urls = [...learn.matchAll(/\]\((https?:\/\/[^)\s]+)\)/g)].map(match => match[1]);
  const normalized = urls.map(url => {
    const parsed = new URL(url);
    parsed.hash = '';
    for (const key of [...parsed.searchParams.keys()]) if (key.startsWith('utm_')) parsed.searchParams.delete(key);
    return parsed.href.replace(/\/$/, '');
  });
  const unique = new Set(normalized);
  const videoIds = new Set([...unique].flatMap(url => {
    const parsed = new URL(url);
    if (/(^|\.)youtube\.com$/.test(parsed.hostname) && parsed.pathname === '/watch') return parsed.searchParams.get('v') || [];
    if (parsed.hostname === 'youtu.be') return parsed.pathname.slice(1);
    return [];
  }));
  const videos = videoIds.size;
  topics++; resources += unique.size; tracks.add(path.dirname(file));
  if (unique.size < 8) { console.error(`${file}: ${unique.size} distinct resources; require at least 8`); errors++; }
  if (unique.size !== urls.length) { console.error(`${file}: repeated resource URL`); errors++; }
  if (urls.some(isSearchResult)) { console.error(`${file}: search result is not a direct resource`); errors++; }
  if (videos < 2) { videoGaps.push(`${file}: ${videos}`); errors++; }
}
for (const track of tracks) {
  const overview = `${track}.md`;
  if (!fs.existsSync(overview) || !/^## .*Books|^## .*books/m.test(fs.readFileSync(overview, 'utf8'))) {
    console.error(`${overview}: missing books section`); errors++;
  }
}
console.log(`${topics} topics across ${tracks.size} tracks; ${resources} distinct topic resource placements; ${errors} errors.`);
if (videoGaps.length) console.error(`Topics with fewer than two direct YouTube videos (${videoGaps.length}):\n${videoGaps.join('\n')}`);
if (errors) process.exitCode = 1;
