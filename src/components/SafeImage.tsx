import React, { useState } from 'react';
import { Building2 } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  fallbackTitle?: string;
}

export function SafeImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  priority = false,
  fallbackTitle,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="w-full h-full bg-[#101D2C] text-white flex flex-col items-center justify-center p-6 text-center border border-[#1E3148]"
      >
        <Building2 className="w-8 h-8 text-[#D4A437] mb-3" strokeWidth={1.5} />
        <p className="font-display text-sm font-semibold tracking-tight text-white">
          {fallbackTitle || 'F.K Construction Ltd'}
        </p>
        <p className="text-xs text-slate-300 mt-1 max-w-xs">{alt}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
