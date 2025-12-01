import { motion, useSpring, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

interface AnimatedCounterProps {
  value: number;
  suffix?: string;
  duration?: number;
  className?: string;
}

export const AnimatedCounter = ({ value, suffix = "", duration = 2, className = "" }: AnimatedCounterProps) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const isReducedMotion = typeof window === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  
  const [displayValue, setDisplayValue] = useState(0);
  const spring = useSpring(0, {
    stiffness: 100,
    damping: 40,
  });

  useEffect(() => {
    if (isInView && !isReducedMotion) {
      spring.set(value);
    }
  }, [isInView, value, spring, isReducedMotion]);

  useEffect(() => {
    if (isReducedMotion) {
      setDisplayValue(value);
    } else {
      const unsubscribe = spring.on("change", (latest) => {
        setDisplayValue(latest);
      });
      return unsubscribe;
    }
  }, [spring, value, isReducedMotion]);

  const formatNumber = (num: number) => {
    if (num < 1000) return Math.floor(num);
    if (num < 1000000) return `${(num / 1000).toFixed(1)}K`;
    return `${(num / 1000000).toFixed(1)}M`;
  };

  return (
    <span ref={ref} className={className}>
      {formatNumber(displayValue)}{suffix}
    </span>
  );
};

