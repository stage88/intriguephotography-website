'use client';

import { sendGAEvent } from '@next/third-parties/google';

export function Enquiry({ value }: { value: string }) {
  const email = value.includes('@');
  const href = email
    ? 'mailto:' + value
    : 'tel:' + value.replace(/^0/, '+61').replaceAll(' ', '');
  return (
    <a
      href={href}
      onClick={() =>
        sendGAEvent('event', email ? 'email_click' : 'phone_click')
      }>
      {value}
    </a>
  );
}
