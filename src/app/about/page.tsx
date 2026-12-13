import Link from 'next/link';
import { Arrow } from '@/components/arrow';
import { Photograph } from '@/components/photograph';
import { Breadcrumb } from '@/components/schema';
import { photos } from '@/lib/photos';
import { getPageMetaData } from '@/lib/utils';

export const metadata = getPageMetaData({
  path: '/about/',
  title: 'Nina Lange | Photographer in Meringo, NSW',
  description:
    'Meet Nina Lange, owner and principal photographer at Intrigue Photography in Meringo. Learn about her portrait work on the NSW South Coast and in Canberra.',
  image: photos.family[3],
});

export default function AboutPage() {
  return (
    <article>
      <Breadcrumb name='About Nina' path='/about/' />
      <div className='profile'>
        <div>
          <div className='small'>Behind the camera</div>
          <h1>Nina Lange</h1>
          <p className='lead'>
            I'm based in Meringo on the NSW South Coast and photograph families
            here and in Canberra.
          </p>
          <p>
            Tell me where your family spends time together. It might be a
            stretch of beach or a quiet spot by a creek. We can start there, in
            a place that will mean something when you look back at the
            photograph.
          </p>
          <p>
            I'm the owner and principal photographer at Intrigue Photography
            &amp; Gallery. I've been photographing for over 14 years and hold a
            four-year Bachelor of Design (Photography) and an Advanced Diploma
            in Commercial Photography.
          </p>
          <p>
            My work ranges from{' '}
            <Link href='/photography/newborn/'>newborn portraits</Link> to{' '}
            <Link href='/photography/family/'>family afternoons outdoors</Link>{' '}
            and <Link href='/photography/weddings/'>weddings</Link>.
          </p>
          <Link className='line' href='/contact/'>
            Plan a session <Arrow />
          </Link>
        </div>
        <Photograph
          photo={photos.family[1]}
          sizes='(max-width: 760px) 90vw, 40vw'
          priority
        />
      </div>
    </article>
  );
}
