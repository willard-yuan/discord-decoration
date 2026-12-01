import { pathToFileURL } from 'node:url';
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE ? pathToFileURL(process.env.PLAYWRIGHT_MODULE).href : 'playwright');
import assert from 'node:assert/strict';
import fs from 'node:fs';
const browser = await chromium.launch({channel:'chrome',headless:true});
const errors=[]; const origin=process.argv[2] || 'http://127.0.0.1:4194';
try {
const ctx=await browser.newContext({viewport:{width:390,height:844},locale:'en-US'});
await ctx.route('**/*',r=>{const u=new URL(r.request().url());if(u.origin!==origin && !u.hostname.includes('unpkg.com') && /^https?:/.test(u.protocol))return r.abort();return r.continue()});
const page=await ctx.newPage(); page.on('pageerror',e=>errors.push(e.message));
for(const slug of ['ideas','cat-ears','cute']){
 const requests=[];page.on('request',r=>requests.push(r.url()));
 await page.goto(origin+'/decorations/'+slug+'/');await page.locator('.collection-card').last().waitFor();await page.waitForTimeout(700);
 assert.equal(await page.locator('.collection-card').count(),12);
 assert.equal(await page.locator('h1').count(),1);
 assert.equal(await page.locator('html').getAttribute('lang'),'en');
 assert.ok(!requests.some(u=>/ffmpeg|\.wasm|processImage/.test(u)),'eager codec');
 assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true);
 await page.screenshot({path:'/tmp/collection-'+slug+'-mobile.png',fullPage:true});
 await page.getByRole('button',{name:/Preview animation:/}).first().click();
 await page.waitForFunction(()=>document.querySelector('.collection-frame').src.includes('/decorations/'));
 await page.getByRole('button',{name:/Preview animation:/}).first().click();
 const href=await page.locator('.collection-use').first().getAttribute('href');const params=new URL(href,origin).searchParams;
 await page.locator('.collection-use').first().click();await page.waitForFunction(id=>document.querySelector('#decoration')?.getAttribute('src')==='/decorations/'+id+'.png',params.get('decoration'));
 assert.equal(await page.locator('#avatar').getAttribute('src'),'/avatars/'+params.get('avatar'));
 await page.reload();await page.waitForFunction(id=>document.querySelector('#decoration')?.getAttribute('src')==='/decorations/'+id+'.png',params.get('decoration'));
 console.log('PASS',slug,'SSR, layout, preview, lazy codecs, selection, reload');
}
await page.goto(origin+'/decorations/cute/');await page.locator('.collection-use').first().click();
await page.waitForFunction(()=>document.querySelector('#decoration')?.getAttribute('src')==='/decorations/berry_bunny.png');
await page.getByRole('button',{name:'Save Avatar',exact:true}).click();
await page.getByRole('button',{name:'Save Animated GIF',exact:true}).waitFor({timeout:180000});
const download=page.waitForEvent('download');await page.getByRole('button',{name:'Save Animated GIF',exact:true}).click();
const file=await download;await file.saveAs('/tmp/collection-composed.gif');
assert.match(fs.readFileSync('/tmp/collection-composed.gif').subarray(0,6).toString(),/^GIF8[79]a$/);
console.log('PASS actual composed GIF download',fs.statSync('/tmp/collection-composed.gif').size);
// A personal upload must replace the example avatar without losing the frame.
await page.goto(origin+'/?decoration=cat_ears&avatar=wumpus_1.png#profile-preview');
await page.waitForFunction(()=>document.querySelector('#decoration')?.getAttribute('src')==='/decorations/cat_ears.png');
await page.locator('#upload-avatar').first().setInputFiles('public/avatars/wumpus_2.png');
await page.waitForFunction(()=>document.querySelector('#avatar')?.getAttribute('src')?.startsWith('data:'),{},{timeout:120000});
assert.equal(await page.locator('#decoration').getAttribute('src'),'/decorations/cat_ears.png');
await page.getByRole('button',{name:'Save Avatar',exact:true}).click();
await page.getByRole('button',{name:'Save Animated GIF',exact:true}).waitFor({timeout:180000});
console.log('PASS uploaded avatar keeps selected decoration and composes successfully');

await page.goto(origin+'/?decoration=../../bad&avatar=https://example.com/x');await page.locator('#decoration-search-bar').waitFor();
assert.equal(await page.locator('#decoration').getAttribute('src'),'/decorations/treat_ghost.png');
assert.deepEqual(errors,[]);console.log('PASS invalid IDs rejected, no runtime errors');
await page.setViewportSize({width:1440,height:1000});await page.goto(origin+'/decorations/ideas/');await page.screenshot({path:'/tmp/collection-ideas-desktop.png',fullPage:true});
} finally {await browser.close()}
