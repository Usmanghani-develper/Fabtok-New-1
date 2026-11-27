import React from 'react';

export interface ResponsiveImageConfig {
  src: string;
  webpSrc?: string;
  avifSrc?: string;
  srcSet?: string;
  webpSrcSet?: string;
  avifSrcSet?: string;
  sizes?: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
  decorative?: boolean;
}

interface OptimizedImageProps extends Omit<ResponsiveImageConfig, 'caption'> {
  /** Set true for above-the-fold hero images to disable lazy loading and prioritize LCP. */
  priority?: boolean;
  className?: string;
}

export function OptimizedImage({
  src,
  webpSrc,
  avifSrc,
  srcSet,
  webpSrcSet,
  avifSrcSet,
  sizes = '(max-width: 768px) 100vw, 800px',
  alt,
  width,
  height,
  decorative = false,
  priority = false,
  className = '',
}: OptimizedImageProps) {
  const effectiveAlt = decorative ? '' : alt;
  const imgProps: React.ImgHTMLAttributes<HTMLImageElement> = {
    src,
    srcSet,
    sizes: srcSet ? sizes : undefined,
    alt: effectiveAlt,
    width,
    height,
    loading: priority ? 'eager' : 'lazy',
    decoding: priority ? 'sync' : 'async',
    fetchPriority: priority ? 'high' : 'auto',
    referrerPolicy: 'no-referrer',
    'aria-hidden': decorative ? true : undefined,
    className,
  };

  const hasModernSources = Boolean(avifSrc || avifSrcSet || webpSrc || webpSrcSet);

  if (!hasModernSources) {
    return <img {...imgProps} />;
  }

  return (
    <picture>
      {(avifSrcSet || avifSrc) && (
        <source
          type="image/avif"
          srcSet={avifSrcSet ?? avifSrc}
          sizes={avifSrcSet ? sizes : undefined}
        />
      )}
      {(webpSrcSet || webpSrc) && (
        <source
          type="image/webp"
          srcSet={webpSrcSet ?? webpSrc}
          sizes={webpSrcSet ? sizes : undefined}
        />
      )}
      <img {...imgProps} />
    </picture>
  );
}
