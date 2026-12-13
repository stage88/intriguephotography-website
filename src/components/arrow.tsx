export function Arrow({ diagonal = false }) {
  return (
    <svg
      aria-hidden='true'
      viewBox={diagonal ? '0 0 20 20' : '0 0 32 18'}
      fill='none'
      stroke='currentColor'
      strokeWidth='1.45'>
      <path d={diagonal ? 'M3 17 17 3M4 3h13v13' : 'M1 9h29m-8-8 8 8-8 8'} />
    </svg>
  );
}
