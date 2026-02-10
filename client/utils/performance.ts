/**
 * Performance utilities for optimizing images, fonts, and tracking metrics
 */

// Optimize image URLs by converting to WebP when possible
export function getOptimizedImageUrl(url: string, options?: { width?: number; height?: number; format?: 'webp' | 'avif' }): string {
  if (!url) return url;
  
  // For builder.io URLs, add WebP format optimization
  if (url.includes('builder.io') && url.includes('format=webp')) {
    return url;
  }
  
  // For external CDN URLs that support query params
  if (url.includes('?')) {
    return url + (options?.format ? `&fmt=${options.format}` : '');
  }
  
  return url;
}

// Preload critical images
export function preloadImage(url: string): void {
  if (typeof document === 'undefined') return;
  
  const link = document.createElement('link');
  link.rel = 'preload';
  link.as = 'image';
  link.href = url;
  document.head.appendChild(link);
}

// Preload fonts
export function preloadFont(url: string, as: string = 'font'): void {
  if (typeof document === 'undefined') return;
  
  const link = document.createElement('link');
  link.rel = 'preload';
  link.as = as;
  link.href = url;
  if (as === 'font') {
    link.crossOrigin = 'anonymous';
  }
  document.head.appendChild(link);
}

// Report Web Vitals to analytics
interface WebVitalsMetric {
  name: string;
  value: number;
  rating?: 'good' | 'needs-improvement' | 'poor';
  delta?: number;
  id: string;
  navigationType?: string;
}

export function reportWebVitals(metric: WebVitalsMetric): void {
  // Log to console in development
  if (process.env.NODE_ENV === 'development') {
    console.log(`${metric.name}:`, metric.value.toFixed(2), metric.rating || '');
  }
  
  // Send to analytics service in production
  if (process.env.NODE_ENV === 'production' && typeof window !== 'undefined') {
    // You can integrate with services like Google Analytics, Vercel Analytics, etc.
    if ('gtag' in window) {
      (window as any).gtag('event', metric.name, {
        event_category: 'Web Vitals',
        event_label: metric.id,
        value: Math.round(metric.value),
      });
    }
  }
}

// Lazy load images using Intersection Observer
export function setupLazyLoading(): void {
  if (typeof document === 'undefined' || !('IntersectionObserver' in window)) {
    return;
  }

  const imageObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const img = entry.target as HTMLImageElement;
        if (img.dataset.src) {
          img.src = img.dataset.src;
          img.removeAttribute('data-src');
          imageObserver.unobserve(img);
        }
      }
    });
  }, {
    rootMargin: '50px',
  });

  // Observe all images with data-src attribute
  document.querySelectorAll('img[data-src]').forEach((img) => {
    imageObserver.observe(img);
  });
}

// Defer non-critical CSS
export function deferNonCriticalCSS(): void {
  if (typeof document === 'undefined') return;

  const links = document.querySelectorAll('link[data-defer="true"]');
  links.forEach((link) => {
    const href = link.getAttribute('href');
    if (href) {
      const newLink = document.createElement('link');
      newLink.rel = 'stylesheet';
      newLink.href = href;
      document.head.appendChild(newLink);
    }
  });
}

// Detect if user prefers reduced motion
export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

// Optimize Framer Motion based on user preferences
export function getFramerMotionConfig() {
  const prefersReduced = prefersReducedMotion();
  
  if (prefersReduced) {
    return {
      initial: false,
      animate: false,
      exit: false,
      transition: { duration: 0 },
    };
  }
  
  return {};
}
