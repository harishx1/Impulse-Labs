"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";

interface DecipherTextProps {
  text: string;
  className?: string;
  speed?: number;
  triggerOnHover?: boolean;
}

const CHARACTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()_+-=[]{}|;:,.<>?";

export function DecipherText({ text, className = "", speed = 30, triggerOnHover = true }: DecipherTextProps) {
  const [displayText, setDisplayText] = useState(text);
  const [isDeciphering, setIsDeciphering] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  const startDecipher = () => {
    if (isDeciphering) return;
    setIsDeciphering(true);
    let iteration = 0;

    if (intervalRef.current) clearInterval(intervalRef.current);

    intervalRef.current = setInterval(() => {
      setDisplayText((current) =>
        text
          .split("")
          .map((letter, index) => {
            if (index < iteration) {
              return text[index];
            }
            return CHARACTERS[Math.floor(Math.random() * CHARACTERS.length)];
          })
          .join("")
      );

      if (iteration >= text.length) {
        clearInterval(intervalRef.current as NodeJS.Timeout);
        setIsDeciphering(false);
      }

      iteration += 1 / 3;
    }, speed);
  };

  useEffect(() => {
    startDecipher();
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <motion.span
      className={className}
      onMouseEnter={triggerOnHover ? startDecipher : undefined}
    >
      {displayText}
    </motion.span>
  );
}
