import type { Metadata } from 'next';
import type { Photo } from './photos';

export const siteUrl = 'https://intriguephotography.com.au';
export const siteName = 'Intrigue Photography & Gallery';
export const gaId = 'G-8G4TVKDKJT';
export const themeKey = 'intrigue-theme';
export const email = 'nina@intriguephotography.com.au';
export const mobile = '0413 594 266';
export const phone = '02 6238 3300';
export const address = {
  streetAddress: '125 Bingie Rd',
  addressLocality: 'Meringo',
  addressRegion: 'NSW',
  postalCode: '2537',
  addressCountry: 'AU',
};
export const instagram = 'https://www.instagram.com/nina_intriguephotography/';
export const facebook =
  'https://www.facebook.com/p/Intrigue-Photography-100045431628365/';

type Page = { title: string; path: string; description: string; image: Photo };

export function getPageMetaData(page: Page | { title: string }): Metadata {
  const title = page.title + ' | Intrigue Photography';
  if (!('path' in page)) return { title, robots: { index: false } };
  const { path, description, image } = page;
  const canonical = siteUrl + path;
  const preview = {
    url: siteUrl + image.src,
    width: image.width,
    height: image.height,
    alt: image.alt,
  };
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName,
      images: [preview],
      locale: 'en_AU',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [preview],
    },
  };
}
