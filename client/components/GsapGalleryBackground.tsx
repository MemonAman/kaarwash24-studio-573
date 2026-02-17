import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function GsapGalleryBackground({ className = "" }: { className?: string }) {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!containerRef.current) return;
        const ctx = gsap.context(() => {
            // 1. Floating Bokeh Orbs (Artistic blur)
            gsap.to(".gallery-orb", {
                x: "random(-100, 100)",
                y: "random(-50, 50)",
                scale: "random(0.8, 1.2)",
                opacity: "random(0.3, 0.6)",
                duration: "random(10, 20)",
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
                stagger: 1
            });

            // 2. Rotating "Frames" (Subtle geometric accents)
            gsap.to(".gallery-frame", {
                rotation: 360,
                duration: 60,
                repeat: -1,
                ease: "none",
                transformOrigin: "center"
            });

            // 3. Sparkles (emphasizing "clean/shiny")
            const sparkles = gsap.utils.toArray(".gallery-sparkle");
            sparkles.forEach((s: any) => {
                gsap.to(s, {
                    scale: "random(0, 1.5)",
                    opacity: "random(0, 1)",
                    rotation: "random(0, 180)",
                    duration: "random(1, 3)",
                    repeat: -1,
                    yoyo: true,
                    delay: "random(0, 5)",
                    ease: "power1.inOut"
                });
            });

        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <div ref={containerRef} className={`absolute inset-0 overflow-hidden pointer-events-none z-0 ${className}`}>
            {/* Base Gradient - Neutral but elegant */}
            <div className="absolute inset-0 bg-gradient-to-br from-white via-slate-50 to-gray-100" />

            {/* Large Bokeh Orbs */}
            <div className="gallery-orb absolute top-[10%] left-[10%] w-[40vw] h-[40vw] max-w-[500px] max-h-[500px] bg-purple-200/20 rounded-full blur-[80px]" />
            <div className="gallery-orb absolute bottom-[10%] right-[10%] w-[50vw] h-[50vw] max-w-[600px] max-h-[600px] bg-blue-200/20 rounded-full blur-[100px]" />
            <div className="gallery-orb absolute top-[40%] left-[50%] w-[30vw] h-[30vw] max-w-[400px] max-h-[400px] bg-teal-200/20 rounded-full blur-[60px] translate-x-[-50%]" />

            {/* Geometric "Frames" outlines */}
            <svg className="absolute inset-0 w-full h-full opacity-10">
                <rect className="gallery-frame" x="20%" y="20%" width="200" height="200" fill="none" stroke="currentColor" strokeWidth="1" rx="20" style={{ transformOrigin: "20% 20%" }} />
                <rect className="gallery-frame" x="80%" y="60%" width="150" height="150" fill="none" stroke="currentColor" strokeWidth="1" rx="30" style={{ transformOrigin: "80% 60%" }} />
                <circle className="gallery-frame" cx="50%" cy="50%" r="250" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="10 10" />
            </svg>

            {/* Random Sparkles */}
            {[...Array(12)].map((_, i) => (
                <div
                    key={i}
                    className="gallery-sparkle absolute text-yellow-400"
                    style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                        fontSize: `${Math.random() * 20 + 10}px`
                    }}
                >
                    ✦
                </div>
            ))}
        </div>
    );
}
