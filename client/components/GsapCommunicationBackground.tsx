import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function GsapCommunicationBackground({ className = "" }: { className?: string }) {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!containerRef.current) return;

        const ctx = gsap.context(() => {
            // 1. Floating "Message" Bubbles
            gsap.to(".message-orb", {
                y: -50,
                x: 20,
                opacity: 0,
                scale: 1.2,
                duration: 5,
                repeat: -1,
                stagger: {
                    amount: 2,
                    from: "random"
                },
                ease: "power1.out"
            });

            // 2. Connecting Lines ("Networking")
            gsap.to(".network-line", {
                strokeDashoffset: -500,
                duration: 6,
                repeat: -1,
                ease: "none"
            });

            // 3. Pulsing "Contact" Nodes
            gsap.to(".contact-node", {
                scale: 1.3,
                opacity: 0.6,
                duration: 2,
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
            {/* Soft Gradient Base */}
            <div className="absolute inset-0 bg-gradient-to-br from-white via-blue-50/20 to-purple-50/10" />

            {/* Connecting Lines (Svg) */}
            <svg
                className="absolute w-full h-full opacity-20"
                viewBox="0 0 1000 600"
                preserveAspectRatio="none"
            >
                {/* Random connecting lines */}
                <path
                    className="network-line"
                    d="M 100 100 Q 300 300 500 100 T 900 300"
                    fill="none"
                    stroke="hsl(var(--accent))"
                    strokeWidth="2"
                    strokeDasharray="20 10"
                />
                <path
                    className="network-line"
                    d="M 100 500 Q 400 300 600 500 T 900 200"
                    fill="none"
                    stroke="hsl(var(--primary))"
                    strokeWidth="1"
                    strokeDasharray="15 15"
                    opacity="0.5"
                    style={{ animationDelay: "2s" }}
                />
            </svg>

            {/* Floating Message Orbs (Simulating chat bubbles/dots) */}
            {[...Array(6)].map((_, i) => (
                <div
                    key={i}
                    className="message-orb absolute w-4 h-4 bg-accent/30 rounded-full blur-[2px]"
                    style={{
                        left: Math.random() * 90 + '%',
                        top: Math.random() * 90 + '%',
                    }}
                />
            ))}

            {/* Contact Nodes (Pulse points) */}
            <div className="absolute top-1/4 left-1/4">
                <div className="contact-node w-10 h-10 border border-accent/40 rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-accent rounded-full" />
                </div>
            </div>
            <div className="absolute bottom-1/4 right-1/4">
                <div className="contact-node w-10 h-10 border border-purple-400/40 rounded-full flex items-center justify-center" style={{ animationDelay: "1s" }}>
                    <div className="w-2 h-2 bg-purple-400 rounded-full" />
                </div>
            </div>

            {/* Soft Glow */}
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-100/30 rounded-full blur-[100px]" />
        </div>
    );
}
