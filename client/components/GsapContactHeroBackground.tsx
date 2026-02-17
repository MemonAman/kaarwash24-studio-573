import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function GsapContactHeroBackground({ className = "" }: { className?: string }) {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!containerRef.current) return;

        const ctx = gsap.context(() => {
            // 1. Expanding "Ripples" or Signal Waves
            gsap.to(".signal-wave", {
                scale: 4,
                opacity: 0,
                duration: 4,
                repeat: -1,
                stagger: 1,
                ease: "power1.out",
                transformOrigin: "center"
            });

            // 2. Floating "Satellites" or Nodes
            gsap.to(".satellite-node", {
                rotation: 360,
                duration: 20,
                repeat: -1,
                ease: "linear",
                transformOrigin: "center 150px" // Orbit radius
            });

            // 3. Connecting Lines drawing
            gsap.to(".connect-line", {
                strokeDashoffset: 0,
                duration: 2,
                repeat: -1,
                yoyo: true,
                repeatDelay: 1,
                ease: "power2.inOut"
            });

        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <div
            ref={containerRef}
            className={`absolute inset-0 overflow-hidden pointer-events-none z-0 ${className}`}
        >
            {/* Deep Blue/Primary Gradient Base */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/90 to-accent/20" />

            {/* Central Signal Emitter */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-0 h-0">
                <div className="signal-wave absolute -top-10 -left-10 w-20 h-20 border border-white/20 rounded-full" />
                <div className="signal-wave absolute -top-10 -left-10 w-20 h-20 border border-white/20 rounded-full" style={{ animationDelay: "1s" }} />
                <div className="signal-wave absolute -top-10 -left-10 w-20 h-20 border border-white/10 rounded-full" style={{ animationDelay: "2s" }} />
            </div>

            {/* Orbiting Nodes (Satellites) */}
            <div className="absolute top-1/2 left-1/2 w-0 h-0">
                {[...Array(4)].map((_, i) => (
                    <div
                        key={i}
                        className="satellite-node absolute"
                        style={{ transform: `rotate(${i * 90}deg)` }}
                    >
                        {/* The actual dot being orbited */}
                        <div className="w-3 h-3 bg-accent rounded-full shadow-[0_0_10px_rgba(0,167,157,0.8)] -mt-1.5 -ml-1.5" />
                    </div>
                ))}
            </div>

            {/* Abstract Map Grid */}
            <svg
                className="absolute w-full h-full opacity-10"
                viewBox="0 0 1000 600"
                preserveAspectRatio="none"
            >
                <pattern id="grid" width="100" height="100" patternUnits="userSpaceOnUse">
                    <path d="M 100 0 L 0 0 0 100" fill="none" stroke="white" strokeWidth="0.5" />
                </pattern>
                <rect width="100%" height="100%" fill="url(#grid)" />

                {/* Connecting Lines */}
                <path className="connect-line" d="M 200 100 L 500 300 L 800 100" stroke="white" strokeWidth="1" fill="none" strokeDasharray="600" strokeDashoffset="600" opacity="0.3" />
                <path className="connect-line" d="M 200 500 L 500 300 L 800 500" stroke="white" strokeWidth="1" fill="none" strokeDasharray="600" strokeDashoffset="600" opacity="0.3" style={{ animationDelay: "1s" }} />
            </svg>

            {/* Soft Glow */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/20 rounded-full blur-[100px]" />
        </div>
    );
}
