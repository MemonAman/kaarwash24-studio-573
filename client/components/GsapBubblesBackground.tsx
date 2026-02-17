import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function GsapBubblesBackground({ className = "" }: { className?: string }) {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!containerRef.current) return;
        const ctx = gsap.context(() => {
            // Animate "Process Steps" / Flowing dots
            gsap.to(".flow-stream", {
                strokeDashoffset: -200,
                duration: 4,
                repeat: -1,
                ease: "none"
            });

            // Pulse the Step Numbers/Nodes
            gsap.to(".process-node", {
                scale: 1.2,
                opacity: 0.8,
                duration: 1.5,
                repeat: -1,
                yoyo: true,
                ease: "sine.inOut",
                stagger: 0.5
            });

        }, containerRef);
        return () => ctx.revert();
    }, []);

    // Unique ID for SVG definitions
    const id = useRef(Math.random().toString(36).substr(2, 9)).current;

    // Create a curvy path string
    // Scaled relative to typical 1440px desktop
    const pathD = "M 0 150 C 300 250 600 50 900 150 C 1200 250 1350 100 1440 150";

    return (
        <div ref={containerRef} className={`absolute inset-0 overflow-hidden pointer-events-none z-0 ${className}`}>
            {/* 
                Concept: "The Process Flow"
                A continuous, dashed line flowing in the background to represent the "Step 1 -> Step 2 -> Step 3" journey.
                This is more professional than 'bubbles'.
             */}

            {/* Base Gradient - Light & Clean */}
            <div className="absolute inset-0 bg-gradient-to-b from-white/95 via-white/80 to-primary/5" />

            {/* Animated Flow Lines */}
            <svg
                className="absolute w-full h-full opacity-40 top-0 left-0"
                viewBox="0 0 1440 300"
                preserveAspectRatio="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                {/* Background Track - Dashed Gray */}
                <path
                    d={pathD}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeDasharray="10 10"
                    className="text-primary/20"
                    vectorEffect="non-scaling-stroke"
                />
                {/* Moving Flow Accent - Animated Teal */}
                <path
                    className="flow-stream"
                    d={pathD}
                    fill="none"
                    stroke="hsl(var(--accent))"
                    strokeWidth="4"
                    strokeDasharray="20 180"
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                    opacity="0.8"
                />
            </svg>

            {/* Abstract Nodes/Steps glowing in bg - Visible colors */}
            <div className="process-node absolute top-[20%] left-[20%] w-32 h-32 bg-accent/20 rounded-full blur-[60px]" />
            <div className="process-node absolute top-[60%] left-[50%] w-40 h-40 bg-blue-400/20 rounded-full blur-[80px]" style={{ animationDelay: "1s" }} />
            <div className="process-node absolute top-[30%] right-[20%] w-36 h-36 bg-accent/20 rounded-full blur-[60px]" style={{ animationDelay: "2s" }} />

            {/* Subtle framing */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-bl-[100px]" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/5 rounded-tr-[100px]" />

        </div>
    );
}
