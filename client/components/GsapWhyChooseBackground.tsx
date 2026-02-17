import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function GsapWhyChooseBackground({ className = "" }: { className?: string }) {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!containerRef.current) return;
        const ctx = gsap.context(() => {
            // 1. Expanding "Trust Ripples"
            gsap.to(".trust-ripple", {
                scale: 2,
                opacity: 0,
                duration: 4,
                repeat: -1,
                stagger: 1,
                ease: "power1.out"
            });

            // 2. Floating "Plus" signs (Added Value)
            gsap.to(".plus-sign", {
                y: -50,
                rotation: 180,
                opacity: 0.8,
                duration: "random(3, 6)",
                repeat: -1,
                yoyo: true,
                stagger: 0.2,
                ease: "sine.inOut"
            });

            // 3. Slow rotating large background element
            gsap.to(".bg-rotate", {
                rotation: 360,
                duration: 100,
                repeat: -1,
                ease: "none"
            });

        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <div ref={containerRef} className={`absolute inset-0 overflow-hidden pointer-events-none z-0 ${className}`}>
            {/* Base Background - Trustworthy Blue tint */}
            <div className="absolute inset-0 bg-gradient-to-b from-indigo-50/50 via-white to-blue-50/50" />

            {/* Center "Focus" Ripples */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <div className="trust-ripple absolute top-0 left-0 w-[300px] h-[300px] -ml-[150px] -mt-[150px] bg-blue-500/5 rounded-full border border-blue-500/10" />
                <div className="trust-ripple absolute top-0 left-0 w-[300px] h-[300px] -ml-[150px] -mt-[150px] bg-indigo-500/5 rounded-full border border-indigo-500/10" style={{ animationDelay: "1s" }} />
                <div className="trust-ripple absolute top-0 left-0 w-[300px] h-[300px] -ml-[150px] -mt-[150px] bg-purple-500/5 rounded-full border border-purple-500/10" style={{ animationDelay: "2s" }} />
            </div>

            {/* Floating Plus Signs (+ Value) */}
            {[...Array(8)].map((_, i) => (
                <div
                    key={i}
                    className="plus-sign absolute text-blue-300/40 text-4xl font-black"
                    style={{
                        left: `${Math.random() * 90 + 5}%`,
                        top: `${Math.random() * 80 + 10}%`,
                        fontSize: `${Math.random() * 30 + 20}px`
                    }}
                >
                    +
                </div>
            ))}

            {/* Large Geometric "Shield" or "Badge" shape in background */}
            <svg className="bg-rotate absolute -right-20 -bottom-20 w-[500px] h-[500px] opacity-5 text-indigo-600">
                <path d="M250 0 L466.5 125 L466.5 375 L250 500 L33.5 375 L33.5 125 Z" fill="currentColor" />
            </svg>

            <svg className="bg-rotate absolute -left-20 -top-20 w-[400px] h-[400px] opacity-5 text-blue-600" style={{ animationDirection: "reverse" }}>
                <circle cx="200" cy="200" r="180" stroke="currentColor" strokeWidth="40" strokeDasharray="20 40" fill="none" />
            </svg>

        </div>
    );
}
