import { useRef, useState } from 'react';

export interface TiltState {
  rotateX: number;
  rotateY: number;
  scale: number;
}

export const useTiltEffect = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState<TiltState>({ rotateX: 0, rotateY: 0, scale: 1 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;

    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const mouseX = e.clientX - centerX;
    const mouseY = e.clientY - centerY;

    // Calculate rotation based on cursor position
    const rotateY = (mouseX / (rect.width / 2)) * 15; // Max 15deg rotation
    const rotateX = -(mouseY / (rect.height / 2)) * 15; // Max 15deg rotation

    setTilt({
      rotateX,
      rotateY,
      scale: 1.05,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0, scale: 1 });
  };

  return {
    ref,
    tilt,
    handleMouseMove,
    handleMouseLeave,
  };
};
