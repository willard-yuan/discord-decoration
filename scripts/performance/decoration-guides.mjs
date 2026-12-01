import { pathToFileURL } from 'node:url';
import fs from 'node:fs';
import assert from 'node:assert/strict';
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE ? pathToFileURL(process.env.PLAYWRIGHT_MODULE).href : 'playwright');
const [before = 'http://127.0.0.1:4195', after = 'http://127.0.0.1:4196'] = process.argv.slice(2);
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const errors = [], snapshots = [];
try {
  for (const origin of [before, after]) {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, locale: 'en-US' });
    await ctx.route('**/*', r => { const u = new URL(r.request().url()); return u.origin !== origin && /^https?:/.test(u.protocol) ? r.abort() : r.continue(); });
    const page = await ctx.newPage(); page.on('pageerror', e => errors.push(e.message));
    await page.goto(origin + '/discord_avatar_decoration/'); await page.locator('#search-bar').waitFor(); await page.waitForTimeout(800);
    const cards = () => page.locator('button[aria-label^="Select "][aria-label$=" decoration"]:visible');
    const names = () => cards().evaluateAll(els => els.map(e => e.getAttribute('aria-label')));
    const result = { all: await names() };
    await page.locator('#search-bar').fill('cat'); await page.waitForTimeout(150); result.search = await names(); assert.ok(result.search.length);
    await page.getByRole('button', { name: 'Animals & Creatures', exact: true }).click(); result.category = await names();
    await page.getByRole('button', { name: 'All', exact: true }).click();
    if (origin === after) { await page.locator('#search-bar').fill(' cat '); assert.deepEqual(await names(), result.search); }
    await cards().first().click(); await page.getByRole('link', { name: 'Use This Decoration → Pick Avatar', exact: true }).waitFor();
    await page.getByRole('link', { name: 'Use This Decoration → Pick Avatar', exact: true }).click(); await page.waitForURL('**/discord_avatar/');
    await page.goto(origin + '/discord_avatar_decoration/'); await page.locator('#search-bar').fill('NO_MATCH_72bc');
    assert.equal(await cards().count(), 0);
    await page.getByRole('button', { name: 'Clear search', exact: true }).click(); assert.deepEqual(await names(), result.all);
    snapshots.push(result); await ctx.close();
  }
  assert.deepEqual(snapshots[1], snapshots[0]); console.log('PASS gallery assets/order, name search, category filter, clear search, preview and pick-avatar navigation');
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, locale: 'en-US' });
  await ctx.route('**/*', r => { const u = new URL(r.request().url()); if (u.origin !== after && !u.hostname.includes('unpkg.com') && /^https?:/.test(u.protocol)) return r.abort(); return r.continue(); });
  const page = await ctx.newPage(); page.on('pageerror', e => errors.push(e.message));
  for (const route of ['/blog/discord-avatar-decorations/', '/how-to-use/']) {
    const requests = []; const onRequest = r => requests.push(r.url()); page.on('request', onRequest);
    await page.goto(after + route); await page.waitForTimeout(600);
    assert.equal(await page.locator('h1').count(), 1);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), route + ': horizontal overflow');
    assert.ok(!requests.some(u => /\.wasm|ffmpeg|processImage/.test(u)), route + ': eager codec');
    const ssr = fs.readFileSync('dist' + route + 'index.html', 'utf8').match(/<meta name="description" content="([^"]+)"/)[1];
    assert.equal(await page.locator('meta[name="description"]').getAttribute('content'), ssr);
    await page.screenshot({ path: '/tmp/guide-' + (route.startsWith('/blog') ? 'free' : 'howto') + '-mobile.png', fullPage: true });
    page.off('request', onRequest);
  }
  await page.locator('a[href="#step4"]').click(); await page.waitForTimeout(200);
  assert.ok(await page.locator('#step4').isVisible());
  await page.locator('.guide-cta').click(); await page.waitForFunction(() => document.querySelector('#decoration')?.getAttribute('src') === '/decorations/cat_ears.png');
  assert.equal(await page.locator('#avatar').getAttribute('src'), '/avatars/wumpus_1.png');
  await page.getByRole('button', { name: 'Save Avatar', exact: true }).click();
  await page.getByRole('button', { name: 'Save Animated GIF', exact: true }).waitFor({ timeout: 180000 });
  const gifEvent = page.waitForEvent('download'); await page.getByRole('button', { name: 'Save Animated GIF', exact: true }).click();
  const gif = await gifEvent; await gif.saveAs('/tmp/guide-pairing.gif'); assert.match(fs.readFileSync('/tmp/guide-pairing.gif').subarray(0, 6).toString(), /^GIF8[79]a$/);
  await page.getByRole('link', { name: 'Extract still image', exact: true }).click();
  await page.getByRole('button', { name: 'Extract Frames', exact: true }).click({ timeout: 180000 });
  await page.getByRole('img', { name: 'Frame 1', exact: true }).waitFor({ timeout: 180000 });
  const pngEvent = page.waitForEvent('download'); await page.getByRole('img', { name: 'Frame 1', exact: true }).click();
  const png = await pngEvent; await png.saveAs('/tmp/guide-pairing.png'); assert.equal(fs.readFileSync('/tmp/guide-pairing.png').subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
  console.log('PASS guide metadata, mobile layout, anchor links, lazy codecs, pairing → actual GIF → actual PNG download');
  await page.setViewportSize({ width: 1440, height: 1000 }); await page.goto(after + '/blog/discord-avatar-decorations/');
  await page.screenshot({ path: '/tmp/guide-free-desktop.png', fullPage: true });
  assert.deepEqual(errors, []); console.log('PASS no browser runtime errors');
} finally { await browser.close(); }
