'use client';

import { useState } from 'react';
import { Dumbbell, User } from 'lucide-react';

interface AvaImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackType?: 'gym' | 'avatar';
}

export function AvaImage({ src, alt, className = '', fallbackType = 'gym' }: AvaImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-gradient-to-br from-light-surface-container-low to-light-surface-variant text-light-primary ${className}`}
      >
        {fallbackType === 'avatar' ? (
          <User className="w-5 h-5 opacity-70" aria-hidden="true" />
        ) : (
          <Dumbbell className="w-7 h-7 opacity-70" aria-hidden="true" />
        )}
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
