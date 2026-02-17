import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function GsapGridBackground({ className = "" }: { className?: string }) {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!containerRef.current) return;
        const ctx = gsap.context(() => {
            // Animate the grid movement (Slow Pan)
            gsap.to(".grid-pattern", {
                backgroundPosition: "40px 40px",
                duration: 3,
                repeat: -1,
                ease: "none"
            });
        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <div ref={containerRef} className={`absolute inset-0 overflow-hidden pointer-events-none z-0 bg-[#f8f9fa] ${className}`}>
            {/* 
                Concept: "Technical Blueprint Grid"
                Matches the user's reference image: Clean, light grid on white/off-white.
             */}

            {/* Animated Grid Layer */}
            <div
                className="grid-pattern absolute inset-0 w-full h-full"
                style={{
                    backgroundImage: `
                        linear-gradient(to right, rgba(0,0,0,0.08) 1px, transparent 1px),
                        linear-gradient(to bottom, rgba(0,0,0,0.08) 1px, transparent 1px)
                    `,
                    backgroundSize: '40px 40px',
                    // Start position
                    backgroundPosition: '0 0'
                }}
            />

            {/* Soft vignetting to fade edges slightly */}
            <div className="absolute inset-0 bg-gradient-to-b from-white/60 via-transparent to-white/60 pointer-events-none" />
        </div>
    );
}
