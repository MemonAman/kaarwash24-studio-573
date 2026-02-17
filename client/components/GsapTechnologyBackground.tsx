import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function GsapTechnologyBackground({ className = "" }: { className?: string }) {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!containerRef.current) return;

        const ctx = gsap.context(() => {
            // 1. Digital Nodes and Connections
            gsap.to(".tech-node", {
                scale: 1.2,
                opacity: 0.8,
                duration: 2,
                repeat: -1,
                yoyo: true,
                stagger: 0.5,
                ease: "power1.inOut"
            });

            // 2. Circuit "Flow"
            gsap.to(".circuit-flow", {
                strokeDashoffset: -500,
                duration: 5,
                repeat: -1,
                ease: "none"
            });

            // 3. Rotating "Gears" or Processing Units
            gsap.to(".tech-gear", {
                rotation: 360,
                duration: 10,
                repeat: -1,
                transformOrigin: "center center",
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
            {/* Tech Blue/Cyan Base Tone */}
            <div className="absolute inset-0 bg-blue-50/5" />

            {/* Circuit Board Pattern */}
            <svg
                className="absolute w-full h-full opacity-20"
                viewBox="0 0 1000 600"
                preserveAspectRatio="none"
            >
                {/* Horizontal Circuits */}
                {[...Array(5)].map((_, i) => (
                    <path
                        key={`h-${i}`}
                        d={`M 0 ${i * 120 + 60} Q 500 ${i * 120 + 30} 1000 ${i * 120 + 60}`}
                        stroke="hsl(var(--cyan-500))"
                        strokeWidth="1"
                        fill="none"
                        className="circuit-flow"
                        strokeDasharray="20 10"
                    />
                ))}

                {/* Vertical "Data" Streams */}
                {[...Array(8)].map((_, i) => (
                    <line key={`v-${i}`} x1={i * 125 + 50} y1="0" x2={i * 125 + 50} y2="600" stroke="hsl(var(--blue-400))" strokeWidth="0.5" strokeDasharray="5 5" opacity="0.5" />
                ))}
            </svg>

            {/* Tech Nodes (Glowing Dots) */}
            {[...Array(6)].map((_, i) => (
                <div
                    key={i}
                    className="tech-node absolute bg-cyan-400 rounded-full blur-[2px]"
                    style={{
                        width: Math.random() * 8 + 4 + 'px',
                        height: Math.random() * 8 + 4 + 'px',
                        left: Math.random() * 90 + 5 + '%',
                        top: Math.random() * 90 + 5 + '%',
                        boxShadow: "0 0 10px rgba(34, 211, 238, 0.5)"
                    }}
                />
            ))}

            {/* Abstract "Processing Unit" or AI Brain */}
            <div className="absolute top-[20%] right-[10%] w-40 h-40 opacity-10">
                <svg viewBox="0 0 100 100" className="w-full h-full">
                    <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="10 5" className="tech-gear text-blue-600" />
                    <rect x="30" y="30" width="40" height="40" fill="none" stroke="currentColor" strokeWidth="2" className="tech-gear text-cyan-500" style={{ animationDirection: "reverse", transformOrigin: "50% 50%" }} />
                </svg>
            </div>

            {/* Soft Glow */}
            <div className="absolute bottom-0 right-1/4 w-[300px] h-[300px] bg-cyan-100/20 rounded-full blur-[80px]" />
        </div>
    );
}
