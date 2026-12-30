import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';
const dist = new URL('../dist/', import.meta.url);
const base = (process.env.VITE_BASE_PATH || '/');
const root = await readFile(new URL('index.html', dist), 'utf8');
const routes = ['case/remy','case/workenglish','case/mobile-app-concept','case/igaming-game-search','case/nvc','case/forex-trading-simulator','resume/ru','resume/en'];
const titles = new Set();
const shellAssets = (html) => Array.from(html.matchAll(/(?:src|href)="([^"]*\/assets\/[^"]+)"/g), m => m[1]);
for (const route of routes) {
  const html = await readFile(new URL(route+'/index.html', dist), 'utf8');
  const title = /<title>([^<]+)<\/title>/.exec(html)?.[1];
  assert(title && !titles.has(title), route+' must have unique title');
  titles.add(title);
  const url = 'https://antonys88.github.io/remix-of-design-hub/'+route+'/';
  assert(html.includes('<link rel="canonical" href="'+url+'" />'), route+' canonical');
  assert(html.includes('<meta property="og:url" content="'+url+'" />'), route+' og:url');
  assert(html.includes('<meta property="og:title" content="'+title+'" />'), route+' og:title');
  assert(html.includes('<html lang="'+(route==='resume/ru'?'ru':'en')+'">'));
  assert.deepEqual(shellAssets(html), shellAssets(root));
  assert(shellAssets(html).length >= 2);
  for (const asset of shellAssets(html)) {
    assert(asset.startsWith(base));
    await access(new URL(asset.slice(base.length), dist));
  }
  assert(html.includes('<div id="root"></div>'));
  console.log('PASS static route', route);
}
await assert.rejects(access(new URL('case/not-a-real-case/index.html', dist)));
await assert.rejects(access(new URL('case/operations-dashboard/index.html', dist)));
console.log('PASS unknown/unlisted routes not generated');
