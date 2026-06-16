import React from 'react';

export function Spinner({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const map = { sm: 18, md: 28, lg: 40 } as const;
  const px = map[size];
  return (
    <svg
      className="animate-spin text-mcn-primary"
      width={px}
      height={px}
      viewBox="0 0 24 24"
      aria-label="loading"
      role="status"
    >
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"></path>
    </svg>
  );
}

export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      className={
        'animate-[shimmer] bg-gradient-to-r from-zinc-200 via-zinc-100 to-zinc-200 bg-[length:1000px_100%] ' +
        (className || 'h-4 w-24 rounded')
      }
      aria-hidden
    />
  );
}

export default Spinner;

