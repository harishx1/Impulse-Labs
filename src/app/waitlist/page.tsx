"use client";

import React from "react";
import { motion } from "framer-motion";

export default function WaitlistPage() {
  return (
    <section className="min-h-screen bg-black flex items-center justify-center p-6 relative overflow-hidden">
      
      {/* Background Glow */}
      <motion.div 
        animate={{ scale: [1, 1.05, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent-cyan/10 rounded-full blur-[100px] pointer-events-none"
      />

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 w-full max-w-lg border border-white/10 bg-black/60 backdrop-blur-xl p-10 md:p-14 rounded-3xl shadow-2xl"
      >
        <h2 className="text-3xl md:text-4xl font-medium tracking-tight text-white mb-4">
          Join the Registry
        </h2>
        <p className="text-gray-400 text-sm mb-8 leading-relaxed">
          The ImpulseLabs patient registry is currently open for individuals with quadriplegia or ALS to participate in our upcoming clinical trials.
        </p>

        <form className="flex flex-col gap-5">
          <div>
            <label className="text-xs font-mono tracking-widest text-white/50 uppercase block mb-2">Full Name</label>
            <input 
              type="text" 
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent-cyan transition-colors"
              placeholder="Doe, Jane"
            />
          </div>
          
          <div>
            <label className="text-xs font-mono tracking-widest text-white/50 uppercase block mb-2">Email Address</label>
            <input 
              type="email" 
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent-cyan transition-colors"
              placeholder="jane@example.com"
            />
          </div>

          <div>
            <label className="text-xs font-mono tracking-widest text-white/50 uppercase block mb-2">Primary Condition</label>
            <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent-cyan transition-colors appearance-none">
              <option className="bg-black text-white">Select Condition</option>
              <option className="bg-black text-white">Spinal Cord Injury</option>
              <option className="bg-black text-white">Amyotrophic Lateral Sclerosis (ALS)</option>
              <option className="bg-black text-white">Vision Impairment</option>
              <option className="bg-black text-white">Hearing Impairment</option>
              <option className="bg-black text-white">Other</option>
            </select>
          </div>

          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full mt-4 bg-white text-black font-medium py-4 rounded-xl shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:shadow-[0_0_30px_rgba(255,255,255,0.3)] transition-shadow"
          >
            Submit Application
          </motion.button>
        </form>
      </motion.div>
    </section>
  );
}
