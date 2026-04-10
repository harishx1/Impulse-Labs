"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export function TechBackground() {
  const { scrollY } = useScroll();

  // Create a subtle parallax effect on the background grid as the user scrolls
  // Mapping scroll pixels down to a slight Y shift upward for the grid creates depth.
  const yParallax = useTransform(scrollY, [0, 5000], [0, -400]);
  const opacityFade = useTransform(scrollY, [0, 500], [0.4, 0.2]);

  return (
    <div className="fixed inset-0 z-[-50] pointer-events-none bg-black overflow-hidden flex items-center justify-center">
        {/* Core lighting gradient */}
        <div className="absolute inset-x-0 inset-y-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-accent-cyan/10 via-black to-black opacity-40 mx-auto max-w-7xl blur-3xl" />
        
        {/* Animated Cyber Grid */}
        <motion.div 
          style={{ 
            y: yParallax,
            opacity: opacityFade
          }}
          className="absolute w-[200vw] h-[200vh] -top-[50vh] -left-[50vw] [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]"
        >
          <div 
            className="w-full h-full opacity-30" 
            style={{
              backgroundImage: `
                linear-gradient(to right, rgba(0, 255, 209, 0.15) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(0, 255, 209, 0.15) 1px, transparent 1px)
              `,
              backgroundSize: "60px 60px",
              backgroundPosition: "center"
            }}
          />
        </motion.div>
    </div>
  );
}
