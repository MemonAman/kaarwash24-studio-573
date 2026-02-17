import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function GsapLocationTimeBackground({ className = "" }: { className?: string }) {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!containerRef.current) return;

        const ctx = gsap.context(() => {
            // 1. Radar "Sweep" (Location search)
            gsap.to(".radar-sweep", {
                rotation: 360,
                duration: 5,
                repeat: -1,
                ease: "linear",
                transformOrigin: "center center"
            });

            // 2. Rotating "Clock Hands" (Time)
            gsap.to(".clock-hand.minute", {
                rotation: 360,
                duration: 6,
                repeat: -1,
                ease: "linear",
                transformOrigin: "bottom center"
            });
            gsap.to(".clock-hand.hour", {
                rotation: 360,
                duration: 20, // Slower
                repeat: -1,
                ease: "linear",
                transformOrigin: "bottom center"
            });

            // 3. Popping "Map Pins"
            gsap.to(".map-pin", {
                y: -15,
                scale: 1.1,
                opacity: 1,
                duration: 1.5,
                yoyo: true,
                repeat: -1,
                stagger: {
                    amount: 2,
                    from: "random"
                },
                ease: "sine.inOut"
            });

        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <div
            ref={containerRef}
            className={`absolute inset-0 overflow-hidden pointer-events-none z-0 ${className}`}
        >
            {/* Map-like Grid Base */}
            <div className="absolute inset-0 bg-slate-50/20" />
            <div className="absolute inset-0 bg-[linear-gradient(rgba(0,167,157,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(0,167,157,0.05)_1px,transparent_1px)] bg-[size:40px_40px]" />

            {/* Radar Circle (abstract) */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-accent/10 rounded-full opacity-50">
                <div className="radar-sweep w-1/2 h-1/2 bg-gradient-to-tl from-accent/20 to-transparent absolute top-0 left-0 origin-bottom-right rounded-tl-full" />
            </div>

            {/* Abstract Clock (Time theme) */}
            <div className="absolute bottom-10 right-10 w-40 h-40 border-2 border-primary/10 rounded-full flex justify-center items-end pb-[50%]">
                <div className="clock-hand minute w-1 h-[45%] bg-primary/20 absolute bottom-1/2 left-[calc(50%-2px)] origin-bottom" />
                <div className="clock-hand hour w-1.5 h-[30%] bg-accent/30 absolute bottom-1/2 left-[calc(50%-3px)] origin-bottom" style={{ transform: "rotate(45deg)" }} />
                <div className="w-2 h-2 bg-primary/40 rounded-full absolute top-[calc(50%-4px)] left-[calc(50%-4px)]" />
            </div>

            {/* Map Pins (Location theme) */}
            {[...Array(5)].map((_, i) => (
                <div
                    key={i}
                    className="map-pin absolute w-6 h-8 opacity-60 flex flex-col items-center"
                    style={{
                        left: Math.random() * 90 + '%',
                        top: Math.random() * 80 + 10 + '%',
                    }}
                >
                    <div className="w-4 h-4 rounded-full bg-red-400 border-2 border-white shadow-sm" />
                    <div className="w-0.5 h-2 bg-red-400" />
                </div>
            ))}

            {/* Soft Glow */}
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-accent/10 rounded-full blur-[80px]" />
        </div>
    );
}
