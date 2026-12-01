import fs from 'node:fs';
import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE ? pathToFileURL(process.env.PLAYWRIGHT_MODULE).href : 'playwright');
const [before = 'http://127.0.0.1:4201', after = 'http://127.0.0.1:4202'] = process.argv.slice(2);
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const snapshots = [], errors = [];
const selector = 'button[aria-label^="Select "][aria-label$=" decoration"]';
try {
  for (const origin of [before, after]) {
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, locale: 'en-US' });
    await ctx.addInitScript(() => { window.__adPushes = 0; window.adsbygoogle = { push() { window.__adPushes++; } }; });
    await ctx.route('**/*', r => new URL(r.request().url()).origin === origin ? r.continue() : r.abort());
    const page = await ctx.newPage(); page.on('pageerror', e => errors.push(e.message));
    const samples = [];
    const visible = () => page.locator(selector + ':visible');
    const snapshot = async name => {
      samples.push({ name, query: await page.locator('#search-bar').inputValue(), cards: await visible().evaluateAll(es => es.map(e => [e.getAttribute('aria-label'), e.querySelector('img').getAttribute('src')])), headings: await page.locator('h2:visible').allTextContents() });
    };
    for (const state of ['unfilled', 'filled']) {
      await page.goto(origin + '/discord_avatar_decoration/'); await page.waitForTimeout(800);
      await page.locator('ins.adsbygoogle').evaluate((e, status) => {
        window.__adElement = e; window.__initialAdPushes = window.__adPushes;
        e.dataset.adsbygoogleStatus = 'done'; e.dataset.adStatus = status;
        if (status === 'filled') { const f = document.createElement('iframe'); f.title = 'Test ad'; f.style.cssText = 'width:100%;height:280px;border:0'; e.append(f); window.__adFrame = f; }
      }, state);
      await snapshot(state + ': initial');
      for (const query of ['cat', ' CAT ', 'Mochi', 'Quests', 'Orbs', 'Give your avatar', 'heart', 'qzxv987', '猫', '']) {
        await page.locator('#search-bar').fill(query); await snapshot(state + ': ' + query);
      }
      const categories = await page.locator('div.max-w-5xl button').allTextContents();
      for (const category of categories.map(n => n.trim())) {
        await page.getByRole('button', { name: category, exact: true }).click(); await snapshot(state + ': category ' + category);
        await page.locator('#search-bar').fill('cat'); await snapshot(state + ': category cat ' + category);
        await page.locator('#search-bar').fill('');
      }
      await page.getByRole('button', { name: 'All', exact: true }).click();
      await page.locator('#search-bar').fill('qzxv987'); assert.equal(await visible().count(), 0);
      await page.getByRole('button', { name: 'Clear search', exact: true }).click(); assert.equal(await visible().count(), samples[0].cards.length);
      await page.locator('#search-bar').fill('Cat Ears');
      const expectedAsset = await visible().first().locator('img').getAttribute('src');
      await visible().first().click();
      assert.equal(await page.locator('.modal-visible').count(), 1);
      assert.equal(await page.locator('.modal-visible #decoration').getAttribute('src'), expectedAsset);
      await page.getByRole('button', { name: 'Close modal', exact: true }).click();
      assert.ok(await page.locator('ins.adsbygoogle').evaluate((e, status) => e === window.__adElement && e.dataset.adStatus === status && window.__adPushes === window.__initialAdPushes && (status !== 'filled' || e.querySelector('iframe') === window.__adFrame), state));
      assert.equal(await page.locator('ins.adsbygoogle').getAttribute('data-ad-slot'), '8693653904');
      assert.equal(await page.locator('.ad-slot').evaluate(e => getComputedStyle(e).minHeight), '280px');
      console.log('PASS', origin, state, 'search/category semantics and persistent ad instance');
    }
    for (const lang of ['ja', 'zh-CN', 'ar']) {
      await page.goto(origin + '/' + lang + '/discord_avatar_decoration/'); await page.waitForTimeout(500);
      await page.locator('#search-bar').fill('cat'); await snapshot(lang + ': cat');
    }
    snapshots.push(samples); await ctx.close();
  }
  assert.deepEqual(snapshots[1], snapshots[0]);
  // Off-screen cards must remain reachable with sequential keyboard navigation.
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, locale: 'en-US' });
  await ctx.route('**/*', r => new URL(r.request().url()).origin === after ? r.continue() : r.abort());
  const page = await ctx.newPage(); page.on('pageerror', e => errors.push(e.message));
  await page.goto(after + '/discord_avatar_decoration/'); await page.waitForTimeout(800);
  const cards = page.locator(selector + ':visible'); await cards.first().focus();
  for (let i = 1; i <= 20; i++) {
    await page.keyboard.press('Tab');
    assert.ok(await cards.nth(i).evaluate(e => e === document.activeElement), 'keyboard order ' + i);
  }
  await page.keyboard.press('Enter'); assert.equal(await page.locator('.modal-visible').count(), 1);
  await page.getByRole('button', { name: 'Close modal', exact: true }).click();
  // In browsers without content-visibility support the ordinary grid still works.
  await page.addStyleTag({ content: '.decoration-gallery-card { content-visibility: visible !important; contain-intrinsic-block-size: none !important; }' });
  await page.locator('#search-bar').fill('cat'); assert.ok(await cards.count() > 0);
  await page.setViewportSize({ width: 1440, height: 1000 }); await page.locator('#search-bar').fill('');
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  assert.deepEqual(errors, []); fs.writeFileSync('/tmp/gallery-regression.json', JSON.stringify({ checks: 'passed', casesPerVersion: snapshots[0].length, errors }, null, 2));
  console.log('PASS', snapshots[0].length, 'matched cases per version; keyboard navigation, preview, CSS fallback, no runtime errors');
} finally { await browser.close(); }
