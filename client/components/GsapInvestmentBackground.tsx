import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function GsapInvestmentBackground({ className = "" }: { className?: string }) {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!containerRef.current) return;

        const ctx = gsap.context(() => {
            // 1. Stacked "Paper/Bill" animation floating up
            gsap.to(".money-stack", {
                y: -50,
                opacity: 0,
                scale: 1.1,
                duration: "random(4, 7)",
                repeat: -1,
                stagger: {
                    amount: 3,
                    from: "random"
                },
                ease: "power1.out"
            });

            // 2. Rising Graph Line (Success)
            gsap.fromTo(".graph-path",
                { strokeDasharray: 1000, strokeDashoffset: 1000 },
                { strokeDashoffset: 0, duration: 3, repeat: -1, repeatDelay: 2, ease: "power2.inOut" }
            );

            // 3. Rotating "Pie Chart" segments
            gsap.to(".pie-segment", {
                rotation: 360,
                duration: 20,
                repeat: -1,
                transformOrigin: "center",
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
            {/* Rich Green/Teal Gradient for Money/Investment theme */}
            {/* Rich Green/Teal Gradient - Removed Whiteness */}
            <div className="absolute inset-0 bg-transparent" />

            {/* Rising "Bill" Shapes */}
            {[...Array(6)].map((_, i) => (
                <div
                    key={i}
                    className="money-stack absolute bg-gradient-to-br from-green-100 to-teal-50 border border-teal-200 rounded-lg shadow-sm"
                    style={{
                        width: Math.random() * 60 + 40 + 'px',
                        height: Math.random() * 30 + 20 + 'px',
                        left: Math.random() * 90 + 5 + '%',
                        top: Math.random() * 50 + 50 + '%',
                        transform: `rotate(${Math.random() * 40 - 20}deg)`,
                        opacity: 0.6
                    }}
                />
            ))}

            {/* Large SVG Graph in Background */}
            <svg
                className="absolute bottom-0 left-0 w-full h-[400px] opacity-20"
                viewBox="0 0 1000 400"
                preserveAspectRatio="none"
            >
                <path
                    className="graph-path"
                    d="M 0 400 L 200 300 L 400 350 L 600 150 L 800 200 L 1000 50"
                    fill="none"
                    stroke="hsl(var(--accent))"
                    strokeWidth="4"
                    opacity="0.5"
                />
                <path
                    d="M 0 400 L 200 300 L 400 350 L 600 150 L 800 200 L 1000 50 V 400 H 0 Z"
                    fill="hsl(var(--accent))"
                    opacity="0.1"
                />
            </svg>

            {/* Abstract Pie Chart Shapes */}
            <div className="absolute top-[10%] right-[5%] w-64 h-64 opacity-10">
                <svg viewBox="0 0 100 100" className="w-full h-full">
                    <circle cx="50" cy="50" r="40" fill="transparent" stroke="currentColor" strokeWidth="20" strokeDasharray="60 40" className="pie-segment text-emerald-600" />
                    <circle cx="50" cy="50" r="30" fill="transparent" stroke="currentColor" strokeWidth="10" strokeDasharray="30 70" className="pie-segment text-teal-600" style={{ animationDirection: "reverse" }} />
                </svg>
            </div>

            {/* Soft Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-green-100/30 rounded-full blur-[80px]" />
        </div>
    );
}
