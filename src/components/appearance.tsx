'use client';

import { useEffect, useRef } from 'react';
import { themeKey } from '@/lib/utils';

function chooseTheme(value: string) {
  const { dataset } = document.documentElement;
  if (value === 'system') delete dataset.theme;
  else dataset.theme = value;

  try {
    if (value === 'system') localStorage.removeItem(themeKey);
    else localStorage.setItem(themeKey, value);
  } catch {
    // The current page can still use the selection when storage is blocked.
  }
}

export function Appearance() {
  const select = useRef<HTMLSelectElement>(null);

  useEffect(() => {
    if (select.current) {
      select.current.value = document.documentElement.dataset.theme ?? 'system';
    }
  }, []);

  return (
    <label className='appearance' title='Appearance'>
      <svg
        aria-hidden='true'
        viewBox='0 0 24 24'
        fill='none'
        stroke='currentColor'
        strokeWidth='1.6'>
        <circle cx='12' cy='12' r='9' />
        <path fill='currentColor' stroke='none' d='M12 3a9 9 0 0 0 0 18Z' />
      </svg>
      <select
        ref={select}
        aria-label='Appearance'
        onChange={event => chooseTheme(event.currentTarget.value)}>
        <option value='system'>System</option>
        <option value='light'>Light</option>
        <option value='dark'>Dark</option>
      </select>
    </label>
  );
}
