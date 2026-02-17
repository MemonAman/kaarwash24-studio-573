import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function GsapLocationBackground({ className = "" }: { className?: string }) {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!containerRef.current) return;

        const ctx = gsap.context(() => {
            // 1. Radar "Scan" Effect
            gsap.to(".radar-scan", {
                rotation: 360,
                duration: 4,
                repeat: -1,
                transformOrigin: "center center",
                ease: "linear"
            });

            // 2. Popping Location "Pins"
            gsap.to(".location-pin", {
                scale: 1.2,
                opacity: 1,
                y: -10,
                duration: 1.5,
                repeat: -1,
                yoyo: true,
                stagger: {
                    amount: 2,
                    from: "random"
                },
                ease: "power2.out"
            });

            // 3. Grid Lines Glow
            gsap.to(".grid-line", {
                opacity: 0.8,
                duration: 2,
                repeat: -1,
                yoyo: true,
                stagger: {
                    grid: [5, 5],
                    from: "center",
                    amount: 1.5
                }
            });

        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <div
            ref={containerRef}
            className={`absolute inset-0 overflow-hidden pointer-events-none z-0 ${className}`}
        >
            {/* Map-like Base Color */}
            <div className="absolute inset-0 bg-blue-50/10" />

            {/* Grid Overlay */}
            <svg
                className="absolute w-full h-full opacity-20"
                viewBox="0 0 1000 600"
                preserveAspectRatio="none"
            >
                {/* Horizontal Grid Lines */}
                {[...Array(6)].map((_, i) => (
                    <line key={`h-${i}`} x1="0" y1={i * 100} x2="1000" y2={i * 100} stroke="hsl(var(--primary))" strokeWidth="0.5" className="grid-line" />
                ))}
                {/* Vertical Grid Lines */}
                {[...Array(10)].map((_, i) => (
                    <line key={`v-${i}`} x1={i * 100} y1="0" x2={i * 100} y2="600" stroke="hsl(var(--primary))" strokeWidth="0.5" className="grid-line" />
                ))}
            </svg>

            {/* Radar Scan Effect */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-accent/20 overflow-hidden opacity-30">
                <div className="radar-scan w-full h-full bg-gradient-to-tr from-transparent via-accent/10 to-transparent" />
            </div>

            {/* Location Pins */}
            {[...Array(5)].map((_, i) => (
                <div
                    key={i}
                    className="location-pin absolute w-4 h-4 bg-accent rounded-full border-2 border-white shadow-sm opacity-60"
                    style={{
                        left: Math.random() * 80 + 10 + '%',
                        top: Math.random() * 80 + 10 + '%',
                    }}
                >
                    <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-0.5 h-2 bg-accent" />
                </div>
            ))}

            {/* Center Target */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 border-2 border-primary rounded-full" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[1px] bg-primary/10" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[400px] w-[1px] bg-primary/10" />
        </div>
    );
}
