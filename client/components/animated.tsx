import { motion } from "framer-motion";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";

// ============ ANIMATED CARD ============
interface AnimatedCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export const AnimatedCard = ({ 
  children, 
  className = "", 
  delay = 0 
}: AnimatedCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -8, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.1)" }}
      transition={{
        duration: 0.5,
        delay: delay * 0.1,
        ease: "easeOut",
      }}
      viewport={{ once: false, amount: 0.3 }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

// ============ ANIMATED BUTTON ============
interface AnimatedButtonProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}

export const AnimatedButton = ({
  children,
  className = "",
  onClick
}: AnimatedButtonProps) => {
  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.2 }}
      onClick={onClick}
      className={cn("relative overflow-hidden btn-hover-effect", className)}
    >
      {children}
    </motion.button>
  );
};

// ============ ANIMATED TEXT REVEAL ============
interface AnimatedTextProps {
  text: string;
  className?: string;
  delay?: number;
}

export const AnimatedTextReveal = ({ 
  text, 
  className = "", 
  delay = 0 
}: AnimatedTextProps) => {
  const words = text.split(" ");

  return (
    <div className={className}>
      {words.map((word, index) => (
        <motion.span
          key={index}
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.4,
            delay: delay + index * 0.05,
          }}
          viewport={{ once: false, amount: 0.5 }}
          className="inline-block mr-2"
        >
          {word}
        </motion.span>
      ))}
    </div>
  );
};

// ============ ANIMATED ICON HOVER ============
interface AnimatedIconHoverProps {
  children: ReactNode;
  className?: string;
}

export const AnimatedIconHover = ({ 
  children, 
  className = "" 
}: AnimatedIconHoverProps) => {
  return (
    <motion.div
      whileHover={{ rotate: 10, scale: 1.2 }}
      transition={{ duration: 0.3 }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

// ============ ANIMATED SCALE CARD ============
export const AnimatedScaleCard = ({ 
  children, 
  className = "", 
  delay = 0 
}: AnimatedCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.03 }}
      transition={{
        duration: 0.5,
        delay: delay * 0.1,
      }}
      viewport={{ once: false, amount: 0.3 }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

// ============ ANIMATED BORDER CARD ============
export const AnimatedBorderCard = ({ 
  children, 
  className = "", 
  delay = 0 
}: AnimatedCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{
        duration: 0.5,
        delay: delay * 0.1,
      }}
      viewport={{ once: false, amount: 0.3 }}
      className={className}
      whileHover="hover"
    >
      <motion.div
        initial={{ borderColor: "var(--border)" }}
        variants={{
          hover: {
            borderColor: "var(--accent)",
            transition: { duration: 0.3 },
          },
        }}
        className="relative h-full"
      >
        {children}
      </motion.div>
    </motion.div>
  );
};

// ============ ANIMATED FLOATING ELEMENT ============
interface AnimatedFloatingProps {
  children: ReactNode;
  className?: string;
  duration?: number;
}

export const AnimatedFloating = ({ 
  children, 
  className = "", 
  duration = 3 
}: AnimatedFloatingProps) => {
  return (
    <motion.div
      animate={{ y: [0, -20, 0] }}
      transition={{
        duration: duration,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

// ============ ANIMATED SLIDE IN ============
interface AnimatedSlideInProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "left" | "right" | "up" | "down";
}

export const AnimatedSlideIn = ({ 
  children, 
  className = "", 
  delay = 0,
  direction = "left"
}: AnimatedSlideInProps) => {
  const initialPosition = {
    left: { opacity: 0, x: -40 },
    right: { opacity: 0, x: 40 },
    up: { opacity: 0, y: 40 },
    down: { opacity: 0, y: -40 },
  };

  return (
    <motion.div
      initial={initialPosition[direction]}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      transition={{
        duration: 0.6,
        delay,
        ease: "easeOut",
      }}
      viewport={{ once: false, amount: 0.3 }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

// ============ ANIMATED COUNTER ============
interface AnimatedCounterProps {
  value: number;
  suffix?: string;
  className?: string;
}

export const AnimatedCounter = ({ 
  value, 
  suffix = "", 
  className = "" 
}: AnimatedCounterProps) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      onViewportEnter={() => {}}
      viewport={{ once: false }}
      className={className}
    >
      <motion.span
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: false }}
      >
        {value}
      </motion.span>
      {suffix}
    </motion.div>
  );
};

// ============ ANIMATED PULSE ============
export const AnimatedPulse = ({ 
  children, 
  className = "" 
}: AnimatedCardProps) => {
  return (
    <motion.div
      animate={{ scale: [1, 1.05, 1] }}
      transition={{
        duration: 2,
        repeat: Infinity,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
