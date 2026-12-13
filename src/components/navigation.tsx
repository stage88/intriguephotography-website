import Link from 'next/link';
import { categories, services, serviceUrl } from '@/lib/services';
import { siteName } from '@/lib/utils';
import { Arrow } from './arrow';
import { Appearance } from './appearance';

export default function Navigation() {
  return (
    <header>
      <Link href='/' className='logo'>
        <img
          src='/images/logo-1.png'
          width={1031}
          height={222}
          alt={siteName + ' home'}
        />
      </Link>
      <nav aria-label='Photography'>
        {categories.map(category => (
          <Link key={category} href={serviceUrl(category)}>
            {services[category].label}
          </Link>
        ))}
      </nav>
      <div className='links'>
        <Link href='/about/'>About Nina</Link>
        <Appearance />
        <Link className='booking' href='/contact/'>
          Enquire <Arrow diagonal />
        </Link>
      </div>
    </header>
  );
}
