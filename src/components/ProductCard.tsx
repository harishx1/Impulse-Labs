"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Product } from "@/data/products";
import clsx from "clsx";
import Link from "next/link";

interface ProductCardProps {
  product: Product;
  index: number;
  totalCards: number;
}

export function ProductCard({ product, index, totalCards }: ProductCardProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.85]);
  const opacity = useTransform(scrollYProgress, [0, 0.8, 1], [1, 1, 0]);
  const borderOpacity = useTransform(scrollYProgress, [0, 1], [0.1, 0]);

  const imageY = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const imageRotateX = useTransform(scrollYProgress, [0, 1], [0, 15]);
  
  const Icon = product.icon;
  const zIndex = index + 10;
  
  return (
    <Link href={`/products/${product.id}`} className="block">
      <div 
        ref={containerRef}
        className="h-[120vh] w-full flex justify-center relative cursor-pointer group"
      >
        <motion.div 
          style={{ 
            scale,
            opacity,
            top: "10vh",
            zIndex 
          }}
          className={clsx(
            "sticky w-full max-w-7xl h-[80vh] mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center",
            "rounded-3xl border border-white/5 bg-black/80 backdrop-blur-3xl overflow-hidden shadow-2xl transition-colors group-hover:border-accent-cyan/30"
          )}
        >
        {/* Abstract background glow behind the card */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] to-transparent pointer-events-none -z-10" />
        
        {/* Left/Right Text Content */}
        <div className={clsx(
          "flex flex-col justify-center h-full p-8 lg:p-12 relative z-10",
          index % 2 === 1 ? "lg:order-1" : "lg:order-2"
        )}>
          <div className="flex items-center gap-3 mb-6">
            <span className="px-3 py-1 text-xs font-mono tracking-widest border border-white/20 rounded-full text-white/60">
              {product.categoryBrand}
            </span>
            <span className="text-sm text-accent-cyan tracking-wide font-medium">{product.subtitle}</span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight mb-3">
            {product.name}
          </h2>
          <p className="text-sm font-mono text-white/40 mb-8 border-b border-white/10 pb-6 w-max">
            {product.targetPersona}
          </p>

          <p className="text-lg text-gray-300 font-light leading-relaxed mb-10 max-w-lg">
            {product.description}
          </p>

          <ul className="space-y-4">
            {product.features.map((feature, i) => (
              <li key={i} className="flex items-start gap-4 text-gray-400">
                <div className="mt-1 bg-white/5 p-1.5 rounded-md border border-white/10 text-accent-cyan shadow-[0_0_10px_rgba(0,229,255,0.1)]">
                  <Icon size={14} />
                </div>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Generated Concept Image Section */}
        <div className={clsx(
          "relative h-full w-full flex items-center justify-center overflow-hidden",
          index % 2 === 1 ? "lg:order-2" : "lg:order-1"
        )}>
          <motion.div 
            style={{ y: imageY, rotateX: imageRotateX, perspective: 1000 }}
            className="w-full h-full relative p-8"
          >
             <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-accent-cyan/5 via-transparent to-transparent opacity-50" />
             <motion.img 
               layoutId={`product-image-${product.id}`}
               src={product.imagePath}
               alt={`${product.name} High-End Concept`}
               className="w-full h-full object-contain filter drop-shadow-[0_0_30px_rgba(0,255,209,0.15)]"
             />
          </motion.div>
        </div>

      </motion.div>
      </div>
    </Link>
  );
}
