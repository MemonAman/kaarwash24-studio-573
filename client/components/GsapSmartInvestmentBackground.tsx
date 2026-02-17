import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function GsapSmartInvestmentBackground({ className = "" }: { className?: string }) {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!containerRef.current) return;

        const ctx = gsap.context(() => {
            // 1. Upward Chart Bars (Profit/Growth)
            gsap.to(".chart-bar", {
                scaleY: "random(1.2, 1.8)",
                duration: "random(2, 4)",
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
                stagger: 0.2,
                transformOrigin: "bottom center"
            });

            // 2. Floating Coins / Sparkles
            gsap.to(".coin-sparkle", {
                y: -100,
                rotation: 360,
                opacity: 0,
                duration: "random(3, 5)",
                repeat: -1,
                ease: "power1.out",
                stagger: {
                    amount: 2,
                    from: "random"
                }
            });

            // 3. Rotating "Badge" of Excellence which essentially draws attention
            gsap.to(".excellence-ring", {
                rotation: 360,
                duration: 20,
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
            {/* Golden/Premium Gradient Base */}
            <div className="absolute inset-0 bg-gradient-to-b from-white/95 via-yellow-50/20 to-white/90" />

            {/* SVG Overlay: Charts & Growth Symbols */}
            <svg
                className="absolute w-full h-full opacity-20"
                viewBox="0 0 1000 600"
                preserveAspectRatio="xMidYMid slice"
                xmlns="http://www.w3.org/2000/svg"
            >
                {/* Abstract Bar Chart expanding from bottom */}
                <g className="fill-accent/20" transform="translate(100, 450)">
                    <rect className="chart-bar" x="0" y="-50" width="40" height="50" rx="4" />
                    <rect className="chart-bar" x="60" y="-80" width="40" height="80" rx="4" />
                    <rect className="chart-bar" x="120" y="-120" width="40" height="120" rx="4" />
                    <rect className="chart-bar" x="180" y="-90" width="40" height="90" rx="4" />
                    <rect className="chart-bar" x="240" y="-160" width="40" height="160" rx="4" />
                </g>

                {/* Mirrored Chart on Right */}
                <g className="fill-accent/20" transform="translate(700, 450) scale(-1, 1)">
                    <rect className="chart-bar" x="0" y="-60" width="40" height="60" rx="4" />
                    <rect className="chart-bar" x="60" y="-100" width="40" height="100" rx="4" />
                    <rect className="chart-bar" x="120" y="-140" width="40" height="140" rx="4" />
                </g>

                {/* Floating "Sparkles" (Investment/Value) */}
                {[...Array(12)].map((_, i) => (
                    <text
                        key={i}
                        x={Math.random() * 1000}
                        y={Math.random() * 500 + 100}
                        className="coin-sparkle fill-yellow-500/40 font-bold text-2xl"
                    >
                        ✦
                    </text>
                ))}
            </svg>

            {/* Rotating Excellence Ring */}
            <div className="absolute top-[10%] right-[5%] w-[400px] h-[400px] opacity-5">
                <svg className="excellence-ring w-full h-full text-accent" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" fill="none" />
                    <circle cx="50" cy="50" r="35" stroke="currentColor" strokeWidth="0.5" fill="none" />
                </svg>
            </div>

            {/* Center Spotlight Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[100px]" />
        </div>
    );
}
