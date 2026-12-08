import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { JSDOM } from 'jsdom';
import sharp from 'sharp';

const sitemap = await readFile('dist/sitemap.xml', 'utf8');
const entries = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => new URL(match[1]));
const paths = ['/', '/packages', '/about-contact', '/events', '/services/full-service-catering', '/services/grazing-tables', '/services/food-trays', '/services/packed-meals'];
assert.deepEqual(new Set(entries.map((entry) => entry.pathname)), new Set(paths));
assert.equal(entries.length, paths.length);
const titles = new Set();
const descriptions = new Set();
const images = new Set();
const noMoney = /₱\s*\d|\bPHP\s*\d|published catering rate|base catering estimate|"price(?:Currency|Range)?"\s*:/i;
for (const entry of entries) {
  assert.equal(entry.protocol, 'https:');
  assert.equal(entry.hash + entry.search, '');
  const html = await readFile('dist' + entry.pathname + (entry.pathname === '/' ? '' : '/') + 'index.html', 'utf8');
  const { document } = new JSDOM(html).window;
  assert.match(html, /data-prerendered="true"/);
  assert.equal(document.querySelectorAll('main h1').length, 1);
  assert.equal(document.querySelector('link[rel=canonical]').href, entry.href);
  assert.equal(document.documentElement.lang, 'en-PH');
  assert.match(document.querySelector('meta[name=robots]').content, /max-image-preview:large/);
  const og = (key) => document.querySelector('meta[property="og:' + key + '"]').content;
  assert.equal(og('url'), entry.href);
  assert.equal(og('title'), document.title);
  assert.equal(og('description'), document.querySelector('meta[name=description]').content);
  assert.equal(og('locale'), 'en_PH');
  assert.equal(og('image:secure_url'), og('image'));
  assert.equal(og('image:type'), 'image/jpeg');
  assert.ok(og('image:alt'));
  assert.equal(document.querySelector('meta[name="twitter:image"]').content, og('image'));
  assert.equal(document.querySelector('meta[name="twitter:image:alt"]').content, og('image:alt'));
  const image = new URL(og('image'));
  assert.equal(image.origin, entry.origin);
  const actual = await sharp('dist' + image.pathname).metadata();
  assert.equal(actual.format, 'jpeg');
  assert.equal(actual.width, Number(og('image:width')));
  assert.equal(actual.height, Number(og('image:height')));
  assert.equal(actual.width, 1200);
  assert.equal(actual.height, 630);
  const schema = JSON.parse(document.querySelector('#site-jsonld').textContent);
  assert.equal(schema['@context'], 'https://schema.org');
  const graph = schema['@graph'];
  assert.equal(graph.find((node) => node['@type'] === 'WebPage').url, entry.href);
  assert.equal(graph.find((node) => node['@type'] === 'LocalBusiness').logo.url, entry.origin + '/brand-logo.png');
  if (entry.pathname.startsWith('/services/')) {
    assert.equal(graph.find((node) => node['@type'] === 'Service').url, entry.href);
    assert.equal(graph.find((node) => node['@type'] === 'BreadcrumbList').itemListElement.at(-1).item, entry.href);
    assert.ok(document.querySelector('main a[href^="/packages#"]'));
    assert.ok(document.querySelector('main a[href="/about-contact#inquiry"]'));
  }
  assert.doesNotMatch(html, noMoney);
  titles.add(document.title);
  descriptions.add(og('description'));
  images.add(og('image'));
}
for (const unique of [titles, descriptions, images]) assert.equal(unique.size, paths.length);
const error = await readFile('dist/404.html', 'utf8');
assert.match(error, /content="noindex, follow"/);
assert.doesNotMatch(error, /<link rel="canonical"|id="site-jsonld"/);
for (const asset of await readdir('dist/assets')) {
  if (asset.endsWith('.js')) assert.doesNotMatch(await readFile('dist/assets/' + asset, 'utf8'), noMoney, asset);
}
const favicon = await sharp('dist/tab-logo.png').metadata();
assert.equal(favicon.width, 96);
assert.equal(favicon.height, 96);
const icon = await sharp('dist/apple-touch-icon.png').metadata();
assert.equal(icon.width, 180);
assert.equal(icon.height, 180);

if (process.env.SEO_PREVIEW_URL) {
  const preview = process.env.SEO_PREVIEW_URL;
  for (const path of [...paths, '/robots.txt', '/sitemap.xml', '/apple-touch-icon.png', ...Array.from(images, (value) => new URL(value).pathname)]) {
    assert.equal((await fetch(new URL(path, preview))).status, 200, path);
  }
  const missing = await fetch(new URL('/missing-seo-check', preview));
  assert.equal(missing.status, 404);
  assert.match(await missing.text(), /content="noindex, follow"/);
}
console.log('Verified ' + paths.length + ' prerendered pages, canonicals, social cards and JSON-LD, plus sitemap and 404 output.');
