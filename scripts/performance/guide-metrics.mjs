// Scripted mobile comparison, not a substitute for real-user Core Web Vitals.
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE ? pathToFileURL(process.env.PLAYWRIGHT_MODULE).href : 'playwright');
const [before = 'http://127.0.0.1:4195', after = 'http://127.0.0.1:4196', output = '/tmp/gallery-guide-metrics.json', runs = '2'] = process.argv.slice(2);
const vitals = fs.readFileSync('node_modules/web-vitals/dist/web-vitals.attribution.iife.js', 'utf8');
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const results = process.env.RESUME && fs.existsSync(output) ? JSON.parse(fs.readFileSync(output, 'utf8')).results : [];
try {
  for (let run = 1; run <= Number(runs); run++) for (const route of ['/', '/discord_avatar_decoration/', '/how-to-use/', '/blog/discord-avatar-decorations/']) for (const origin of (run % 2 ? [before, after] : [after, before])) {
    if (results.some(r => r.run === run && r.route === route && r.variant === (origin === before ? 'before' : 'after'))) continue;
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, locale: 'en-US' });
    await ctx.route('**/*', r => new URL(r.request().url()).origin !== origin ? r.abort() : r.continue());
    await ctx.addInitScript({ content: vitals + ';window.__metrics={};for(const n of ["LCP","CLS","INP"])webVitals["on"+n](m=>window.__metrics[n]=m.value,{reportAllChanges:true});' });
    const page = await ctx.newPage(), errors = []; page.on('pageerror', e => errors.push(e.message));
    const cdp = await ctx.newCDPSession(page); await cdp.send('Network.enable');
    await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: 200000, uploadThroughput: 93750 });
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
    await page.goto(origin + route, { waitUntil: 'load', timeout: 90000 }); await page.waitForTimeout(2000);
    if (route === '/' || route.includes('discord_avatar_decoration')) {
      const input = page.locator(route === '/' ? '#decoration-search-bar' : '#search-bar'); await input.scrollIntoViewIfNeeded(); await input.pressSequentially('cat', { delay: 100 });
    } else {
      const menu = page.getByRole('button', { name: 'Toggle navigation menu' }); await menu.tap(); await page.waitForTimeout(200); await menu.press('Enter');
    }
    await page.waitForTimeout(500);
    const data = await page.evaluate(() => ({ ...window.__metrics, resources: performance.getEntriesByType('resource').filter(r => /script|link/.test(r.initiatorType)).map(r => ({ name: new URL(r.name).pathname, bytes: r.encodedBodySize })) }));
    results.push({ variant: origin === before ? 'before' : 'after', route, run, ...data, errors });
    fs.writeFileSync(output, JSON.stringify({ conditions: { viewport: '390×844', cpuSlowdown: 4, downloadMbps: 1.6, latencyMs: 150, thirdParties: 'blocked; no live ad fill', metric: 'scripted lab sessions, not field P75' }, results }, null, 2));
    console.log(JSON.stringify({ ...results.at(-1), resources: undefined })); await ctx.close();
  }
} finally { await browser.close(); }
