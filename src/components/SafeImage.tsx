import { useState } from 'react';
import { Dumbbell } from 'lucide-react';
import { cn } from '../lib/utils.ts';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  fallbackLabel?: string;
  loading?: 'lazy' | 'eager';
}

export function SafeImage({
  src,
  alt,
  className,
  containerClassName,
  fallbackLabel,
  loading = 'lazy',
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={cn(
          'flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#171717] via-[#121212] to-[#0D0D0D] text-[#BDBDBD] border border-[#303030]',
          containerClassName,
          className
        )}
      >
        <Dumbbell className="h-8 w-8 text-[#FF8500]" aria-hidden="true" />
        <span className="px-4 text-center text-xs font-medium text-[#BDBDBD]">
          {fallbackLabel || alt}
        </span>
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
      className={cn('block', className)}
    />
  );
}
