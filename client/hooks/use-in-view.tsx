import { useEffect, useRef } from "react";

export function useInView(options = {}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        // Get animation duration from style attribute or use default
        const element = entry.target as HTMLElement;
        const duration = element.style.animationDuration || "750ms";

        // Apply animation styles and class
        element.style.animation = `slide-in-left ${duration} cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards`;
        element.style.opacity = "1"; // Ensure final state is visible

        // Unobserve to prevent repeated animations
        observer.unobserve(entry.target);
      }
    }, {
      threshold: 0.1,
      ...options,
    });

    if (ref.current) {
      // Set initial state to hidden
      ref.current.style.opacity = "0";
      ref.current.style.transform = "translateX(-40px)";
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  return ref;
}
