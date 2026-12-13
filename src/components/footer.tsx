import Link from 'next/link';
import {
  address,
  email,
  facebook,
  instagram,
  mobile,
  siteName,
} from '@/lib/utils';
import { Arrow } from './arrow';
import { Enquiry } from './enquiry';

export function Visit() {
  const { streetAddress, addressLocality, addressRegion, postalCode } = address;
  const town = [addressLocality, addressRegion, postalCode].join(' ');
  return (
    <div>
      <span className='small'>Meringo, NSW</span>
      <p>
        {streetAddress}
        <br />
        {town}
      </p>
      <a
        href={
          'https://www.google.com/maps/search/?api=1&query=' +
          encodeURIComponent(streetAddress + ', ' + town)
        }>
        Get directions <Arrow diagonal />
      </a>
    </div>
  );
}

export function Social() {
  return (
    <div className='social'>
      <span className='small'>Follow</span>
      <a href={instagram}>
        <svg
          aria-hidden='true'
          viewBox='0 0 24 24'
          fill='none'
          stroke='currentColor'
          strokeWidth='2'>
          <rect x='2' y='2' width='20' height='20' rx='6' />
          <circle cx='12' cy='12' r='4.7' />
          <circle cx='18' cy='6' r='1.3' fill='currentColor' stroke='none' />
        </svg>
        Instagram
      </a>
      <a href={facebook}>
        <svg aria-hidden='true' viewBox='0 0 24 24' fill='currentColor'>
          <path d='M23 12a11 11 0 1 0-12.8 10.85v-7.7H7.4V12h2.8V9.6c0-2.8 1.7-4.4 4.3-4.4 1.2 0 2.5.2 2.5.2v2.8h-1.5c-1.4 0-1.9.8-1.9 1.8v2h3.2l-.5 3.15h-2.7v7.73A11 11 0 0 0 23 12Z' />
        </svg>
        Facebook
      </a>
    </div>
  );
}

export default function Footer() {
  return (
    <footer>
      <div>
        <span className='small'>Bookings &amp; enquiries</span>
        <h2>
          <Link href='/contact/'>Contact Nina</Link>
        </h2>
        <Enquiry value={email} />
        <Enquiry value={mobile} />
      </div>
      <Visit />
      <Social />
      <div className='credit'>
        <span>
          &copy; {new Date().getFullYear()} {siteName}
        </span>
        <Link href='/about/'>About Nina</Link>
        <a href='https://github.com/stage88/intriguephotography-website'>
          Site by Sam Ilic
        </a>
      </div>
    </footer>
  );
}
