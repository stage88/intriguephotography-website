import type { MetadataRoute } from 'next';
import { categories, serviceUrl } from '@/lib/services';
import { siteUrl } from '@/lib/utils';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return ['/', ...categories.map(serviceUrl), '/about/', '/contact/'].map(
    path => ({ url: siteUrl + path })
  );
}
