import Link from 'next/link';
import { Arrow } from '@/components/arrow';
import { Featured } from '@/components/featured';
import { Photograph } from '@/components/photograph';
import { Business } from '@/components/schema';
import { cover, photos, portrait } from '@/lib/photos';
import { categories, services, serviceUrl } from '@/lib/services';
import { getPageMetaData } from '@/lib/utils';

export const metadata = getPageMetaData({
  path: '/',
  title: 'NSW South Coast Portrait Photographer | Nina Lange',
  description:
    'Nina Lange photographs families, newborns, expectant parents, children and weddings on the NSW South Coast and in Canberra. Based in Meringo, NSW.',
  image: photos.family[0],
});

export default function HomePage() {
  const slides = categories.map(category => ({
    href: serviceUrl(category),
    label: services[category].label,
    photo: cover(category),
  }));
  return (
    <>
      <Business />
      <h1 className='sr-only'>
        NSW South Coast portrait photographer Nina Lange
      </h1>
      <Featured slides={slides} />
      <section className='shore'>
        <div className='small'>Portrait photography</div>
        <h2>
          From the first days
          <br />
          to the <em>long summers.</em>
        </h2>
        <div className='strip'>
          {categories.map(category => (
            <Link key={category} href={serviceUrl(category)}>
              <Photograph
                photo={portrait(category)}
                sizes='(max-width: 760px) 44vw, 18vw'
              />
              <span>
                {services[category].label} <Arrow diagonal />
              </span>
            </Link>
          ))}
        </div>
      </section>
      <section className='bio'>
        <div>
          <div className='small'>Behind the camera</div>
          <h2>Nina Lange</h2>
        </div>
        <div>
          <p>
            I'm based in Meringo on the NSW South Coast. I photograph families
            here and in Canberra, from the first days with a newborn to the
            afternoons when nobody wants to leave the beach.
          </p>
          <Link className='line' href='/about/'>
            About Nina <Arrow />
          </Link>
        </div>
      </section>
    </>
  );
}
