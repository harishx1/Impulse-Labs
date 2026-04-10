"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function TechnologyPage() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef });

  // Map vertical scroll progress to horizontal movement
  const xTransform = useTransform(scrollYProgress, [0, 1], ["0%", "-66%"]);

  return (
    <section ref={containerRef} className="h-[300vh] relative bg-black">
      <div className="sticky top-0 h-screen overflow-hidden flex items-center">
        
        <motion.div style={{ x: xTransform }} className="flex gap-32 px-32 whitespace-nowrap items-center h-full">
          {/* Item 1 */}
          <div className="w-[80vw] max-w-4xl flex flex-col gap-6 shrink-0">
            <h2 className="text-6xl md:text-8xl font-medium tracking-tighter text-white">
              Nano-scale <br/><span className="text-white/40">Electrodes.</span>
            </h2>
            <p className="text-xl text-gray-400 whitespace-normal leading-relaxed max-w-xl">
              Our proprietary 4,096-channel array integrates directly into the motor cortex without vascular interception. At the scale of 4 microns, our threads are safely embedded by surgical robotics.
            </p>
          </div>

          {/* Item 2 */}
          <div className="w-[80vw] max-w-4xl flex flex-col gap-6 shrink-0">
            <h2 className="text-6xl md:text-8xl font-medium tracking-tighter text-white">
              Custom <br/><span className="text-white/40">Silicon.</span>
            </h2>
            <p className="text-xl text-gray-400 whitespace-normal leading-relaxed max-w-xl">
              Processing 15,000 action potentials per second requires unprecedented efficiency. Our on-board ASICs decode raw neural spikes locally, transmitting only low-latency movement vectors.
            </p>
          </div>

          {/* Item 3 */}
          <div className="w-[80vw] max-w-4xl flex flex-col gap-6 shrink-0 pr-32">
            <h2 className="text-6xl md:text-8xl font-medium tracking-tighter text-white">
              Biocompatible <br/><span className="text-white/40">Polymers.</span>
            </h2>
            <p className="text-xl text-gray-400 whitespace-normal leading-relaxed max-w-xl">
              Long-term stability is ensured using advanced hermetic titanium casing and flexible polymer threads, eliminating immune rejection and ensuring decades of seamless operation.
            </p>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
