import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function GsapFranchiseHeroBackground({ className = "" }: { className?: string }) {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!containerRef.current) return;

        const ctx = gsap.context(() => {
            // 1. Floating Orbs/Nodes Animation (Franchise Network)
            gsap.to(".network-node", {
                y: "random(-20, 20)",
                x: "random(-15, 15)",
                scale: "random(0.9, 1.1)",
                opacity: "random(0.4, 0.7)",
                duration: "random(3, 6)",
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
                stagger: {
                    amount: 2,
                    from: "random"
                }
            });

            // 2. Connecting Lines Drawing Effect
            gsap.fromTo(".network-line",
                { strokeDasharray: 200, strokeDashoffset: 200, opacity: 0 },
                {
                    strokeDashoffset: 0,
                    opacity: 0.3,
                    duration: 2,
                    stagger: 0.2,
                    ease: "power2.out"
                }
            );

            // 3. Subtle Upward Drift for "Growth"
            gsap.to(".growth-particle", {
                y: "-=100", // Move up
                opacity: 0,
                duration: "random(5, 10)",
                repeat: -1,
                ease: "none",
                modifiers: {
                    opacity: (y: string) => {
                        // Fade out as it goes up
                        return 1 - parseFloat(y) / -100;
                    }
                },
                stagger: {
                    amount: 5,
                    from: "random"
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
            {/* Base Gradient */}
            {/* Base Gradient - Removed */}
            <div className="absolute inset-0 bg-transparent" />

            {/* SVG Network Overlay */}
            <svg
                className="absolute w-full h-full top-0 left-0 opacity-40"
                viewBox="0 0 1000 600"
                preserveAspectRatio="xMidYMid slice"
                xmlns="http://www.w3.org/2000/svg"
            >
                {/* Connecting Lines - Representing Network */}
                <g className="stroke-accent" strokeWidth="1" fill="none">
                    <path className="network-line" d="M 200 400 L 350 300" />
                    <path className="network-line" d="M 350 300 L 500 400" />
                    <path className="network-line" d="M 500 400 L 650 250" />
                    <path className="network-line" d="M 650 250 L 800 350" />
                    <path className="network-line" d="M 350 300 L 650 250" />
                    <path className="network-line" d="M 200 400 L 500 400" />
                </g>

                {/* Nodes - Representing Locations */}
                <circle cx="200" cy="400" r="6" className="network-node fill-accent" />
                <circle cx="350" cy="300" r="8" className="network-node fill-primary" />
                <circle cx="500" cy="400" r="10" className="network-node fill-accent" />
                <circle cx="650" cy="250" r="7" className="network-node fill-primary" />
                <circle cx="800" cy="350" r="5" className="network-node fill-accent" />

                {/* Floating "Growth" Particles */}
                {[...Array(8)].map((_, i) => (
                    <circle
                        key={i}
                        cx={Math.random() * 1000}
                        cy={500 + Math.random() * 100}
                        r={Math.random() * 3 + 1}
                        className="growth-particle fill-accent/40"
                    />
                ))}
            </svg>

            {/* Soft Blurred Orbs for Depth */}
            <div className="absolute top-[10%] right-[10%] w-64 h-64 bg-accent/5 rounded-full blur-[80px]" />
            <div className="absolute bottom-[10%] left-[10%] w-80 h-80 bg-blue-400/5 rounded-full blur-[100px]" />
        </div>
    );
}
