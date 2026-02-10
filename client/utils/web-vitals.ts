/**
 * Web Vitals tracking for Lighthouse performance metrics
 * Tracks CLS, FCP, FID, LCP, TTFB
 */

export interface WebVitalsMetric {
  name: 'CLS' | 'FCP' | 'FID' | 'LCP' | 'TTFB' | 'INP';
  value: number;
  rating: 'good' | 'needs-improvement' | 'poor';
  delta?: number;
  id: string;
}

// Thresholds for Web Vitals ratings
const RATINGS = {
  CLS: { good: 0.1, needsImprovement: 0.25 },
  FCP: { good: 1800, needsImprovement: 3000 },
  LCP: { good: 2500, needsImprovement: 4000 },
  FID: { good: 100, needsImprovement: 300 },
  INP: { good: 200, needsImprovement: 500 },
  TTFB: { good: 600, needsImprovement: 1200 },
};

function getRating(metric: string, value: number): 'good' | 'needs-improvement' | 'poor' {
  const thresholds = RATINGS[metric as keyof typeof RATINGS];
  if (!thresholds) return 'poor';
  
  if (value <= thresholds.good) return 'good';
  if (value <= thresholds.needsImprovement) return 'needs-improvement';
  return 'poor';
}

// Store metrics globally
const metrics: Map<string, WebVitalsMetric> = new Map();

/**
 * Observe Largest Contentful Paint (LCP)
 * Target: < 2.5s (good), < 4s (needs improvement)
 */
export function observeLCP(): void {
  if (!('PerformanceObserver' in window)) return;

  try {
    const observer = new PerformanceObserver((list) => {
      const entries = list.getEntries();
      const lastEntry = entries[entries.length - 1] as any;
      
      const value = Math.round(lastEntry.renderTime || lastEntry.loadTime);
      const metric: WebVitalsMetric = {
        name: 'LCP',
        value,
        rating: getRating('LCP', value),
        id: 'LCP',
      };
      
      metrics.set('LCP', metric);
      logMetric(metric);
    });

    observer.observe({ entryTypes: ['largest-contentful-paint'] });
    
    // Cleanup: stop observing after page is interactive
    if (document.readyState === 'complete') {
      observer.disconnect();
    } else {
      window.addEventListener('load', () => {
        setTimeout(() => observer.disconnect(), 10000);
      });
    }
  } catch (e) {
    console.warn('LCP observation failed:', e);
  }
}

/**
 * Observe First Contentful Paint (FCP)
 * Target: < 1.8s (good), < 3s (needs improvement)
 */
export function observeFCP(): void {
  if (!('PerformanceObserver' in window)) return;

  try {
    const observer = new PerformanceObserver((list) => {
      const entries = list.getEntries();
      
      entries.forEach((entry) => {
        if (entry.name === 'first-contentful-paint') {
          const value = Math.round(entry.startTime);
          const metric: WebVitalsMetric = {
            name: 'FCP',
            value,
            rating: getRating('FCP', value),
            id: 'FCP',
          };
          
          metrics.set('FCP', metric);
          logMetric(metric);
          observer.disconnect();
        }
      });
    });

    observer.observe({ entryTypes: ['paint'] });
  } catch (e) {
    console.warn('FCP observation failed:', e);
  }
}

/**
 * Observe Cumulative Layout Shift (CLS)
 * Target: < 0.1 (good), < 0.25 (needs improvement)
 */
export function observeCLS(): void {
  if (!('PerformanceObserver' in window)) return;

  let clsValue = 0;

  try {
    const observer = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (!(entry as any).hadRecentInput) {
          clsValue += (entry as any).value;
        }
      }
      
      const metric: WebVitalsMetric = {
        name: 'CLS',
        value: Math.round(clsValue * 10000) / 10000,
        rating: getRating('CLS', clsValue),
        id: 'CLS',
      };
      
      metrics.set('CLS', metric);
    });

    observer.observe({ entryTypes: ['layout-shift'] });
    
    // Report CLS when the page is hidden
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') {
        const metric = metrics.get('CLS');
        if (metric) {
          logMetric(metric);
        }
      }
    });
  } catch (e) {
    console.warn('CLS observation failed:', e);
  }
}

/**
 * Observe Time to First Byte (TTFB)
 * Indicates server response performance
 */
export function observeTTFB(): void {
  if (!('PerformanceObserver' in window)) return;

  try {
    const observer = new PerformanceObserver((list) => {
      const entries = list.getEntries();
      
      entries.forEach((entry) => {
        const value = Math.round((entry as any).responseStart);
        const metric: WebVitalsMetric = {
          name: 'TTFB',
          value,
          rating: getRating('TTFB', value),
          id: 'TTFB',
        };
        
        metrics.set('TTFB', metric);
        logMetric(metric);
        observer.disconnect();
      });
    });

    observer.observe({ entryTypes: ['navigation'] });
  } catch (e) {
    console.warn('TTFB observation failed:', e);
  }
}

/**
 * Log metric to console and analytics
 */
export function logMetric(metric: WebVitalsMetric): void {
  // Log to console in development
  if (process.env.NODE_ENV === 'development') {
    const ratingEmoji = {
      good: '✅',
      'needs-improvement': '⚠️',
      poor: '❌',
    };
    
    console.log(
      `${ratingEmoji[metric.rating]} ${metric.name}: ${metric.value}ms (${metric.rating})`
    );
  }

  // Send to Vercel Analytics or your analytics service
  if (typeof window !== 'undefined' && 'gtag' in window) {
    (window as any).gtag?.('event', metric.name, {
      event_category: 'Web Vitals',
      value: Math.round(metric.value),
      event_label: metric.rating,
    });
  }
}

/**
 * Initialize all web vitals observers
 */
export function initWebVitals(): void {
  observeFCP();
  observeLCP();
  observeCLS();
  observeTTFB();
}

/**
 * Get all collected metrics
 */
export function getMetrics(): WebVitalsMetric[] {
  return Array.from(metrics.values());
}

/**
 * Get average performance rating
 */
export function getAverageRating(): string {
  const allMetrics = getMetrics();
  if (allMetrics.length === 0) return 'N/A';

  const ratings = {
    good: 0,
    'needs-improvement': 0,
    poor: 0,
  };

  allMetrics.forEach((m) => {
    ratings[m.rating]++;
  });

  const goodPercentage = (ratings.good / allMetrics.length) * 100;
  
  if (goodPercentage >= 80) return 'Excellent';
  if (goodPercentage >= 60) return 'Good';
  if (goodPercentage >= 40) return 'Fair';
  return 'Poor';
}
