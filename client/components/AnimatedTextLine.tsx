import { ReactNode } from "react";

interface AnimatedTextLineProps {
  children: ReactNode;
  delay: number; // delay in milliseconds
}

export default function AnimatedTextLine({
  children,
  delay,
}: AnimatedTextLineProps) {
  return (
    <span
      className="animate-stagger-in inline-block"
      style={{
        animationDelay: `${delay}ms`,
      }}
    >
      {children}
    </span>
  );
}
