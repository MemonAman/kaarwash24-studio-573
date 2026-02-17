import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function GsapMarketingBackground({ className = "" }: { className?: string }) {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!containerRef.current) return;

        const ctx = gsap.context(() => {
            // 1. Expanding "Broadcast" Waves (Reach)
            gsap.to(".broadcast-wave", {
                scale: 3,
                opacity: 0,
                duration: 2.5,
                repeat: -1,
                stagger: 0.5,
                ease: "power2.out",
                transformOrigin: "center center"
            });

            // 2. Popping Social Media Icons / Likes
            gsap.to(".social-pop", {
                scale: 1.2,
                opacity: 1,
                y: -50,
                rotation: "random(-20, 20)",
                duration: 2,
                repeat: -1,
                stagger: {
                    amount: 3,
                    from: "random"
                },
                ease: "back.out(2)"
            });

            // 3. Floating User/Message Bubbles
            gsap.to(".message-bubble", {
                x: 200,
                y: "random(-20, 20)",
                opacity: 0,
                duration: 4,
                repeat: -1,
                stagger: 0.8,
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
            {/* Dynamic Orange/Red Gradient for Energy/Action */}
            <div className="absolute inset-0 bg-orange-50/10" />

            {/* Broadcast Origin Point (Abstract Megaphone/Signal) */}
            <div className="absolute top-1/2 left-[20%] w-10 h-10 border-2 border-orange-500 rounded-full flex items-center justify-center">
                <div className="broadcast-wave absolute w-full h-full border border-orange-400 rounded-full opacity-60" />
                <div className="broadcast-wave absolute w-full h-full border border-orange-300 rounded-full opacity-60" style={{ animationDelay: "0.5s" }} />
                <div className="broadcast-wave absolute w-full h-full border border-orange-200 rounded-full opacity-60" style={{ animationDelay: "1s" }} />
                <div className="w-4 h-4 bg-orange-500 rounded-full" />
            </div>

            {/* Floating "Like" Hearts/Thumbs */}
            {[...Array(8)].map((_, i) => (
                <div
                    key={i}
                    className="social-pop absolute text-red-500 opacity-60 font-bold text-2xl"
                    style={{
                        left: Math.random() * 80 + 10 + '%',
                        top: Math.random() * 80 + 10 + '%',
                    }}
                >
                    {Math.random() > 0.5 ? '❤️' : '👍'}
                </div>
            ))}

            {/* Moving Message Bubbles */}
            {[...Array(5)].map((_, i) => (
                <div
                    key={`msg-${i}`}
                    className="message-bubble absolute bg-white border border-gray-200 rounded-xl px-3 py-1 text-xs text-gray-400 shadow-sm"
                    style={{
                        left: '0%',
                        top: Math.random() * 80 + 10 + '%',
                        opacity: 0.8
                    }}
                >
                    ...
                </div>
            ))}

            {/* Subtle Gradient Glow */}
            <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-red-100/30 rounded-full blur-[100px]" />
        </div>
    );
}
