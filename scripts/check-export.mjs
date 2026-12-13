import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';
import sharp from 'sharp';

const read = path => readFileSync('bin/' + path, 'utf8');
const origin = 'https://intriguephotography.com.au';
const photos = JSON.parse(readFileSync('.photos.json', 'utf8'));
const paths = [
  '/',
  ...Object.keys(photos).map(key => '/photography/' + key + '/'),
  '/about/',
  '/contact/',
];
const sitemap = [...read('sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)].map(
  m => m[1]
);
assert.deepEqual(sitemap.sort(), paths.map(path => origin + path).sort());
assert(read('robots.txt').includes('Sitemap: ' + origin + '/sitemap.xml'));

const titles = new Set();
const descriptions = new Set();
for (const path of paths) {
  const html = read(path + 'index.html');
  assert.equal(html.match(/<h1\b/g)?.length, 1, path);
  assert(html.includes('rel="canonical" href="' + origin + path + '"'), path);
  assert(
    html.includes('property="og:url" content="' + origin + path + '"'),
    path
  );
  assert(!html.includes('noindex'), path);
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
  const description = html.match(/name="description" content="([^"]+)"/)?.[1];
  assert(title && description, path);
  titles.add(title);
  descriptions.add(description);
  const schemas = [
    ...html.matchAll(/<script type="application\/ld\+json">([^<]+)<\/script>/g),
  ].map(m => JSON.parse(m[1]));
  if (path !== '/') {
    const crumbs = schemas.find(s => s['@type'] === 'BreadcrumbList');
    assert.equal(crumbs?.itemListElement.at(-1).item, origin + path);
  }
  if (path === '/' || path === '/contact/') {
    const business = schemas.find(s => s['@type'] === 'LocalBusiness');
    assert.equal(business?.address.addressLocality, 'Meringo');
  }
}
assert.equal(titles.size, paths.length);
assert.equal(descriptions.size, paths.length);
for (const path of [
  '403/index.html',
  '404/index.html',
  '404.html',
  'error/index.html',
]) {
  assert(read(path).includes('content="noindex"'), path);
}

const digest = file =>
  createHash('sha256').update(readFileSync(file)).digest('hex');
let count = 0;
let variants = 0;
for (const [key, collection] of Object.entries(photos)) {
  const folder = 'bin/images/photography/' + key + '/';
  const originals = readdirSync(folder).filter(name => name.endsWith('.jpg'));
  const unique = new Set(originals.map(name => digest(folder + name)));
  const html = read('photography/' + key + '/index.html');
  for (const photo of collection) {
    assert(unique.delete(digest('bin' + photo.src)), 'Duplicate ' + photo.src);
    assert(
      photo.alt.trim() && html.includes('href="' + photo.src + '"'),
      photo.src
    );
    const { width, height } = (await sharp('bin' + photo.src).metadata())
      .autoOrient;
    assert.equal(photo.width, width);
    assert.equal(photo.height, height);
    count++;
    for (const candidate of photo.srcSet.split(', ')) {
      const [url, descriptor] = candidate.split(' ');
      const variant = await sharp('bin' + url).metadata();
      assert.equal(variant.format, 'webp');
      assert.equal(variant.width + 'w', descriptor);
      assert(
        variant.width <= width &&
          Math.abs(variant.height - (height * variant.width) / width) <= 1,
        url
      );
      assert(html.includes(candidate), url);
      variants++;
    }
  }
  assert.equal(unique.size, 0, 'Missing photographs in ' + key);
}
console.log(
  'Verified',
  paths.length,
  'pages,',
  count,
  'distinct photographs and',
  variants,
  'responsive files.'
);
