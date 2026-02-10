import React, { useState, useEffect } from 'react';
import { getOptimizedImageUrl } from '@/utils/performance';

interface OptimizedImageProps
  extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  lazyLoad?: boolean;
  withBlur?: boolean;
}

/**
 * OptimizedImage component that handles:
 * - Lazy loading with Intersection Observer
 * - Automatic WebP format detection
 * - Loading placeholder/blur effect
 * - Proper image dimensions for CLS prevention
 */
export const OptimizedImage = React.forwardRef<HTMLImageElement, OptimizedImageProps>(
  ({ 
    src, 
    alt, 
    lazyLoad = true, 
    withBlur = false,
    className = '',
    ...props 
  }, ref) => {
    const [imageSrc, setImageSrc] = useState<string>(lazyLoad ? '' : src);
    const [isLoaded, setIsLoaded] = useState(false);
    const [imageRef, setImageRef] = React.useState<HTMLImageElement | null>(null);

    // Handle ref forwarding
    React.useImperativeHandle(ref, () => imageRef as HTMLImageElement);

    useEffect(() => {
      if (!lazyLoad) {
        setImageSrc(getOptimizedImageUrl(src));
        return;
      }

      if (!imageRef) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setImageSrc(getOptimizedImageUrl(src));
              observer.unobserve(imageRef);
            }
          });
        },
        {
          rootMargin: '50px',
        }
      );

      observer.observe(imageRef);

      return () => {
        observer.disconnect();
      };
    }, [lazyLoad, src, imageRef]);

    const handleLoad = () => {
      setIsLoaded(true);
    };

    return (
      <img
        ref={setImageRef}
        src={imageSrc}
        alt={alt}
        loading={lazyLoad ? 'lazy' : 'eager'}
        className={`
          ${withBlur && !isLoaded ? 'blur-sm' : ''}
          ${isLoaded ? '' : 'bg-gray-200'}
          transition-all duration-300
          ${className}
        `}
        onLoad={handleLoad}
        {...props}
      />
    );
  }
);

OptimizedImage.displayName = 'OptimizedImage';

export default OptimizedImage;
