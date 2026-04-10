"use client";

import React from "react";
import { motion } from "framer-motion";

export default function AboutPage() {
  const textVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.8,
        ease: "easeOut" as const,
      },
    }),
  };

  const lines = [
    "We are a collective of",
    "student developers,",
    "making mankind better.",
    "Our mission:",
    "To solve brain and spine",
    "diseases with a seamless",
    "implantable device."
  ];

  return (
    <section className="min-h-screen bg-black flex flex-col items-center justify-center p-6 pt-32 pb-48">
      <div className="max-w-4xl w-full">
        {lines.map((line, i) => (
          <div key={i} className="overflow-hidden mb-2">
            <motion.h2
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-100px" }}
              variants={textVariants}
              className={`text-5xl md:text-7xl font-medium tracking-tight ${
                i > 2 ? "text-white/40" : "text-white"
              }`}
            >
              {line}
            </motion.h2>
          </div>
        ))}

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          viewport={{ once: true }}
          className="mt-16 text-xl text-accent-cyan font-mono tracking-widest uppercase"
        >
          Established 2026
        </motion.p>
      </div>

      {/* Leadership / Team Section */}
      <div className="max-w-6xl w-full mt-32 px-6">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {[
            { name: "Harish Pudake", role: "Student Developer", image: "/assets/team/harish.jpg" },
            { name: "Pardnesh Gawade", role: "Student Developer", image: "/assets/team/pardnesh.jpg" },
            { name: "Chaitanya Sawant", role: "Student Developer", image: "/assets/team/chaitanya.jpg" }
          ].map((student, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2, duration: 0.8 }}
              viewport={{ once: true, margin: "-50px" }}
              className="bg-white/5 border border-white/10 rounded-[2rem] p-4 flex flex-col items-center hover:border-accent-cyan/30 transition-colors group shadow-2xl"
            >
              <div className="w-full aspect-[4/5] rounded-3xl overflow-hidden mb-6 relative bg-white/5">
                <div className="absolute inset-0 bg-accent-cyan/20 opacity-0 group-hover:opacity-100 transition-opacity mix-blend-overlay z-10" />
                <img 
                  src={student.image} 
                  alt={student.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>
              <h3 className="text-2xl font-medium tracking-tight mb-2">{student.name}</h3>
              <p className="text-sm font-mono tracking-widest text-accent-cyan uppercase mb-4">{student.role}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
