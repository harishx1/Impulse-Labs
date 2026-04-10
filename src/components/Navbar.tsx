"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { DecipherText } from "./DecipherText";

export function Navbar() {
  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 px-6 py-4 backdrop-blur-lg bg-black/40 border-b border-white/5"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="text-xl font-medium tracking-tight text-white hover:opacity-80 transition-opacity">
          <DecipherText text="Impulse" speed={80} triggerOnHover={true} /><span className="text-white/50"><DecipherText text="Labs" speed={80} triggerOnHover={true} /></span>
        </Link>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link href="/" className="text-gray-400 hover:text-accent-cyan transition-colors block">
            <DecipherText text="Home" speed={80} triggerOnHover={true} />
          </Link>
          <Link href="/technology" className="text-gray-400 hover:text-accent-cyan transition-colors">
            <DecipherText text="Technology" speed={80} triggerOnHover={true} />
          </Link>
          <Link href="/about" className="text-gray-400 hover:text-accent-cyan transition-colors">
            <DecipherText text="About" speed={80} triggerOnHover={true} />
          </Link>
          <Link href="/government" className="text-gray-400 hover:text-accent-cyan transition-colors">
            <DecipherText text="Government" speed={80} triggerOnHover={true} />
          </Link>
          <Link href="/products" className="text-gray-400 hover:text-accent-cyan transition-colors block">
            <DecipherText text="Products" speed={80} triggerOnHover={true} />
          </Link>
          <Link 
            href="/waitlist" 
            className="px-4 py-2 rounded-full border border-white/10 text-white hover:bg-accent-cyan hover:border-accent-cyan hover:text-black transition-all group"
          >
            <DecipherText text="Waitlist" speed={80} className="transition-all" triggerOnHover={true} />
          </Link>
        </div>
      </div>
    </motion.nav>
  );
}
