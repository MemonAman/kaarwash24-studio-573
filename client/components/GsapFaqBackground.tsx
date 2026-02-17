import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function GsapFaqBackground({ className = "" }: { className?: string }) {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!containerRef.current) return;
        const ctx = gsap.context(() => {
            // 1. Floating "Question" or "Idea" bubbles
            gsap.to(".faq-bubble", {
                y: "random(-50, 50)",
                x: "random(-30, 30)",
                rotation: "random(-10, 10)",
                scale: "random(0.9, 1.1)",
                duration: "random(5, 10)",
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
                stagger: 0.5
            });

            // 2. Rising "Solution" particles
            gsap.to(".solution-dot", {
                y: -200,
                opacity: 0,
                duration: "random(4, 8)",
                repeat: -1,
                ease: "power1.out",
                stagger: {
                    amount: 2,
                    from: "random"
                }
            });

        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <div ref={containerRef} className={`absolute inset-0 overflow-hidden pointer-events-none z-0 ${className}`}>
            {/* Base Gradient - Warm & inviting (Orange/Indigo from section) */}
            <div className="absolute inset-0 bg-gradient-to-br from-orange-50/40 via-white to-indigo-50/40" />

            {/* Abstract "Bubbles" - representing questions/dialogue */}
            <div className="faq-bubble absolute top-[10%] left-[5%] w-64 h-64 bg-orange-200/20 rounded-full blur-[60px]" />
            <div className="faq-bubble absolute bottom-[20%] right-[10%] w-80 h-80 bg-indigo-200/20 rounded-full blur-[80px]" />
            <div className="faq-bubble absolute top-[40%] left-[40%] w-40 h-40 bg-pink-200/20 rounded-full blur-[50px]" />

            {/* Subtle Question Mark Shapes (Abstract) */}
            <div className="faq-bubble absolute top-[15%] right-[20%] text-[20rem] font-black text-indigo-500/5 rotate-12 select-none font-sans">?</div>
            <div className="faq-bubble absolute bottom-[10%] left-[10%] text-[15rem] font-black text-orange-500/5 -rotate-12 select-none font-sans">?</div>

            {/* Rising "Solution" dots */}
            {[...Array(15)].map((_, i) => (
                <div
                    key={i}
                    className="solution-dot absolute w-2 h-2 bg-gradient-to-t from-indigo-400 to-purple-400 rounded-full opacity-60"
                    style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 50 + 50}%`, // Start from bottom half
                    }}
                />
            ))}
        </div>
    );
}
