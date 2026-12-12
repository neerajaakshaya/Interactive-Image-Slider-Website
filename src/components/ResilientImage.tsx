import { useState } from 'react';
import { ImageOff } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
  decoding?: 'async' | 'sync' | 'auto';
  className?: string;
}

export function ResilientImage({
  src,
  alt,
  fallbackTitle = 'Plate unavailable',
  loading = 'eager',
  decoding = 'async',
  className = '',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <>
      <img
        src={src}
        alt={alt}
        loading={loading}
        decoding={decoding}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`${className} ${hasError ? 'opacity-0' : ''}`.trim()}
      />
      {hasError && (
        <div
          className="absolute inset-0 bg-gradient-to-br from-light-primary-container to-light-inverse-surface flex flex-col items-center justify-center gap-1 p-4 text-light-inverse-on-surface"
          role="img"
          aria-label={alt || fallbackTitle}
        >
          <ImageOff className="w-6 h-6 opacity-80" aria-hidden="true" />
          <span className="font-label text-[12px] leading-[16px] tracking-[0.5px]">
            {fallbackTitle}
          </span>
        </div>
      )}
    </>
  );
}
