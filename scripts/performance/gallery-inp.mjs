// Usage: PLAYWRIGHT_MODULE=... node scripts/performance/gallery-inp.mjs URL OUTPUT_JSON [runs]
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE ? pathToFileURL(process.env.PLAYWRIGHT_MODULE).href : 'playwright');
const [origin = 'http://127.0.0.1:4201', output = '/tmp/gallery-inp-before.json', runs = '1'] = process.argv.slice(2);
const vitals = fs.readFileSync('node_modules/web-vitals/dist/web-vitals.attribution.iife.js', 'utf8');
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const results = [];
try {
  for (let run = 1; run <= Number(runs); run++) {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, locale: 'en-US' });
    await ctx.route('**/*', r => new URL(r.request().url()).origin === origin ? r.continue() : r.abort());
    await ctx.addInitScript({ content: vitals + `;window.__metrics={};window.__events=[];window.__loaf=[];
      for(const n of ['LCP','CLS','INP'])webVitals['on'+n](m=>{const a=m.attribution||{};window.__metrics[n]={value:m.value,input:a.inputDelay,processing:a.processingDuration,presentation:a.presentationDelay,styleLayout:a.totalStyleAndLayoutDuration,scripts:a.totalScriptDuration,target:a.interactionTarget};},{reportAllChanges:true});
      new PerformanceObserver(l=>window.__events.push(...l.getEntries().filter(e=>e.interactionId).map(e=>({name:e.name,start:e.startTime,duration:e.duration,input:e.processingStart-e.startTime,processing:e.processingEnd-e.processingStart})))).observe({type:'event',durationThreshold:16,buffered:true});
      if(PerformanceObserver.supportedEntryTypes.includes('long-animation-frame'))new PerformanceObserver(l=>window.__loaf.push(...l.getEntries().map(e=>({start:e.startTime,duration:e.duration,render:e.renderStart,layoutStart:e.styleAndLayoutStart,scripts:e.scripts.map(s=>({duration:s.duration,forced:s.forcedStyleAndLayoutDuration,source:s.sourceURL,fn:s.sourceFunctionName}))})))).observe({type:'long-animation-frame',buffered:true});` });
    const page = await ctx.newPage(), errors = []; page.on('pageerror', e => errors.push(e.message));
    const cdp = await ctx.newCDPSession(page); await cdp.send('Network.enable'); await cdp.send('Performance.enable');
    await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: 200000, uploadThroughput: 93750 });
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
    await page.goto(origin + '/discord_avatar_decoration/', { waitUntil: 'load', timeout: 90000 }); await page.waitForTimeout(2000);
    const input = page.locator('#search-bar'); await input.scrollIntoViewIfNeeded(); await page.waitForTimeout(300);
    const steps = [];
    async function step(name, action) {
      const start = await page.evaluate(() => performance.now());
      const before = Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map(m => [m.name, m.value]));
      await action(); await page.waitForTimeout(1000);
      const after = Object.fromEntries((await cdp.send('Performance.getMetrics')).metrics.map(m => [m.name, m.value]));
      const data = await page.evaluate(s => ({ query: document.querySelector('#search-bar').value, metrics: structuredClone(window.__metrics), events: window.__events.filter(e => e.start >= s), frames: window.__loaf.filter(e => e.start >= s), count: [...document.querySelectorAll('button[aria-label^="Select "][aria-label$=" decoration"]')].filter(e => !e.closest('[hidden]')).length }), start);
      const row = { name, ...data, time: Object.fromEntries(['ScriptDuration','LayoutDuration','RecalcStyleDuration','TaskDuration'].map(k => [k, Math.round((after[k]-before[k])*1000)])) }; steps.push(row);
      console.log(JSON.stringify({ run, name, query: data.query, eventMax: Math.max(0, ...data.events.map(e => e.duration)), INP: data.metrics.INP, count: data.count, time: row.time }));
    }
    await step('type cat', () => input.pressSequentially('cat', { delay: 100 }));
    await step('clear search', () => page.locator('button[aria-label="Clear search"]').tap());
    await step('type no match', () => input.pressSequentially('qzxv987', { delay: 40 }));
    await step('clear empty results', () => page.locator('button[aria-label="Clear search"]').tap());
    await step('filter Animals', () => page.locator('div.max-w-5xl button').filter({ hasText: /^Animals & Creatures$/ }).tap());
    await step('show All', () => page.locator('div.max-w-5xl button').filter({ hasText: /^All$/ }).tap());
    results.push({ run, steps, errors }); fs.writeFileSync(output, JSON.stringify({ conditions: { cpu: 4, downloadMbps: 1.6, latencyMs: 150, viewport: '390x844', thirdParties: 'blocked', metric: 'scripted lab interactions, not field P75' }, results }, null, 2));
    await ctx.close();
  }
} finally { await browser.close(); }
