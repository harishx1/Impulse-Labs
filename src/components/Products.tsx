"use client";

import React, { useRef } from "react";
import { productsList } from "@/data/products";
import { ProductCard } from "./ProductCard";

export function Products() {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section id="products" ref={containerRef} className="relative w-full pt-32 pb-48">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-[#040404] to-black -z-20" />
      
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-32 text-center sticky top-20 z-0">
        <h2 className="text-5xl md:text-7xl tracking-tight font-medium mb-6">
          Next-Generation Interfaces
        </h2>
        <p className="text-white/40 text-xl max-w-2xl mx-auto font-light">
          Seamlessly crossing the boundary between biological and artificial computation.
        </p>
      </div>

      <div className="w-full flex flex-col relative z-20 mt-[10vh]">
        {productsList.map((product, index) => (
          <ProductCard 
            key={product.id} 
            product={product} 
            index={index} 
            totalCards={productsList.length}
          />
        ))}
      </div>
    </section>
  );
}
