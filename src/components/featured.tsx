'use client';

import Link from 'next/link';
import { useState } from 'react';
import type { Photo } from '@/lib/photos';
import { Arrow } from './arrow';
import { Counter } from './counter';
import { Photograph } from './photograph';

export function Featured({
  slides,
}: {
  slides: { label: string; href: string; photo: Photo }[];
}) {
  const [playing, setPlaying] = useState(true);
  const [linkFocused, setLinkFocused] = useState(false);
  const [index, setIndex] = useState(0);
  const [settled, setSettled] = useState(0);
  const [loaded, setLoaded] = useState(0);
  const visible = loaded === index ? index : settled;
  const { href, label } = slides[visible];
  const backwards = index === (settled + slides.length - 1) % slides.length;

  const linkFocus = {
    onFocus() {
      // Keep the announced destination even if the next photograph is loading.
      setIndex(visible);
      setLinkFocused(true);
    },
    onBlur() {
      setLinkFocused(false);
    },
  };

  return (
    <section
      className='cinema'
      aria-label='Featured collections'
      aria-roledescription='carousel'>
      <Link
        href={href}
        {...linkFocus}
        className='cover'
        aria-label={'Explore ' + label + ' photography'}>
        {/* Hold the last photograph behind the incoming one until it finishes sliding in. */}
        {slides.map((slide, i) => {
          if (i !== index && i !== settled) return null;
          const incoming = i !== settled;
          return (
            <span
              key={slide.href}
              className={incoming ? 'slide incoming' : 'slide'}
              data-collection={slide.label}
              data-backwards={backwards}
              data-loaded={loaded === i}
              aria-hidden={i !== visible}
              onAnimationEnd={() => setSettled(i)}>
              <Photograph
                photo={slide.photo}
                sizes='(max-width: 760px) 148vw, 100vw'
                priority
                onLoad={incoming ? () => setLoaded(i) : undefined}
              />
            </span>
          );
        })}
      </Link>
      <div className='caption'>
        <div className='location small'>
          <span>Nina Lange</span>
          <br />
          NSW South Coast &amp; Canberra
        </div>
        <h2 aria-live={playing ? 'off' : 'polite'}>
          <Link href={href} {...linkFocus}>
            {label} <Arrow diagonal />
          </Link>
        </h2>
        <Counter
          index={index}
          count={slides.length}
          label='collection'
          onChange={setIndex}
          playing={playing}
          suspended={linkFocused}
          onToggle={() => setPlaying(value => !value)}
        />
      </div>
    </section>
  );
}
