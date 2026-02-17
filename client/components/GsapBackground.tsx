import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function GsapBackground({ className = "" }: { className?: string }) {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!containerRef.current) return;
        const ctx = gsap.context(() => {
            // Animate the waves
            // We use a simple sine wave motion on the Y axis and slightly varying X

            gsap.to(".wave-path", {
                y: "random(-20, 20)",
                x: "random(-10, 10)",
                scale: "random(0.95, 1.05)",
                duration: "random(5, 10)",
                ease: "sine.inOut",
                repeat: -1,
                yoyo: true,
                stagger: {
                    amount: 2,
                    from: "random"
                }
            });

            // Rotate the gradient definitions slightly for a shimmering effect
            gsap.to("linearGradient", {
                attr: { x1: "random(0, 100)%", x2: "random(0, 100)%" },
                duration: "random(10, 20)",
                ease: "none",
                repeat: -1,
                yoyo: true
            });

        }, containerRef);

        return () => ctx.revert();
    }, []);

    const id = useRef(Math.random().toString(36).substr(2, 9)).current;

    return (
        <div
            ref={containerRef}
            className={`absolute inset-0 overflow-hidden pointer-events-none z-0 ${className}`}
        >
            <svg
                className="absolute w-full h-full opacity-30"
                viewBox="0 0 1440 800"
                preserveAspectRatio="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                <defs>
                    <linearGradient id={`grad1-${id}`} x1="0%" y1="0%" x2="100%" y2="50%">
                        <stop offset="0%" stopColor="hsl(var(--accent))" stopOpacity="0.4" />
                        <stop offset="100%" stopColor="hsl(var(--background))" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id={`grad2-${id}`} x1="100%" y1="0%" x2="0%" y2="50%">
                        <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.1" />
                        <stop offset="100%" stopColor="hsl(var(--accent))" stopOpacity="0.3" />
                    </linearGradient>
                    <linearGradient id={`grad3-${id}`} x1="50%" y1="0%" x2="50%" y2="100%">
                        <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.2" /> {/* Light Blue */}
                        <stop offset="100%" stopColor="hsl(var(--background))" stopOpacity="0" />
                    </linearGradient>
                </defs>

                {/* Wave 1: Accent Color */}
                <path
                    className="wave-path"
                    d="M0,192 C240,320 480,64 720,160 C960,256 1200,96 1440,224 L1440,800 L0,800 Z"
                    fill={`url(#grad1-${id})`}
                    style={{ transformOrigin: "bottom center" }}
                />

                {/* Wave 2: Primary/Dark Color (Subtle) */}
                <path
                    className="wave-path"
                    d="M0,256 C280,128 560,350 840,224 C1120,96 1400,288 1440,160 L1440,800 L0,800 Z"
                    fill={`url(#grad2-${id})`}
                    style={{ transformOrigin: "bottom center", opacity: 0.8 }}
                />

                {/* Wave 3: Blue Tint */}
                <path
                    className="wave-path"
                    d="M0,128 C320,256 640,32 960,160 C1280,288 1440,128 1440,224 L1440,800 L0,800 Z"
                    fill={`url(#grad3-${id})`}
                    style={{ transformOrigin: "bottom center", opacity: 0.6 }}
                />
            </svg>

            {/* Optional: A very subtle floating particle dust for texture */}
            <div className="absolute inset-0 opacity-20">
                {[...Array(6)].map((_, i) => (
                    <div
                        key={i}
                        className="wave-path absolute rounded-full bg-accent blur-xl"
                        style={{
                            width: Math.random() * 100 + 50 + 'px',
                            height: Math.random() * 100 + 50 + 'px',
                            left: Math.random() * 100 + '%',
                            top: Math.random() * 100 + '%',
                            opacity: Math.random() * 0.5
                        }}
                    />
                ))}
            </div>
        </div>
    );
}
