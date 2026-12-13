'use client';

import { useRef, useState } from 'react';
import type { Photo } from '@/lib/photos';
import { Counter } from './counter';
import { Photograph } from './photograph';

export function Portfolio({
  photos,
  label,
}: {
  photos: Photo[];
  label: string;
}) {
  const viewer = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const index = active ?? 0;
  const remaining = photos.slice(6);

  function tile(photo: Photo, i: number) {
    const ratio = photo.width / photo.height;
    return (
      <a
        href={photo.src}
        key={photo.src}
        aria-haspopup='dialog'
        style={{ flexGrow: ratio, flexBasis: ratio * 25 + '%' }}
        onClick={event => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
            return;
          event.preventDefault();
          event.currentTarget.focus({ preventScroll: true });
          setActive(i);
          viewer.current?.showModal();
        }}>
        <Photograph
          photo={photo}
          sizes={
            i < 2
              ? '(max-width: 760px) 92vw, 64vw'
              : '(max-width: 760px) 92vw, 43vw'
          }
          priority={i === 0}
        />
      </a>
    );
  }

  return (
    <section className='portfolio' aria-label={label + ' photographs'}>
      <div className='selection'>
        {[0, 2, 4].map(start => (
          <div className='prints' key={start}>
            {photos
              .slice(start, start + 2)
              .map((photo, i) => tile(photo, start + i))}
          </div>
        ))}
      </div>
      <details id='more-photos'>
        <summary>
          <span className='photo-preview' aria-hidden='true'>
            {remaining.slice(0, 3).map(photo => (
              <Photograph key={photo.src} photo={photo} sizes='30vw' />
            ))}
          </span>
          <span className='photo-toggle'>
            <span className='show-photos'>
              Show {remaining.length} more photos
            </span>
            <span className='hide-photos'>Show fewer photos</span>
          </span>
        </summary>
        <div className='prints'>
          {remaining.map((photo, i) => tile(photo, i + 6))}
        </div>
      </details>
      <dialog
        ref={viewer}
        onClose={() => {
          setPlaying(false);
          setActive(null);
        }}
        aria-label={label + ' photographs'}
        onKeyDown={event => {
          if (event.key === 'ArrowLeft')
            setActive((index + photos.length - 1) % photos.length);
          if (event.key === 'ArrowRight')
            setActive((index + 1) % photos.length);
        }}>
        <div className='viewer'>
          <div className='viewer-bar'>
            <span className='small'>{label}</span>
            <button type='button' onClick={() => viewer.current?.close()}>
              Close <span aria-hidden='true'>&times;</span>
            </button>
          </div>
          {active !== null && (
            <Photograph photo={photos[active]} sizes='92vw' priority />
          )}
          <Counter
            index={index}
            count={photos.length}
            label='photograph'
            onChange={setActive}
            playing={playing}
            onToggle={() => setPlaying(value => !value)}
          />
        </div>
      </dialog>
    </section>
  );
}
