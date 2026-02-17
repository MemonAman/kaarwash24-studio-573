import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function GsapShimmerBackground({ className = "" }: { className?: string }) {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!containerRef.current) return;
        const ctx = gsap.context(() => {
            // Animate broad, sweeping light beams
            gsap.to(".light-sweep", {
                xPercent: 200, // Sweep much further to ensure it clears
                duration: 5,
                repeat: -1,
                ease: "power1.inOut",
                stagger: {
                    amount: 2,
                    from: "start"
                }
            });

            // Gentle pulse of the background gradient
            gsap.to(".bg-gradient-pulse", {
                opacity: 0.6,
                duration: 4,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut"
            });

        }, containerRef);
        return () => ctx.revert();
    }, []);

    // Unique pattern ID
    const patternId = useRef(`grid-shimmer-${Math.random().toString(36).substr(2, 9)}`).current;

    return (
        <div ref={containerRef} className={`absolute inset-0 overflow-hidden pointer-events-none z-0 bg-white ${className}`}>
            {/* 
                Concept: "Premium Showroom"
                Bright, clean, with moving reflections.
             */}

            {/* Base Gradient - Silver/Metallic feel */}
            <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-white to-gray-100" />

            {/* Pulsing Accent Glow */}
            <div className="bg-gradient-pulse absolute top-[-20%] right-[-10%] w-[60%] h-[60%] bg-accent/10 blur-[100px] rounded-full opacity-30" />
            <div className="bg-gradient-pulse absolute bottom-[-20%] left-[-10%] w-[50%] h-[50%] bg-blue-100/40 blur-[80px] rounded-full opacity-30" style={{ animationDelay: "2s" }} />

            {/* Moving Light Beams / Reflections - Clearly visible */}
            <div className="absolute inset-0 -skew-x-12 opacity-50">
                {/* Beam 1: Wide & Soft */}
                <div className="light-sweep absolute top-0 bottom-0 left-[-100%] w-[40%] bg-gradient-to-r from-transparent via-white to-transparent blur-md opacity-80" />

                {/* Beam 2: Narrow & Sharp (High gloss) */}
                <div
                    className="light-sweep absolute top-0 bottom-0 left-[-80%] w-[5%] bg-gradient-to-r from-transparent via-accent/30 to-transparent blur-sm"
                    style={{ opacity: 0.8 }}
                />
            </div>

            {/* Grid overlay for structure (subtle but present) */}
            <svg className="absolute inset-0 w-full h-full opacity-[0.05] text-primary">
                <defs>
                    <pattern id={patternId} width="40" height="40" patternUnits="userSpaceOnUse">
                        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="1" />
                    </pattern>
                </defs>
                <rect width="100%" height="100%" fill={`url(#${patternId})`} />
            </svg>
        </div>
    );
}
