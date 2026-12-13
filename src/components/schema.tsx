import {
  address,
  email,
  facebook,
  instagram,
  mobile,
  siteName,
  siteUrl,
} from '@/lib/utils';
import Link from 'next/link';

function Schema({ data }: { data: object }) {
  return (
    <script
      type='application/ld+json'
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          '@context': 'https://schema.org',
          ...data,
        }).replace(/</g, '\\u003c'),
      }}
    />
  );
}

export function Business() {
  return (
    <Schema
      data={{
        '@type': 'LocalBusiness',
        '@id': siteUrl + '/#business',
        name: siteName,
        url: siteUrl + '/',
        email,
        telephone: mobile,
        address: { '@type': 'PostalAddress', ...address },
        image: siteUrl + '/images/photography/family/family-05.jpg',
        logo: siteUrl + '/images/logo-1.png',
        sameAs: [instagram, facebook],
        areaServed: ['NSW South Coast', 'Canberra'],
      }}
    />
  );
}

export function Breadcrumb({ name, path }: { name: string; path: string }) {
  return (
    <nav className='crumb small' aria-label='Breadcrumb'>
      <Link href='/'>Home</Link> / <span aria-current='page'>{name}</span>
      <Schema
        data={{
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: siteUrl + '/',
            },
            { '@type': 'ListItem', position: 2, name, item: siteUrl + path },
          ],
        }}
      />
    </nav>
  );
}
