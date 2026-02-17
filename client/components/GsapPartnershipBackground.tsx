import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function GsapPartnershipBackground({ className = "" }: { className?: string }) {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!containerRef.current) return;

        const ctx = gsap.context(() => {
            // 1. Linking Nodes/Handshake Elements
            gsap.to(".partner-link", {
                strokeDashoffset: 0,
                duration: 2,
                repeat: -1,
                repeatDelay: 1,
                yoyo: true,
                ease: "power2.inOut"
            });

            // 2. Pulsing "Handshake" or Connection Point
            gsap.to(".connection-point", {
                scale: 1.3,
                opacity: 0.6,
                boxShadow: "0 0 20px rgba(0, 167, 157, 0.5)",
                duration: 1.5,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut"
            });

            // 3. Floating Network Icons
            gsap.to(".network-icon", {
                y: -20,
                opacity: 0.8,
                duration: 3,
                repeat: -1,
                yoyo: true,
                stagger: 0.5,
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
            {/* Professional/Trust Base Color */}
            <div className="absolute inset-0 bg-slate-50/20" />

            {/* Network Connections SVG */}
            <svg
                className="absolute w-full h-full opacity-20"
                viewBox="0 0 1000 400"
                preserveAspectRatio="none"
            >
                {/* Connection Lines converging to center */}
                <line x1="100" y1="50" x2="500" y2="200" stroke="hsl(var(--accent))" strokeWidth="2" strokeDasharray="10 5" className="partner-link" />
                <line x1="900" y1="50" x2="500" y2="200" stroke="hsl(var(--accent))" strokeWidth="2" strokeDasharray="10 5" className="partner-link" style={{ animationDelay: "0.5s" }} />
                <line x1="100" y1="350" x2="500" y2="200" stroke="hsl(var(--primary))" strokeWidth="1" strokeDasharray="5 5" className="partner-link" style={{ animationDelay: "1s" }} />
                <line x1="900" y1="350" x2="500" y2="200" stroke="hsl(var(--primary))" strokeWidth="1" strokeDasharray="5 5" className="partner-link" style={{ animationDelay: "1.5s" }} />

                {/* Center Node */}
                <circle cx="500" cy="200" r="10" fill="hsl(var(--accent))" />
            </svg>

            {/* Connection Points (Soft glows/circles) */}
            <div className="connection-point absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-accent/20 rounded-full flex items-center justify-center">
                <div className="w-10 h-10 bg-accent/40 rounded-full" />
            </div>

            {/* Floating Icons (People/Briefcase abstract) */}
            <div className="network-icon absolute top-[20%] left-[20%] w-8 h-8 bg-blue-400/20 rounded-full" />
            <div className="network-icon absolute top-[20%] right-[20%] w-8 h-8 bg-purple-400/20 rounded-full" style={{ animationDelay: "0.5s" }} />
            <div className="network-icon absolute bottom-[20%] left-[30%] w-6 h-6 bg-green-400/20 rounded-full" style={{ animationDelay: "1s" }} />

            {/* Soft Glow */}
            <div className="absolute inset-0 bg-gradient-to-t from-white/80 via-transparent to-transparent" />
        </div>
    );
}
