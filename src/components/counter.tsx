import { useEffect } from 'react';
import { Arrow } from './arrow';

const slideDuration = 6000;

function number(n: number) {
  return String(n).padStart(2, '0');
}

export function Counter({
  index,
  count,
  label,
  onChange,
  playing,
  suspended = false,
  onToggle,
}: {
  index: number;
  count: number;
  label: string;
  onChange: (index: number) => void;
  playing: boolean;
  suspended?: boolean;
  onToggle: () => void;
}) {
  const next = (index + 1) % count;
  useEffect(() => {
    if (!playing || suspended) return;
    const timer = window.setTimeout(() => onChange(next), slideDuration);
    return () => window.clearTimeout(timer);
  }, [playing, suspended, next, onChange]);

  return (
    <div className='counter'>
      <span className='small' aria-live={playing ? 'off' : 'polite'}>
        {number(index + 1)} / {number(count)}
      </span>
      <div className='arrows'>
        <button
          type='button'
          aria-label={'Previous ' + label}
          onClick={() => onChange((index + count - 1) % count)}>
          <Arrow />
        </button>
        <button
          type='button'
          aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}
          onClick={onToggle}>
          <svg aria-hidden='true' viewBox='0 0 24 24' fill='currentColor'>
            <path
              d={playing ? 'M6 5h4v14H6zM14 5h4v14h-4z' : 'M7 4v16l13-8z'}
            />
          </svg>
        </button>
        <button
          type='button'
          aria-label={'Next ' + label}
          onClick={() => onChange(next)}>
          <Arrow />
        </button>
      </div>
    </div>
  );
}
