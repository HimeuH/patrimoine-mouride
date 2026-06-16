import React, { useEffect, useState } from 'react';
import clsx from 'clsx';
import useIntersectionObserver from '@/hooks/useIntersectionObserver';

type ProgressiveImageProps = {
  src: string;
  thumbnail?: string;
  alt: string;
  className?: string;
  aspectRatio?: string;
};

export default function ProgressiveImage({
  src,
  thumbnail,
  alt,
  className,
  aspectRatio,
}: ProgressiveImageProps) {
  const { ref, isIntersecting } = useIntersectionObserver({ rootMargin: '120px' });
  const [showHighRes, setShowHighRes] = useState(false);
  const [isHighResLoaded, setHighResLoaded] = useState(false);

  useEffect(() => {
    if (isIntersecting) {
      setShowHighRes(true);
    }
  }, [isIntersecting]);

  return (
    <div
      ref={ref}
      className={clsx(
        'relative h-full w-full overflow-hidden rounded-2xl bg-zinc-200',
        aspectRatio,
      )}
    >
      {thumbnail && (
        <img
          src={thumbnail}
          alt={alt}
          className={clsx(
            'absolute inset-0 h-full w-full object-cover blur-sm transition-opacity duration-500',
            isHighResLoaded ? 'opacity-0' : 'opacity-100',
          )}
          loading="lazy"
        />
      )}
      {showHighRes && (
        <img
          src={src}
          alt={alt}
          onLoad={() => setHighResLoaded(true)}
          className={clsx(
            'absolute inset-0 h-full w-full object-cover transition-opacity duration-500',
            isHighResLoaded ? 'opacity-100' : 'opacity-0',
            className,
          )}
          loading="lazy"
        />
      )}
      {!isHighResLoaded && !thumbnail && (
        <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-zinc-200 via-zinc-100 to-zinc-200" />
      )}
    </div>
  );
}
