import { useState } from 'react';
import { RadioTower } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  loading = 'lazy',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#0B192C] bg-engineering-grid-dark text-[#F8FAFC] p-6 ${className}`}
      >
        <RadioTower className="w-10 h-10 text-[#F97316] mb-3" strokeWidth={1.5} aria-hidden="true" />
        {fallbackTitle && (
          <span className="font-display text-sm font-semibold text-center text-[#F8FAFC]/90 max-w-xs">
            {fallbackTitle}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}

