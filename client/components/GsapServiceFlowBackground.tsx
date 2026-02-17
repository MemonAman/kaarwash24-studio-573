import { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface GsapServiceFlowBackgroundProps {
    className?: string;
    color?: string; // e.g. "blue", "purple", "emerald", "orange", "indigo"
}

export default function GsapServiceFlowBackground({ className = "", color = "blue" }: GsapServiceFlowBackgroundProps) {
    const containerRef = useRef<HTMLDivElement>(null);

    const getColor = (c: string) => {
        switch (c) {
            case 'blue': return '#3b82f6';
            case 'purple': return '#a855f7';
            case 'emerald': return '#10b981';
            case 'orange': return '#f97316';
            case 'indigo': return '#6366f1';
            default: return '#3b82f6';
        }
    };

    const mainColor = getColor(color);

    useEffect(() => {
        if (!containerRef.current) return;
        const ctx = gsap.context(() => {
            // High-end "Service Flow" Animation
            // Simulates liquid/air flow or cleaning motion.

            // 1. Large gradient orbs moving slowly
            gsap.to(".flow-orb", {
                x: "random(-100, 100)",
                y: "random(-50, 50)",
                scale: "random(0.8, 1.2)",
                duration: "random(10, 20)",
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
                stagger: 2
            });

            // 2. Rotating shimmer lines
            gsap.to(".flow-line", {
                rotation: 360,
                transformOrigin: "center",
                duration: 60,
                repeat: - 1,
                ease: "none"
            });

        }, containerRef);
        return () => ctx.revert();
    }, [mainColor]);

    return (
        <div ref={containerRef} className={`absolute inset-0 overflow-hidden pointer-events-none z-0 ${className}`}>
            {/* Background Base */}
            <div className="absolute inset-0 bg-white/40 backdrop-blur-[1px]" />

            {/* Moving Flow Orbs */}
            <div className="absolute top-[-50%] left-[-20%] w-[80%] h-[200%] bg-gradient-to-br from-transparent via-[var(--flow-color)] to-transparent opacity-10 blur-3xl flow-orb" style={{ '--flow-color': mainColor } as any} />

            <div className="absolute top-[20%] right-[-20%] w-[60%] h-[150%] bg-gradient-to-bl from-transparent via-[var(--flow-color)] to-transparent opacity-10 blur-3xl flow-orb" style={{ '--flow-color': mainColor, animationDelay: '-5s' } as any} />

            {/* Decorative Lines */}
            <svg className="absolute inset-0 w-full h-full opacity-20 flow-line">
                <circle cx="50%" cy="50%" r="40%" fill="none" stroke={mainColor} strokeWidth="1" strokeDasharray="10 20" opacity="0.5" />
                <circle cx="50%" cy="50%" r="30%" fill="none" stroke={mainColor} strokeWidth="0.5" strokeDasharray="5 10" opacity="0.3" />
            </svg>

            {/* Subtle particle dusting */}
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjZmZmIiAvPgo8cmVjdCB3aWR0aD0iMSIgaGVpZ2h0PSIxIiBmaWxsPSIjMDAwIiBvcGFjaXR5PSIwLjAyIiAvPjwvc3ZnPg==')] opacity-20" />
        </div>
    );
}
