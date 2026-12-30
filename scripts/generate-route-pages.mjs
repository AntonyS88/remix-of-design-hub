import { readFile, mkdir, writeFile } from 'node:fs/promises';

// Public portfolio links. Intentionally exclude the unlisted operations dashboard.
const routes = [
  ['case/remy', 'Re:My - Task & Focus Manager - Anton Sechin', 'An independent product for capturing tasks, planning the day, managing focus and building routines.'],
  ['case/workenglish', 'We:En - English for work - Anton Sechin', 'Personalized workplace English practice: interviews, calls, messages and profession-specific scenarios.'],
  ['case/mobile-app-concept', 'AI Video Editor - Anton Sechin', 'An AI video editor concept that reduces manual editing: the system prepares a draft and the user approves or refines the result.'],
  ['case/igaming-game-search', 'Game search in a large catalog - Anton Sechin', 'Mobile search product design: research, user flows, filters, error recovery and a reusable component system.'],
  ['case/nvc', 'NVC - AI for business - Anton Sechin', 'Building an enterprise AI direction from zero: strategy, discovery, responsive website and design system.'],
  ['case/forex-trading-simulator', 'Forex Trading Simulator - Anton Sechin', 'A mobile trading simulator redesign with a clearer core flow, less visual noise, and learning integrated into the product.'],
  ['resume/ru', 'Антон Сечин - Резюме (RU)', 'Резюме Антона Сечина, продуктового дизайнера и AI Product Builder.', 'ru'],
  ['resume/en', 'Anton Sechin - Resume (EN)', 'Resume of Anton Sechin, Product Designer and AI Product Builder.', 'en'],
];
const origin = 'https://antonys88.github.io/remix-of-design-hub/';
const dist = new URL('../dist/', import.meta.url);
const shell = await readFile(new URL('index.html', dist), 'utf8');
const escape = (s) => s.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
function replaceExactlyOnce(html, pattern, replacement) {
  if (!(typeof pattern === 'string' ? html.includes(pattern) : pattern.test(html))) throw new Error('Missing route template element: ' + pattern);
  return html.replace(pattern, () => replacement);
}

for (const [route, title, description, lang = 'en'] of routes) {
  const url = origin + route + '/';
  let html = replaceExactlyOnce(shell, /<html lang="[^"]*">/, '<html lang="' + lang + '">');
  html = replaceExactlyOnce(html, /<title>[^<]*<\/title>/, '<title>' + escape(title) + '</title>');
  for (const [key, value] of [
    ['name="description"', description], ['property="og:title"', title], ['property="og:description"', description],
    ['name="twitter:title"', title], ['name="twitter:description"', description],
  ]) {
    const pattern = new RegExp('<meta ' + key + ' content="[^"]*"\\s*\\/?>');
    html = replaceExactlyOnce(html, pattern, '<meta ' + key + ' content="' + escape(value) + '" />');
  }
  html = replaceExactlyOnce(html, '</head>', '  <link rel="canonical" href="' + url + '" />\n    <meta property="og:url" content="' + url + '" />\n  </head>');
  const folder = new URL(route + '/', dist);
  await mkdir(folder, { recursive: true });
  await writeFile(new URL('index.html', folder), html, 'utf8');
  console.log('Generated direct page:', route);
}
