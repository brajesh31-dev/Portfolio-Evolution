import assert from 'node:assert/strict';
import { readFile, readdir, stat } from 'node:fs/promises';
import { join, extname, sep } from 'node:path';

const canonical = 'https://brajesh31-dev.github.io/Portfolio-Evolution/';
const identity = ['Brajesh Kumar', 'Brajesh', 'brajesh31', 'brajesh31-dev'];
const forbidden = /\b(?:piyush|thisispiyushdev|geekyhood|portifolioo|varsha|tiwari|digilantern|wti cabs)\b|919266561487|varshatiwari0708|mohan garden|9266561487/i;
const textExtensions = new Set(['.html', '.css', '.jsx', '.js', '.json', '.svg', '.md', '.xml', '.txt', '.yml', '.yaml']);

async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  return (await Promise.all(entries.map(entry => {
    const path = join(directory, entry.name);
    return entry.isDirectory() ? walk(path) : path;
  }))).flat();
}

function checkBranding(text, path) {
  // This exact source-only comment preserves the inherited copyright notice.
  const publicationText = path.split(sep).join('/') === 'src/components/Footer.jsx'
    ? text.replace(/^\/\* Inherited footer copyright notice: © \{new Date\(\)\.getFullYear\(\)\} Varsha Tiwari\. All rights reserved\. \*\/\r?\n/, '')
    : text;
  assert(!forbidden.test(publicationText), 'Obsolete owner data in ' + path);
}

async function response(url, expectedMime) {
  const result = await fetch(url, { signal: AbortSignal.timeout(20000) });
  assert(result.ok, url + ' returned ' + result.status);
  if (expectedMime) assert(result.headers.get('content-type')?.includes(expectedMime), url + ' has an unexpected content type');
  return result;
}

const live = process.argv.includes('--live');
const root = live ? canonical : null;
const html = live ? await (await response(root, 'text/html')).text() : await readFile('dist/index.html', 'utf8');
checkBranding(html, 'served homepage');
const meta = new Map([...html.matchAll(/<meta (?:name|property)="([^"]+)" content="([^"]+)"\s*\/?>/g)].map(match => match.slice(1)));
const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
const body = html.match(/<main>([\s\S]*?)<\/main>/)?.[1];
for (const value of identity) assert(body?.includes(value), 'Missing visible identity ' + value);
assert(title?.includes('Brajesh Kumar') && meta.get('description')?.includes('brajesh31-dev'));
assert(html.includes('<link rel="canonical" href="' + canonical + '"'));
assert(!meta.get('robots')?.includes('noindex'));
assert.equal(meta.get('og:url'), canonical);
for (const key of ['og:title', 'og:description', 'og:type', 'og:image:alt', 'og:site_name', 'twitter:card', 'twitter:title', 'twitter:description', 'twitter:image:alt']) assert(meta.get(key), 'Missing metadata ' + key);
assert.equal(meta.get('og:image'), canonical + 'social-preview.png');
assert.equal(meta.get('twitter:image'), meta.get('og:image'));
const graph = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1])['@graph'];
const person = graph.find(node => node['@type'] === 'Person');
assert.equal(person.name, 'Brajesh Kumar');
assert.deepEqual(person.alternateName, identity.slice(1));
assert(Array.isArray(person.sameAs), 'Expected sameAs to be an array of profile URLs');
assert(person.sameAs.some(profile => profile === 'https://github.com/brajesh31-dev'), 'Missing exact GitHub profile URL');
assert.equal(graph.find(node => Array.isArray(node['@type']) && node['@type'].includes('ProfilePage')).mainEntity['@id'], person['@id']);

const sitemap = live ? await (await response(root + 'sitemap.xml')).text() : await readFile('dist/sitemap.xml', 'utf8');
assert.deepEqual([...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]), [canonical]);
const linkedAssets = [...html.matchAll(/(?:href|src)="(\/Portfolio-Evolution\/[^"]+)"/g)].map(match => match[1].split('/').slice(2).join('/'));
assert(linkedAssets.some(path => path.endsWith('.js')), 'Missing application script');
assert(linkedAssets.some(path => path.endsWith('.css')), 'Missing application stylesheet');
for (const path of [...linkedAssets, 'social-preview.png', 'brajesh-kumar.jpg']) {
  if (live) {
    const mime = path.endsWith('.png') ? 'image/png' : path.endsWith('.jpg') ? 'image/jpeg' : undefined;
    const asset = await response(root + path, mime);
    if (/\.(js|css|svg)$/.test(path)) checkBranding(await asset.text(), path);
  } else {
    assert((await stat(join('dist', path))).size > 0, 'Empty asset ' + path);
  }
}

if (!live) {
  const paths = (await Promise.all(['src', 'public', 'docs', 'dist', '.github'].map(walk))).flat();
  for (const path of ['index.html', 'README.md', 'package.json', 'package-lock.json', 'CDN.md', 'CHANGELOG.md', 'CONTRIBUTING.md', '.oxlintrc.json', 'postcss.config.js', 'tailwind.config.js', 'vercel.json', 'vite.config.js', ...paths]) {
    if (textExtensions.has(extname(path))) checkBranding(await readFile(path, 'utf8'), path);
  }
  for (const project of ['GitScope', 'EduNexus', 'Taskora', 'Portfolio-Genesis']) {
    assert((await stat(join('dist/projects', project + '.png'))).size > 0);
  }
}
console.log('Branding, identity, canonical, JSON-LD, sitemap and asset checks passed (' + (live ? 'live' : 'local') + ').');




