import { useRef, useState } from 'react';

export interface CarouselTilt {
  rotateX: number;
  rotateY: number;
  rotateZ: number;
  scale: number;
  y: number;
}

export const useCarouselTilt = (cardIndex: number, totalCards: number) => {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState<CarouselTilt>({
    rotateX: 0,
    rotateY: 0,
    rotateZ: 0,
    scale: 1,
    y: 0,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;

    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const mouseX = e.clientX - centerX;
    const mouseY = e.clientY - centerY;

    // Calculate rotation based on cursor position
    const rotateY = (mouseX / (rect.width / 2)) * 20; // Max 20deg rotation
    const rotateX = -(mouseY / (rect.height / 2)) * 20; // Max 20deg rotation

    // Add carousel tilt based on position
    const anglePerCard = 360 / totalCards;
    const baseAngle = cardIndex * anglePerCard;
    
    setTilt({
      rotateX,
      rotateY,
      rotateZ: baseAngle,
      scale: 1.08,
      y: -20,
    });
  };

  const handleMouseLeave = () => {
    const anglePerCard = 360 / totalCards;
    const baseAngle = cardIndex * anglePerCard;
    
    setTilt({
      rotateX: 0,
      rotateY: 0,
      rotateZ: baseAngle,
      scale: 1,
      y: 0,
    });
  };

  return {
    ref,
    tilt,
    handleMouseMove,
    handleMouseLeave,
  };
};
