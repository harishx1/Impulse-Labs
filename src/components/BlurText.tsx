"use client";

import { motion } from "framer-motion";

interface BlurTextProps {
  text: string;
  delay?: number;
  className?: string;
  stagger?: number;
}

export function BlurText({ text, delay = 0, className = "", stagger = 0.1 }: BlurTextProps) {
  const words = text.split(" "); // Using space to split for sentence-level word staggering

  return (
    <span className={`inline-block ${className}`}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ filter: "blur(20px)", opacity: 0, scale: 0.9 }}
          whileInView={{ filter: "blur(0px)", opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{
            duration: 1.2,
            delay: delay + i * stagger,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="inline-block mr-[0.25em] whitespace-nowrap"
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
}
