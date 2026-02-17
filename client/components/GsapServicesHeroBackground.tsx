import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function GsapServicesHeroBackground({ className = "" }: { className?: string }) {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!containerRef.current) return;

        const ctx = gsap.context(() => {
            // 1. Floating Shapes - slow, elegant movement
            gsap.to(".floating-shape", {
                y: "random(-40, 40)",
                x: "random(-40, 40)",
                rotation: "random(-15, 15)",
                duration: "random(4, 8)",
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
                stagger: {
                    amount: 2,
                    from: "random"
                }
            });

            // 2. Precision Scanning Lines
            gsap.to(".scan-line", {
                top: "100%",
                duration: 6,
                repeat: -1,
                ease: "none",
                stagger: 3
            });

            // 3. Subtle Pulse for glowing orbs
            gsap.to(".glow-orb", {
                scale: 1.2,
                opacity: 0.6,
                duration: 4,
                repeat: -1,
                yoyo: true,
                ease: "power1.inOut",
                stagger: 1
            });

            // 4. Rotating "Target" elements
            gsap.to(".rotating-target", {
                rotation: 360,
                duration: 25,
                repeat: -1,
                ease: "linear"
            });

        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <div
            ref={containerRef}
            className={`absolute inset-0 overflow-hidden pointer-events-none z-0 ${className}`}
        >
            {/* Soft Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-accent/5" />

            {/* Floating Geometric Shapes - representing precision and care */}
            <div className="absolute top-1/4 left-1/4 w-16 h-16 border-2 border-accent/20 rounded-xl floating-shape" />
            <div className="absolute top-3/4 left-1/3 w-12 h-12 border-2 border-primary/10 rounded-full floating-shape" />
            <div className="absolute top-1/2 right-1/4 w-20 h-20 border-2 border-accent/15 rounded-3xl floating-shape" />
            <div className="absolute bottom-10 right-1/3 w-14 h-14 border border-primary/20 rotate-45 floating-shape" />

            {/* Precision Lines */}
            <div className="scan-line absolute top-[-10%] left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
            <div className="scan-line absolute top-[-10%] left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-primary/20 to-transparent" style={{ animationDelay: "3s" }} />

            {/* Glowing Orbs */}
            <div className="glow-orb absolute top-1/3 right-1/4 w-60 h-60 bg-accent/10 rounded-full blur-[80px]" />
            <div className="glow-orb absolute bottom-1/4 left-1/5 w-80 h-80 bg-primary/5 rounded-full blur-[100px]" />

            {/* Abstract "Professional Care" Elements */}
            <svg
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] opacity-[0.03]"
                viewBox="0 0 100 100"
            >
                <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="0.1" className="text-primary" />
                <circle cx="50" cy="50" r="35" fill="none" stroke="currentColor" strokeWidth="0.05" className="text-accent" />
                <g className="rotating-target origin-center">
                    <line x1="50" y1="5" x2="50" y2="15" stroke="currentColor" strokeWidth="0.2" className="text-accent" />
                    <line x1="50" y1="85" x2="50" y2="95" stroke="currentColor" strokeWidth="0.2" className="text-accent" />
                    <line x1="5" y1="50" x2="15" y2="50" stroke="currentColor" strokeWidth="0.2" className="text-accent" />
                    <line x1="85" y1="50" x2="95" y2="50" stroke="currentColor" strokeWidth="0.2" className="text-accent" />
                </g>
            </svg>

            {/* Grid Pattern mask */}
            <div className="absolute inset-0 opacity-[0.05]"
                style={{
                    backgroundImage: 'linear-gradient(to right, #ccc 1px, transparent 1px), linear-gradient(to bottom, #ccc 1px, transparent 1px)',
                    backgroundSize: '40px 40px'
                }}
            />
        </div>
    );
}
