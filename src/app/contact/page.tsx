import { Enquiry } from '@/components/enquiry';
import { Social, Visit } from '@/components/footer';
import { Breadcrumb, Business } from '@/components/schema';
import { photos } from '@/lib/photos';
import { email, getPageMetaData, mobile, phone } from '@/lib/utils';

export const metadata = getPageMetaData({
  path: '/contact/',
  title: 'Contact Nina Lange | Meringo, NSW',
  description:
    'Enquire about portrait sessions or wedding photography on the NSW South Coast and in Canberra. Call or email Nina Lange and find directions to Meringo.',
  image: photos.family[4],
});

export default function ContactPage() {
  return (
    <article className='contact'>
      <Business />
      <Breadcrumb name='Contact' path='/contact/' />
      <div className='profile'>
        <div>
          <div className='small'>Bookings &amp; enquiries</div>
          <h1>Contact Nina</h1>
          <p className='lead'>Who would you like me to photograph?</p>
          <p>
            I'm taking bookings on the NSW South Coast and in Canberra. Send me
            a little about your plans, your location and any dates you have in
            mind so I can check availability and prepare a quote.
          </p>
          <div className='contact-links'>
            <Enquiry value={email} />
            <Enquiry value={mobile} />
            <Enquiry value={phone} />
          </div>
          <div className='visit'>
            <Visit />
            <Social />
          </div>
        </div>
        <iframe
          title='125 Bingie Road, Meringo NSW'
          src='https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3228.4451632174814!2d150.11575541526716!3d-35.984988080124594!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6b15f678b32e8a3d%3A0xf593f897a7563502!2s125%20Bingie%20Rd%2C%20Meringo%20NSW%202537!5e0!3m2!1sen!2sau!4v1615611782663!5m2!1sen!2sau'
          loading='lazy'
          referrerPolicy='no-referrer-when-downgrade'
          allowFullScreen
        />
      </div>
    </article>
  );
}
