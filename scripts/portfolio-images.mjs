import { mkdir } from 'node:fs/promises';
import { join, basename } from 'node:path';
import sharp from 'sharp';

// Reuse the same derivative across routes and locales. Keep original files intact.
export async function portfolioImages(root) {
  const directory = '/assets/portfolio/';
  await mkdir(join(root, directory), { recursive: true });
  const cache = new Map();
  return async function optimize(document) {
    const images = document.querySelectorAll('.page-cover img, .spotlight img, .reading-photo, .source-post-image');
    for (const image of images) {
      const src = image.getAttribute('src');
      if (!src.startsWith('/assets/original/')) continue;
      if (!cache.has(src)) {
        const file = sharp(join(root, src));
        const { width } = await file.metadata();
        const versions = [];
        for (const size of new Set([Math.min(640, width), Math.min(1440, width)])) {
          const path = directory + basename(src).split('-')[0] + '-' + size + '.webp';
          await file.clone().resize(size).webp({ quality: 82 }).toFile(join(root, path));
          versions.push({ path, size });
        }
        cache.set(src, versions);
      }
      const versions = cache.get(src);
      image.setAttribute('src', versions.at(-1).path);
      image.setAttribute('srcset', versions.map(v => v.path + ' ' + v.size + 'w').join(', '));
      const desktopSize = image.closest('.spotlight') ? '31vw' : image.closest('.reading-list') ? '48vw' : image.closest('.page-cover') ? '57vw' : '1100px';
      image.setAttribute('sizes', '(max-width: 900px) 100vw, ' + desktopSize);
    }
  };
}
