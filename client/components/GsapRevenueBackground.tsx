import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function GsapRevenueBackground({ className = "" }: { className?: string }) {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!containerRef.current) return;

        const ctx = gsap.context(() => {
            // 1. Moving "Trend Lines" (Upward graphs)
            gsap.to(".trend-line", {
                strokeDashoffset: -200,
                duration: 4,
                repeat: -1,
                ease: "none"
            });

            // 2. Floating "Coins" or "Profit" bubbles
            gsap.to(".profit-bubble", {
                y: -100,
                x: "random(-20, 20)",
                opacity: 0,
                scale: "random(0.5, 1.2)",
                duration: "random(3, 6)",
                repeat: -1,
                stagger: {
                    amount: 2,
                    from: "random"
                },
                ease: "power1.out"
            });

            // 3. Pulsing "Target" circles
            gsap.to(".target-circle", {
                scale: 1.5,
                opacity: 0,
                duration: 2,
                repeat: -1,
                stagger: 0.5,
                ease: "power1.out"
            });

        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <div
            ref={containerRef}
            className={`absolute inset-0 overflow-hidden pointer-events-none z-0 ${className}`}
        >
            {/* Base Gradient - Gold/Green hint for wealth */}
            {/* Base Gradient - Removed Whiteness */}
            <div className="absolute inset-0 bg-transparent" />

            {/* Upward Trend Graphs */}
            <svg
                className="absolute bottom-0 left-0 w-full h-[60%] opacity-20"
                viewBox="0 0 1000 300"
                preserveAspectRatio="none"
            >
                {/* Dashed rising lines */}
                <path className="trend-line" d="M 0 300 L 200 250 L 400 200 L 600 100 L 800 50 L 1000 0" stroke="hsl(var(--accent))" strokeWidth="2" strokeDasharray="10 10" fill="none" />
                <path className="trend-line" d="M 0 300 L 300 280 L 500 150 L 700 100 L 1000 20" stroke="hsl(var(--primary))" strokeWidth="1" strokeDasharray="5 5" fill="none" style={{ animationDelay: "1s" }} />

                {/* Fill area */}
                <path d="M 0 300 L 200 250 L 400 200 L 600 100 L 800 50 L 1000 0 V 300 H 0 Z" fill="hsl(var(--accent))" opacity="0.05" />
            </svg>

            {/* Floating Profit Bubbles */}
            {[...Array(10)].map((_, i) => (
                <div
                    key={i}
                    className="profit-bubble absolute rounded-full bg-yellow-400/30 blur-sm"
                    style={{
                        width: Math.random() * 30 + 10 + 'px',
                        height: Math.random() * 30 + 10 + 'px',
                        left: Math.random() * 100 + '%',
                        top: Math.random() * 50 + 50 + '%', // Start from bottom half
                    }}
                />
            ))}

            {/* Target/Goal Markers */}
            <div className="absolute top-[20%] right-[10%]">
                <div className="target-circle absolute w-20 h-20 -ml-10 -mt-10 border-2 border-accent/20 rounded-full" />
                <div className="target-circle absolute w-20 h-20 -ml-10 -mt-10 border-2 border-accent/20 rounded-full" style={{ animationDelay: "0.5s" }} />
                <div className="w-4 h-4 rounded-full bg-accent/40 absolute -ml-2 -mt-2" />
            </div>

            {/* Soft Glow */}
            <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-green-100/30 rounded-full blur-[100px]" />
        </div>
    );
}
