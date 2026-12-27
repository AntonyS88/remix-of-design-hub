import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
import assert from 'node:assert/strict';

const base = process.env.VITE_BASE_PATH || '/';
const origin = 'http://127.0.0.1:4173';
const server = spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'preview', '--host', '127.0.0.1', '--port', '4173', '--strictPort'], { stdio: 'inherit' });
let browser;
try {
  for (let i = 0; i < 80; i++) {
    try { if ((await fetch(origin + base)).ok) break; } catch {}
    if (i === 79) throw new Error('Preview server did not start');
    await new Promise(resolve => setTimeout(resolve, 250));
  }
  browser = await chromium.launch({headless: true, ...(process.env.PORTFOLIO_CHROMIUM ? {executablePath:process.env.PORTFOLIO_CHROMIUM,args:['--no-sandbox']} : {})});
  for (const viewport of [{width:1440,height:1000},{width:390,height:844}]) {
    const page = await browser.newPage({viewport});
    await page.addInitScript(() => localStorage.setItem('portfolio-lang','en'));
    for (const route of ['', 'case/remy', 'case/workenglish', 'case/nvc', 'case/mobile-app-concept', 'case/forex-trading-simulator', 'case/igaming-game-search']) {
      await page.goto(origin + base + route);
      await page.locator('main').waitFor({state:'visible'});
      await page.locator('main img').first().waitFor({state:'attached'});
      const results = await page.locator('main img').evaluateAll(async imgs => {
        return Promise.all(imgs.map(async img => {
          img.loading = 'eager';
          try { await img.decode(); } catch {}
          return {src: img.currentSrc || img.src, width: img.naturalWidth, height: img.naturalHeight};
        }));
      });
      assert(results.length > 0, 'No images on ' + route);
      assert(results.every(img => img.width > 0 && img.height > 0), JSON.stringify({route, viewport, failed: results.filter(img => !img.width || !img.height)}));
      console.log('PASS', viewport.width, route || 'home', results.length, 'decoded images');
      if (route === 'case/workenglish') {
        const shots = page.locator('[data-we-image]');
        assert.equal(await shots.count(), 16);
        assert.equal(await page.locator('[data-we-image="0"] img[src*="today-light-1440-"]').count(), 1);
        for (const [index, name] of Object.entries({"1":"today-web-latest","3":"practice-web-latest","4":"practice-phone-latest","5":"phrases-web-latest","6":"phrases-phone-latest","7":"materials-web-latest","8":"materials-phone-latest","9":"progress-web-latest","10":"progress-phone-latest","11":"today-phone-latest"})) {
          assert.equal(await page.locator(`[data-we-image="${index}"] img[src*="${name}-"]`).count(), 1);
        }
        for (const i of [0, 1, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]) {
          await page.locator(`[data-we-image="${i}"]`).click();
          const modal = page.getByRole('dialog');
          await modal.waitFor({state:'visible'});
          assert(await modal.locator('img').evaluate(async el => {try {await el.decode();return el.naturalWidth>0;}catch{return false;}}));
          await page.keyboard.press('Escape');
          await modal.waitFor({state:'hidden'});
        }
        assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'WorkEnglish horizontal overflow');
      }
      if (route === 'case/igaming-game-search') {
        const screens = page.locator('[data-igaming-image]');
        assert.equal(await screens.count(), 22);
        for (const i of [0, 12, 15, 21]) {
          await page.locator(`[data-igaming-image="${i}"]`).click();
          const modal = page.getByRole('dialog');
          await modal.waitFor({state:'visible'});
          assert(await modal.locator('img').evaluate(async img => {await img.decode();return img.naturalWidth>0;}));
          await page.keyboard.press('Escape');
          await modal.waitFor({state:'hidden'});
        }
        assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'iGaming horizontal overflow');
      }
      if (route === 'case/nvc') {
        const tiles = page.locator('[data-nvc-image]');
        assert.equal(await tiles.count(), 21);
        assert.equal(await page.locator('.nvc-collage').count(), 2);
        assert.equal(await page.locator('[data-nvc-image="19"] img[src*="typography-collage-"]').count(), 1);
        assert.equal(await page.locator('[data-nvc-image="20"] img[src*="components-collage-"]').count(), 1);
        assert.equal(await page.locator('main img[src*="gallery-11-"]').count(), 0);
        for (const i of [0, 12, 19, 20]) {
          await page.locator(`[data-nvc-image="${i}"]`).click();
          const modal = page.getByRole('dialog');
          await modal.waitFor({state:'visible'});
          assert(await modal.locator('img').evaluate(async el => {try {await el.decode();return el.naturalWidth>0;}catch{return false;}}));
          await page.keyboard.press('Escape');
          await modal.waitFor({state:'hidden'});
        }
        assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'NVC horizontal overflow');
        console.log('PASS NVC all images, sampled lightbox and responsive layout',viewport.width);
      }
      if (route === 'case/mobile-app-concept' || route === 'case/forex-trading-simulator') {
        const video = route === 'case/mobile-app-concept';
        const screens = page.locator(video ? '[data-video-screen]' : '[data-forex-screen]');
        const expected = video ? 6 : 11;
        assert.equal(await screens.count(), expected);
        for (let i=0; i<expected; i++) {
          const screen = screens.nth(i);
          const bounds = await screen.boundingBox();
          const shell = await page.locator('main .layout-shell').boundingBox();
          assert(bounds && shell && bounds.width >= shell.width * 0.98, 'Gallery image must fill content width: '+ JSON.stringify({bounds,shell}));
          await screen.click();
          const modal = page.getByRole('dialog');
          await modal.waitFor({state:'visible'});
          const img = modal.locator('img');
          assert(await img.evaluate(async el => {try { await el.decode(); return el.naturalWidth > 0; } catch { return false; }}), 'Broken modal screen '+i);
          await page.keyboard.press('Escape');
          await modal.waitFor({state:'hidden'});
          console.log('PASS full-width image and lightbox', route, i, viewport.width);
        }
      }
    }
    await page.close();
  }
} finally {
  if (browser) await browser.close();
  server.kill();
}
