import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { catalog } from './catalog.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const dist = path.join(root, 'dist');
const origin = (process.env.VITE_SITE_URL || 'https://discord-decoration.art').replace(/\/$/, '');
const escape = value => value.replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[ch]));
const decode = value => value.replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"');
const pages = new Map();
const missing = new Set();
for (const file of fs.readdirSync(dist, { recursive: true }).filter(f => f.endsWith('.html')).sort()) {
  const html = fs.readFileSync(path.join(dist, file), 'utf8');
  // One English owner page per route; translations reuse the same image assets.
  if (!/<html\b[^>]*\blang="en"/.test(html) || /name="robots"[^>]*content="[^"]*noindex/.test(html)) continue;
  const page = html.match(/<link\b[^>]*rel="canonical"[^>]*href="([^"]+)"/)?.[1];
  if (!page) continue;
  const images = new Set();
  for (const match of html.matchAll(/<img\b[^>]*\bsrc="([^"]+)"/g)) {
    const source = decode(match[1]);
    if (/^(data:|blob:)/.test(source)) continue;
    const url = new URL(source, page);
    if (!['http:', 'https:'].includes(url.protocol)) continue;
    if (url.origin === new URL(origin).origin) {
      const asset = path.resolve(dist, '.' + decodeURIComponent(url.pathname));
      if (!asset.startsWith(dist + path.sep) || !fs.existsSync(asset) || !fs.statSync(asset).isFile()) { missing.add(url.href); continue; }
    }
    images.add(url.href);
  }
  if (images.size > 1000) throw new Error('Image sitemap limit exceeded: ' + page);
  if (images.size) pages.set(decode(page), [...images].sort());
}
// Do not invent landing pages for unused files. Check the actual catalog against
// the images in its real gallery pages, including any future catalog additions.
for (const [kind, route] of [['avatars','discord_avatar'],['decorations','discord_avatar_decoration']]) {
  const published = new Set(pages.get(`${origin}/${route}/`) || []);
  for (const asset of catalog[kind]) {
    if (!published.has(origin + asset)) throw new Error('Catalog image absent from gallery HTML: ' + asset);
  }
}
const xml = '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n' +
  [...pages].map(([page,images]) => `  <url>\n    <loc>${escape(page)}</loc>\n${images.map(image=>`    <image:image><image:loc>${escape(image)}</image:loc></image:image>`).join('\n')}\n  </url>`).join('\n') + '\n</urlset>\n';
for (const folder of ['dist','public']) fs.writeFileSync(path.join(root, folder, 'sitemap-images.xml'), xml);
console.log(`[image-sitemap] ${pages.size} pages, ${new Set([...pages.values()].flat()).size} distinct image URLs; full catalog covered`);
if (missing.size) console.warn(`[image-sitemap] Skipped ${missing.size} existing image references without local files:`, [...missing]);
