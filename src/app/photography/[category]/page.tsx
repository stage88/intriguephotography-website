import Link from 'next/link';
import { Arrow } from '@/components/arrow';
import { Enquiry } from '@/components/enquiry';
import { Portfolio } from '@/components/portfolio';
import { Breadcrumb } from '@/components/schema';
import { cover, photos } from '@/lib/photos';
import {
  categories,
  type Category,
  services,
  serviceUrl,
} from '@/lib/services';
import { email, getPageMetaData, mobile } from '@/lib/utils';

export const dynamicParams = false;
export function generateStaticParams() {
  return categories.map(category => ({ category }));
}

type Props = { params: Promise<{ category: Category }> };

export async function generateMetadata({ params }: Props) {
  const { category } = await params;
  const { heading, description } = services[category];
  return getPageMetaData({
    title: heading + ' | NSW South Coast & Canberra',
    description,
    path: serviceUrl(category),
    image: category === 'family' ? photos.family[2] : cover(category),
  });
}

export default async function CategoryPage({ params }: Props) {
  const { category } = await params;
  const { label, heading, intro, questions, related } = services[category];
  return (
    <article>
      <Breadcrumb path={serviceUrl(category)} name={label} />
      <div className='intro'>
        <div>
          <div className='small'>NSW South Coast &amp; Canberra</div>
          <h1>{heading}</h1>
        </div>
        <div>
          <p>{intro}</p>
          <Link className='line' href='/contact/'>
            Enquire with Nina <Arrow />
          </Link>
        </div>
      </div>
      <Portfolio key={category} label={label} photos={photos[category]} />
      <section className='bio planning'>
        <div>
          <div className='small'>{label}</div>
          <h2>
            {category === 'weddings'
              ? 'Your wedding day'
              : 'Planning a session'}
          </h2>
          <Enquiry value={email} />
          <Enquiry value={mobile} />
        </div>
        <div>
          {questions.map(([question, answer]) => (
            <div key={question}>
              <h3>{question}</h3>
              <p>{answer}</p>
            </div>
          ))}
        </div>
      </section>
      <nav className='related' aria-label='Related collections'>
        <span className='small'>Explore more</span>
        {related.map(key => (
          <Link className='line' href={serviceUrl(key)} key={key}>
            {services[key].label} <Arrow />
          </Link>
        ))}
      </nav>
    </article>
  );
}
