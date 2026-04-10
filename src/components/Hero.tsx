"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import Link from "next/link";

import { BlurText } from "@/components/BlurText";

const FRAME_COUNT = 30;

export function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const renderRequestedRef = useRef(false);
  const lastDrawnFrameRef = useRef(-1);

  // Load all 30 frames
  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;

    for (let i = 1; i <= FRAME_COUNT; i++) {
      const img = new Image();
      // Wait for load to ensure we don't draw empty
      img.onload = () => {
        loadedCount++;
        if (loadedCount === FRAME_COUNT) {
          // Once all are loaded, draw the first frame (index 0)
          setImages(loadedImages);
          if (canvasRef.current) {
            drawFrame(0, loadedImages, canvasRef.current);
            lastDrawnFrameRef.current = 0;
          }
        }
      };
      img.src = `/assets/chip-sequence/frame-${i}.webp`;
      loadedImages.push(img);
    }
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  // Calculate which frame to show
  const frameIndexTransformer = useTransform(scrollYProgress, [0, 1], [0, FRAME_COUNT - 1]);

  const drawFrame = (frameIndex: number, imgs: HTMLImageElement[], canvas: HTMLCanvasElement) => {
    const context = canvas.getContext("2d", { alpha: false }); // Optimize by telling browser no alpha channel
    if (!context || !imgs[frameIndex]) return;

    const img = imgs[frameIndex];
    context.clearRect(0, 0, canvas.width, canvas.height);
    
    const hRatio = canvas.width / img.width;
    const vRatio = canvas.height / img.height;
    const ratio = Math.max(hRatio, vRatio);
    const centerShift_x = (canvas.width - img.width * ratio) / 2;
    const centerShift_y = (canvas.height - img.height * ratio) / 2;

    context.drawImage(
      img,
      0, 0, img.width, img.height,
      centerShift_x, centerShift_y, img.width * ratio, img.height * ratio
    );
  };

  useMotionValueEvent(frameIndexTransformer, "change", (latest) => {
    if (images.length === 0 || !canvasRef.current) return;
    const frame = Math.round(latest);

    if (renderRequestedRef.current || frame === lastDrawnFrameRef.current) return;

    renderRequestedRef.current = true;
    requestAnimationFrame(() => {
      drawFrame(frame, images, canvasRef.current!);
      lastDrawnFrameRef.current = frame;
      renderRequestedRef.current = false;
    });
  });

  return (
    <section ref={sectionRef} className="relative w-full h-[300vh] bg-black">
      
      {/* Sticky Canvas Container */}
      <div className="sticky top-[72px] left-0 w-full h-[calc(100vh-72px)] overflow-hidden flex items-center justify-center flex-col">
        
        {/* The 60fps ScrollyCanvas */}
        <canvas 
          ref={canvasRef} 
          width={1920} 
          height={1080} 
          className="absolute inset-0 w-full h-full object-cover opacity-80"
        />

        {/* Overlay Content */}
        <div className="relative z-10 w-full max-w-5xl mx-auto px-6 text-center pointer-events-none">
          <motion.h1 
             style={{ 
               y: useTransform(scrollYProgress, [0, 0.5], [0, -200]),
               opacity: useTransform(scrollYProgress, [0, 0.4], [1, 0])
             }}
             className="text-6xl md:text-8xl tracking-tighter font-medium mb-6 drop-shadow-2xl"
          >
            <BlurText text="Merge with" stagger={0.1} delay={0.2} />
            <br />
            <BlurText text="the Future." className="text-white/40" stagger={0.1} delay={0.5} />
          </motion.h1>
          
          <motion.div
            style={{ 
              opacity: useTransform(scrollYProgress, [0.4, 0.6, 1], [0, 1, 1]),
              y: useTransform(scrollYProgress, [0.3, 0.6], [100, 0])
            }}
            className="flex flex-col items-center pointer-events-auto mt-20"
          >
            <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-12 tracking-wide font-light">
              We decode neurons to unlock boundless possibilities. The chip sequence establishes direct parity with cortical patterns.
            </p>
            <div className="flex gap-6">
              <Link 
                href="/products" 
                className="px-8 py-4 rounded-full bg-white text-black font-medium hover:scale-105 transition-transform"
              >
                Explore Interfaces
              </Link>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}
