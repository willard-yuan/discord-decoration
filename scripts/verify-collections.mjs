import fs from 'node:fs';
import assert from 'node:assert/strict';
import { gzipSync } from 'node:zlib';
import { collections, composerUrl } from '../src/pages/decorations/collections.js';
import { decorationsData } from '../src/data/decorations.js';
import { avatarsData } from '../src/data/avatars.js';
const decorationIds = new Map(decorationsData.flatMap(g => g.data.flatMap(c => c.i)).map(i => [i.f,i.n]));
const sitemap = fs.readFileSync('dist/sitemap.xml','utf8');
const images = fs.readFileSync('dist/sitemap-images.xml','utf8');
for (const [slug, c] of Object.entries(collections)) {
  const route = '/decorations/' + slug + '/';
  const html = fs.readFileSync('dist'+route+'index.html','utf8');
  assert.equal((html.match(/<h1\b/g)||[]).length,1);
  assert.ok(html.includes('lang="en"'));
  assert.ok(html.includes('rel="canonical" href="https://discord-decoration.art'+route+'"'));
  assert.ok(sitemap.includes('https://discord-decoration.art'+route));
  assert.ok(images.includes('https://discord-decoration.art'+route));
  assert.ok(!/hreflang="(?!en|x-default)/.test(html));
  const graph=JSON.parse(html.match(/<script[^>]*data-site-schema[^>]*>(.*?)<\/script>/s)[1])['@graph'];
  const list=graph.find(n=>n['@type']==='ItemList');
  assert.equal(list.numberOfItems,c.items.length);
  assert.ok(graph.some(n=>n['@type']==='CollectionPage'));
  assert.equal(new Set(c.items.map(i=>i.id)).size,c.items.length);
  for (const [i,item] of c.items.entries()) {
    assert.equal(decorationIds.get(item.id),item.name);
    assert.ok(avatarsData.some(a=>a.f===item.avatar));
    for(const file of ['mdecorations/'+item.id+'.webp','decorations/'+item.id+'.webp','decorations/'+item.id+'.png','avatars/'+item.avatar,'avatars/'+item.avatar.replace(/\.png$/,'.webp')]) assert.ok(fs.existsSync('public/'+file),file);
    assert.ok(html.includes(`id="${item.id}"`));
    assert.equal(list.itemListElement[i].name,item.name);
    assert.ok(html.includes(composerUrl(item).replaceAll('&','&amp;')));
  }
}
const before=process.argv[2];
if(before){
  for(const file of fs.readdirSync(before,{recursive:true}).filter(f=>f.endsWith('.html'))){
    const old=fs.readFileSync(before+'/'+file,'utf8'),now=fs.readFileSync('dist/'+file,'utf8');
    for(const regex of [/<h1\b[^>]*>.*?<\/h1>/gs,/<img\b[^>]*\bsrc="[^"]+"/g,/<ins\b[^>]*>/g]) assert.deepEqual(now.match(regex),old.match(regex),file);
  }
  const summary=root=>{
    const manifest=JSON.parse(fs.readFileSync(root+'/.vite/manifest.json'));
    return Object.fromEntries(['src/index.jsx','src/pages/page.jsx','src/pages/discord_avatar/page.jsx','src/pages/discord_avatar_decoration/page.jsx'].map(key=>{
      const seen=new Set();function visit(k){if(seen.has(k))return;seen.add(k);for(const dep of manifest[k].imports||[])visit(dep)}visit(key);
      return [key,{requests:seen.size,gzip:[...seen].reduce((n,k)=>n+gzipSync(fs.readFileSync(root+'/'+manifest[k].file)).length,0)}];
    }));
  };
  const old=summary(before),now=summary('dist');
  for(const key of Object.keys(old)){
    assert.ok(now[key].requests<=old[key].requests,key+': extra synchronous JS');
    // Allow a small route/metadata/selection integration budget, not collection data in the entry.
    assert.ok(now[key].gzip-old[key].gzip<2048,key+': integration exceeds 2 KiB gzip');
  }
  console.log(JSON.stringify({before:old,after:now},null,2));
}
console.log('PASS: collection assets, SEO, item lists, composer links, original images/H1/ads and JS budgets');
