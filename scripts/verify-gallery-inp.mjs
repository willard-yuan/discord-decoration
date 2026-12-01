import fs from 'node:fs';
import assert from 'node:assert/strict';
import { gzipSync } from 'node:zlib';
const before = process.argv[2] || '/tmp/discord-inp-before';
const read = file => fs.readFileSync(file, 'utf8');
for (const file of fs.readdirSync(before, { recursive: true }).filter(f => f.endsWith('.html'))) {
  const old = read(before + '/' + file), now = read('dist/' + file);
  for (const pattern of [/<h1\b[^>]*>.*?<\/h1>/gs, /<img\b[^>]*\bsrc="[^"]+"/g, /<ins\b[^>]*>/g, /<link[^>]*rel="canonical"[^>]*>/g]) assert.deepEqual(now.match(pattern), old.match(pattern), file);
}
for (const file of ['sitemap.xml', 'sitemap-images.xml']) assert.equal(read('dist/' + file), read(before + '/' + file));
const summary = root => {
  const manifest = JSON.parse(read(root + '/.vite/manifest.json'));
  return Object.fromEntries(['src/pages/page.jsx', 'src/pages/discord_avatar_decoration/page.jsx'].map(key => {
    const js = new Set(), css = new Set();
    function visit(k) { if (js.has(k)) return; js.add(k); for (const c of manifest[k].css || []) css.add(c); for (const dep of manifest[k].imports || []) visit(dep); }
    visit(key);
    return [key, { jsRequests: js.size, jsGzip: [...js].reduce((n, k) => n + gzipSync(fs.readFileSync(root + '/' + manifest[k].file)).length, 0), cssGzip: [...css].reduce((n, c) => n + gzipSync(fs.readFileSync(root + '/' + c)).length, 0), styles: [...css] }];
  }));
};
const old = summary(before), now = summary('dist');
for (const key of Object.keys(old)) {
  assert.equal(now[key].jsRequests, old[key].jsRequests);
  assert.ok(now[key].jsGzip - old[key].jsGzip < 1024, key + ': JS budget');
  assert.ok(now[key].cssGzip - old[key].cssGzip < 1024, key + ': CSS budget');
}
assert.deepEqual(now['src/pages/page.jsx'].styles, old['src/pages/page.jsx'].styles, 'gallery styles must not load on home');
console.log(JSON.stringify({ before: old, after: now }, null, 2));
console.log('PASS: all existing headings/images/ads/canonicals/sitemaps; no new JS requests; isolated gallery CSS and <1 KiB JS/CSS budgets');
