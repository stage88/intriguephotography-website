import { readFileSync } from 'node:fs';
import type { Category } from './services';

export type Photo = {
  src: string;
  alt: string;
  width: number;
  height: number;
  srcSet: string;
};

// Generated before both development and static export. Keep the full catalogue server-side.
export const photos: Record<Category, Photo[]> = JSON.parse(
  readFileSync(process.cwd() + '/.photos.json', 'utf8')
);

// The wedding portfolio opens with preparations. Its homepage portraits appear later.
export function cover(category: Category) {
  return category === 'weddings' ? photos.weddings[3] : photos[category][0];
}

export function portrait(category: Category) {
  return category === 'weddings' ? photos.weddings[6] : photos[category][1];
}
