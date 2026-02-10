import { motion } from "framer-motion";

interface LineRevealTextProps {
  text: string;
  className?: string;
  delay?: number;
  staggerDelay?: number;
  lineDuration?: number;
}

export default function LineRevealText({
  text,
  className = "",
  delay = 0,
  staggerDelay = 0.15,
  lineDuration = 0.5,
}: LineRevealTextProps) {
  // Split text by line breaks or treat whole text as single line
  const lines = text.split("\n").filter((line) => line.trim().length > 0);

  const lineVariants = {
    hidden: {
      opacity: 0,
      y: 24,
    },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        duration: lineDuration,
        delay: delay + i * staggerDelay,
        ease: "easeOut",
      },
    }),
  };

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
    >
      {lines.map((line, idx) => (
        <motion.div
          key={idx}
          custom={idx}
          variants={lineVariants}
          className="overflow-hidden inline-block w-full"
        >
          {line}
        </motion.div>
      ))}
    </motion.div>
  );
}
