import React from 'react';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
}

export function BrandLogo({ variant = 'dark' }: BrandLogoProps) {
  const primaryText = variant === 'light' ? 'text-white' : 'text-[#101D2C]';
  const markBg = variant === 'light' ? '#1A2D42' : '#101D2C';

  return (
    <span className="inline-flex items-center gap-3 whitespace-nowrap shrink-0">
      <svg
        width="36"
        height="36"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="64" height="64" fill={markBg} />
        <path d="M12 16L32 8L52 16" stroke="#D4A437" strokeWidth="3" strokeLinecap="square" />
        <path d="M16 22H28V26.5H21V31.5H27V36H21V48H16V22Z" fill="#FFFFFF" />
        <path d="M33 22H38V33L46 22H52L43 34L52.5 48H46.5L38 35.5V48H33V22Z" fill="#D4A437" />
        <rect x="12" y="52" width="40" height="2.5" fill="#D4A437" />
      </svg>
      <span className={`font-display text-base sm:text-lg font-bold tracking-tight ${primaryText}`}>
        F.K Construction Ltd
      </span>
    </span>
  );
}
