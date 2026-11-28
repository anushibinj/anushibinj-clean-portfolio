'use client';

import { useEffect, useState } from 'react';

const order = ['system', 'light', 'dark'] as const;
type Mode = (typeof order)[number];

const icons: Record<Mode, string> = {
  system: 'M3 4h18v12H3zM8 20h8M12 16v4',
  light:
    'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4',
  dark: 'M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z',
};

export function ThemeToggle() {
  const [mode, setMode] = useState<Mode>('system');

  useEffect(() => {
    try {
      const saved = localStorage.getItem('theme');
      if (saved === 'light' || saved === 'dark') setMode(saved);
    } catch {}
  }, []);

  function next() {
    const m = order[(order.indexOf(mode) + 1) % order.length];
    setMode(m);
    const root = document.documentElement;
    try {
      if (m === 'system') {
        root.removeAttribute('data-theme');
        localStorage.removeItem('theme');
      } else {
        root.setAttribute('data-theme', m);
        localStorage.setItem('theme', m);
      }
    } catch {}
  }

  return (
    <button
      type="button"
      onClick={next}
      aria-label={`Theme: ${mode}. Click to change.`}
      title={`Theme: ${mode}`}
      className="flex h-9 w-9 items-center justify-center rounded-full text-ink2 hover:text-ink"
    >
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d={icons[mode]} />
      </svg>
    </button>
  );
}
