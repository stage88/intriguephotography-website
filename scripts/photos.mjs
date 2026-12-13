import { mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import sharp from 'sharp';

const collections = JSON.parse(readFileSync('src/lib/photos.json', 'utf8'));
const manifest = {};
mkdirSync('public/prints', { recursive: true });

for (const [category, photos] of Object.entries(collections)) {
  manifest[category] = [];
  for (const [name, alt] of Object.entries(photos)) {
    const src = '/images/photography/' + category + '/' + name + '.jpg';
    const input = 'public' + src;
    const modified = Math.max(
      statSync(input).mtimeMs,
      statSync(import.meta.filename).mtimeMs
    );
    const image = sharp(input).autoOrient();
    const { width, height } = (await image.metadata()).autoOrient;
    const candidates = [];
    for (const w of new Set(
      [480, 960, 1600, 2048].map(size => Math.min(size, width))
    )) {
      const url = '/prints/' + name + '-' + w + '.webp';
      const output = 'public' + url;
      if (!(statSync(output, { throwIfNoEntry: false })?.mtimeMs >= modified)) {
        await image.clone().resize(w).webp({ quality: 85 }).toFile(output);
      }
      candidates.push(url + ' ' + w + 'w');
    }
    manifest[category].push({
      src,
      alt,
      width,
      height,
      srcSet: candidates.join(', '),
    });
  }
}
writeFileSync('.photos.json', JSON.stringify(manifest));
