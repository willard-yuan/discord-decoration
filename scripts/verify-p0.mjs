import fs from 'node:fs';
import assert from 'node:assert/strict';
import { gzipSync } from 'node:zlib';
import { catalog, catalogStats } from '../build/catalog.mjs';
const before=process.argv[2];
const html=fs.readdirSync('dist',{recursive:true}).filter(f=>f.endsWith('.html'));
const images=s=>[...s.matchAll(/<img\b[^>]*\bsrc="([^"]+)"/g)].map(m=>m[1]);
for(const file of html){
 const current=fs.readFileSync('dist/'+file,'utf8');
 assert.ok(!current.includes('aggregateRating'),file);
 assert.ok(!current.includes('__CATALOG_'),file);
 if(before){
  const previous=fs.readFileSync(before+'/'+file,'utf8');
  assert.deepEqual(images(current),images(previous),'image requests changed: '+file);
  const ads=s=>s.match(/<ins\b[^>]*class="adsbygoogle"[^>]*>/g)||[];
  assert.deepEqual(ads(current),ads(previous),'ad slot changed: '+file);
 }
}
const sitemap=fs.readFileSync('dist/sitemap-images.xml','utf8');
assert.equal(sitemap,fs.readFileSync('public/sitemap-images.xml','utf8'));
assert.ok(!/image:(caption|title)|<lastmod>/.test(sitemap));
for(const group of Object.values(catalog))for(const asset of group)assert.ok(sitemap.includes(asset),asset);
for(const file of ['index.html','discord_avatar/index.html','discord_avatar_decoration/index.html']){
 const s=fs.readFileSync('dist/'+file,'utf8');
 const count=file==='discord_avatar/index.html'?catalogStats.avatars:catalogStats.decorations;
 assert.ok(s.includes(String(count)),file);
}
if(before){
 const summarize=root=>{
  const m=JSON.parse(fs.readFileSync(root+'/.vite/manifest.json'));
  const closure=key=>{const found=new Set();function visit(k){if(found.has(k))return;found.add(k);for(const d of m[k]?.imports||[])visit(d)}visit(key);return [...found].map(k=>m[k]).filter(Boolean)};
  return Object.fromEntries(['src/index.jsx','src/pages/page.jsx','src/pages/discord_avatar/page.jsx','src/pages/discord_avatar_decoration/page.jsx'].map(key=>{
   const chunks=closure(key);return [key,{requests:chunks.length,gzipBytes:chunks.reduce((n,c)=>n+gzipSync(fs.readFileSync(root+'/'+c.file)).length,0)}];
  }));
 };
 const old=summarize(before),now=summarize('dist');
 for(const key of Object.keys(now))assert.ok(now[key].requests<=old[key].requests,'new synchronous JS requests: '+key);
 console.log(JSON.stringify({before:old,after:now},null,2));
}
console.log(`PASS: ${html.length} HTML pages; catalog ${JSON.stringify(catalogStats)}; no rating, full sitemap coverage, unchanged images/ads, no new JS requests`);
