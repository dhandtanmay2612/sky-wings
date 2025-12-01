import { motion } from "framer-motion";
import { ReactNode } from "react";

interface AnimatedSectionProps {
  children: ReactNode;
  delay?: number;
  direction?: "up" | "down" | "left" | "right";
  className?: string;
}

const AnimatedSection = ({ children, delay = 0, direction = "up", className = "" }: AnimatedSectionProps) => {
  // Skip animation on server or if reduced motion is preferred
  const isReducedMotion = typeof window === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  
  if (isReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const variants = {
    hidden: {
      opacity: 0,
      y: direction === "up" ? 18 : direction === "down" ? -18 : 0,
      x: direction === "left" ? 18 : direction === "right" ? -18 : 0,
    },
    visible: {
      opacity: 1,
      y: 0,
      x: 0,
      transition: {
        duration: 0.6,
        delay,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={variants}
      className={className}
    >
      {children}
    </motion.div>
  );
};

export default AnimatedSection;

