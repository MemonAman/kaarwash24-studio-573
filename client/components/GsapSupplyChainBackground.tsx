import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function GsapSupplyChainBackground({ className = "" }: { className?: string }) {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!containerRef.current) return;

        const ctx = gsap.context(() => {
            // 1. Moving Supply Chain Lines (Logistics/Flow)
            gsap.to(".supply-line", {
                strokeDashoffset: -100,
                duration: 3,
                repeat: -1,
                ease: "none"
            });

            // 2. Pulsing "Package/Product" Nodes
            gsap.to(".product-node", {
                scale: 1.2,
                opacity: 0.8,
                boxShadow: "0 0 20px rgba(0, 167, 157, 0.4)",
                duration: 1.5,
                repeat: -1,
                yoyo: true,
                stagger: 0.3
            });

            // 3. Floating Icons/Shapes (Boxes/Gears)
            gsap.to(".floating-shape", {
                y: "random(-30, 30)",
                rotation: "random(-15, 15)",
                duration: "random(4, 8)",
                repeat: -1,
                yoyo: true,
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
            {/* Very Light Grey/Blue Tech Background */}
            <div className="absolute inset-0 bg-gradient-to-b from-gray-50/80 via-white to-blue-50/30" />

            {/* SVG Logistics Network */}
            <svg
                className="absolute w-full h-full opacity-30"
                viewBox="0 0 1000 600"
                preserveAspectRatio="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                {/* Horizontal Conveyor/Flow Lines */}
                <path className="supply-line" d="M -50 150 L 1050 150" stroke="hsl(var(--accent))" strokeWidth="2" strokeDasharray="10 10" fill="none" />
                <path className="supply-line" d="M -50 300 L 1050 300" stroke="hsl(var(--primary))" strokeWidth="1" strokeDasharray="5 5" fill="none" />
                <path className="supply-line" d="M -50 450 L 1050 450" stroke="hsl(var(--accent))" strokeWidth="2" strokeDasharray="10 10" fill="none" />

                {/* Vertical Connectors */}
                <path className="supply-line text-gray-300" d="M 200 0 L 200 600" stroke="currentColor" strokeWidth="0.5" strokeDasharray="4 4" fill="none" />
                <path className="supply-line text-gray-300" d="M 500 0 L 500 600" stroke="currentColor" strokeWidth="0.5" strokeDasharray="4 4" fill="none" />
                <path className="supply-line text-gray-300" d="M 800 0 L 800 600" stroke="currentColor" strokeWidth="0.5" strokeDasharray="4 4" fill="none" />
            </svg>

            {/* Product Nodes / Interaction Points */}
            <div className="product-node absolute top-[25%] left-[20%] w-16 h-16 bg-white border-2 border-accent/30 rounded-xl flex items-center justify-center shadow-sm">
                <div className="w-8 h-8 bg-accent/20 rounded-md" />
            </div>
            <div className="product-node absolute top-[50%] left-[50%] -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-white border-2 border-primary/20 rounded-xl flex items-center justify-center shadow-sm" style={{ animationDelay: "0.5s" }}>
                <div className="w-10 h-10 bg-primary/10 rounded-md" />
            </div>
            <div className="product-node absolute top-[75%] right-[20%] w-16 h-16 bg-white border-2 border-accent/30 rounded-xl flex items-center justify-center shadow-sm" style={{ animationDelay: "1s" }}>
                <div className="w-8 h-8 bg-accent/20 rounded-md" />
            </div>

            {/* Floating Background Shapes (Boxes/Crates) */}
            <div className="floating-shape absolute top-[10%] right-[10%] w-12 h-12 border-2 border-dashed border-gray-300 rounded opacity-50 rotate-12" />
            <div className="floating-shape absolute bottom-[10%] left-[10%] w-16 h-16 border-2 border-dashed border-gray-300 rounded opacity-50 -rotate-12" />

            {/* Soft Glows */}
            <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-accent/5 rounded-full blur-[80px]" />
            <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-blue-100/30 rounded-full blur-[80px]" />
        </div>
    );
}
