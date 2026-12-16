import fs from 'node:fs';
import path from 'node:path';

// Check the generated HTML, not just Markdown, so a stale Astro content
// cache (or a rendering regression) cannot silently reach GitHub Pages.
const root = 'src/content/docs';
const files = fs.readdirSync(root, { recursive: true, withFileTypes: true })
  .filter(entry => entry.isFile() && /\.mdx?$/.test(entry.name))
  .map(entry => path.join(entry.parentPath, entry.name));

let topics = 0;
const errors = [];
for (const file of files) {
  const relative = path.relative(root, file);
  if (relative.split(path.sep).length !== 3) continue;
  if (!/^## Depth and priority\s*$/m.test(fs.readFileSync(file, 'utf8'))) continue;
  topics++;
  const page = path.join('dist', relative.replace(/\.mdx?$/, ''), 'index.html');
  if (!fs.existsSync(page)) {
    errors.push(`${file}: missing generated page`);
    continue;
  }
  const html = fs.readFileSync(page, 'utf8');
  const header = /<\/h1>\s*<section\b[^>]*\bid="depth-and-priority"[^>]*>([\s\S]*?)<\/section>/.exec(html);
  if (!header || !['badge-depth', 'badge-priority', 'topic-prerequisites'].every(name => header[1].includes(name))) {
    errors.push(`${file}: missing depth, priority, or prerequisites immediately below the title`);
  }
  if ((html.match(/\bid="depth-and-priority"/g) ?? []).length !== 1 ||
      /<p\b[^>]*\bdata-topic-meta\b|href="#depth-and-priority"/.test(html)) {
    errors.push(`${file}: duplicate or stale depth and priority section or table-of-contents entry`);
  }
}

if (!topics) errors.push('No topic pages found; check the content directory.');
for (const error of errors) console.error(error);
console.log(`${topics} topic headers checked; ${errors.length} errors.`);
if (errors.length) process.exitCode = 1;
