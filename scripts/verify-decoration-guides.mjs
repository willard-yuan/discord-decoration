import fs from 'node:fs';
import assert from 'node:assert/strict';
import { gzipSync } from 'node:zlib';
import { DECORATION_STEPS } from '../src/seo/decoration-guide.js';
import { decorationsData } from '../src/data/decorations.js';
import { avatarsData } from '../src/data/avatars.js';
const read = file => fs.readFileSync(file, 'utf8');
const routes = ['/discord_avatar_decoration/', '/how-to-use/', '/blog/discord-avatar-decorations/'];
const sitemap = read('dist/sitemap.xml');
for (const route of routes) {
  const html = read('dist' + route + 'index.html');
  assert.equal((html.match(/<h1\b/g) || []).length, 1, route);
  const description = html.match(/<meta name="description" content="([^"]+)"/)[1];
  assert.ok(description.length >= 150 && description.length <= 160, `${route}: description length ${description.length}`);
  assert.ok(sitemap.includes('https://discord-decoration.art' + route));
  for (const target of routes.filter(r => r !== route)) assert.ok(html.includes('href="' + target + '"'), `${route}: link to ${target}`);
  assert.ok(!/4,000\+|Customize Your Settings|Adjust Position &amp; Size/.test(html));
}
const howto = read('dist/how-to-use/index.html');
const graph = JSON.parse(howto.match(/<script[^>]*data-site-schema[^>]*>(.*?)<\/script>/s)[1])['@graph'];
const steps = graph.find(n => n['@type'] === 'HowTo').step;
assert.equal(steps.length, 5);
for (const [i, step] of steps.entries()) {
  assert.equal(step.name, DECORATION_STEPS[i].name);
  assert.equal(step.text, DECORATION_STEPS[i].text);
  assert.ok(howto.includes(`id="step${i + 1}"`));
  assert.ok(howto.includes(step.text.replaceAll('&', '&amp;')));
}
const article = read('dist/blog/discord-avatar-decorations/index.html');
const decorationCount = new Set(decorationsData.flatMap(g => g.data.flatMap(c => c.i)).map(i => i.f)).size;
assert.ok(article.includes(`${decorationCount} unique decorations`));
assert.ok(article.includes(`${avatarsData.length} preset avatars`));
for (const id of ['22225719947543', '30593690165783', '13410113109911', '4403147417623']) assert.ok(article.includes('https://support.discord.com/hc/en-us/articles/' + id));
const before = process.argv[2];
if (before) {
  for (const file of fs.readdirSync(before, { recursive: true }).filter(f => f.endsWith('.html'))) {
    const old = read(before + '/' + file), now = read('dist/' + file);
    // Rewritten guides deliberately change their headings and illustrations.
    const rewritten = ['how-to-use/index.html', 'blog/discord-avatar-decorations/index.html'].includes(file);
    const patterns = [/<ins\b[^>]*>/g];
    if (!rewritten) patterns.push(/<h1\b[^>]*>.*?<\/h1>/gs, /<img\b[^>]*\bsrc="[^"]+"/g);
    for (const re of patterns) assert.deepEqual(now.match(re), old.match(re), file);
  }
  const summary = root => {
    const manifest = JSON.parse(read(root + '/.vite/manifest.json'));
    return Object.fromEntries(['src/index.jsx', 'src/pages/page.jsx', 'src/pages/discord_avatar_decoration/page.jsx', 'src/pages/how-to-use/page.jsx', 'src/pages/blog/discord-avatar-decorations/page.jsx'].map(key => {
      const js = new Set(), css = new Set();
      function visit(k) { if (js.has(k)) return; js.add(k); for (const c of manifest[k].css || []) css.add(c); for (const dep of manifest[k].imports || []) visit(dep); }
      visit(key);
      return [key, { requests: js.size, jsGzip: [...js].reduce((n, k) => n + gzipSync(fs.readFileSync(root + '/' + manifest[k].file)).length, 0), cssGzip: [...css].reduce((n, c) => n + gzipSync(fs.readFileSync(root + '/' + c)).length, 0) }];
    }));
  };
  const old = summary(before), now = summary('dist');
  for (const key of ['src/index.jsx', 'src/pages/page.jsx', 'src/pages/discord_avatar_decoration/page.jsx']) {
    assert.ok(now[key].requests <= old[key].requests, key + ': extra synchronous JS');
    assert.ok(now[key].jsGzip - old[key].jsGzip < 2048, key + ': exceeds 2 KiB integration budget');
    assert.ok(now[key].cssGzip <= old[key].cssGzip + 128, key + ': guide styles leaked into existing route');
  }
  console.log(JSON.stringify({ before: old, after: now }, null, 2));
}
console.log('PASS: guide metadata, links, sourced claims, catalog counts, HowTo steps, existing assets/ads and resource budgets');
