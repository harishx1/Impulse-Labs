"use client";

import React from "react";
import { motion } from "framer-motion";
import { BlurText } from "@/components/BlurText";

export default function GovernmentInitiativePage() {
  return (
    <div className="bg-transparent min-h-screen text-white overflow-hidden relative">
      <section className="relative pt-40 pb-20 px-6 max-w-5xl mx-auto flex flex-col items-center text-center">
        <span className="px-5 py-2 text-xs font-mono tracking-widest border border-accent-cyan/30 rounded-full text-accent-cyan mb-8 inline-block shadow-[0_0_20px_rgba(0,255,209,0.15)] bg-accent-cyan/5">
          THE NEUROLOGICAL ACCESSIBILITY INITIATIVE
        </span>
        
        <h1 className="text-5xl md:text-7xl font-medium tracking-tight mb-8">
          <BlurText text="Democratizing Tomorrow's" stagger={0.05} delay={0.1} /> <br />
          <BlurText text="Medicine, Today." className="text-accent-cyan" stagger={0.05} delay={0.4} />
        </h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-xl text-gray-300 font-light max-w-3xl leading-relaxed mb-16"
        >
          Historically, severe neurological conditions have demanded exorbitant international medical travel, placing life-changing treatments far out of reach for middle-class families. 
        </motion.p>
      </section>

      <section className="relative py-24 bg-[#020202] px-6 border-t border-accent-cyan/20">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-6"
          >
            <h2 className="text-4xl md:text-5xl font-medium tracking-tight text-white mb-2">
              A Strategic Partnership with the <span className="text-accent-cyan">Government of India</span>.
            </h2>
            <p className="text-lg text-gray-400 font-light leading-relaxed">
              By establishing dedicated domestic manufacturing and surgical hubs across India in partnership with the Ministry of Health, ImpulseLabs is eliminating the crushing costs of overseas medical infrastructure.
            </p>
            <p className="text-lg text-gray-400 font-light leading-relaxed">
              Our subsidies cover up to 80% of implant provisioning for qualifying patients, ensuring that world-class Brain-Computer Interfaces are available to those who need them most—right here at home.
            </p>

            <div className="grid grid-cols-2 gap-6 mt-8">
              <div className="border-l border-accent-cyan/30 pl-4">
                <p className="text-3xl font-medium text-white">80%</p>
                <p className="text-sm font-mono text-gray-500 mt-1 uppercase tracking-wider">Subsidization</p>
              </div>
              <div className="border-l border-accent-cyan/30 pl-4">
                <p className="text-3xl font-medium text-white">12+</p>
                <p className="text-sm font-mono text-gray-500 mt-1 uppercase tracking-wider">Regional Hubs</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative h-[600px] w-full bg-accent-cyan/5 border border-accent-cyan/10 rounded-3xl overflow-hidden flex flex-col justify-center p-12 shadow-2xl"
          >
             <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-accent-cyan/10 via-transparent to-transparent opacity-80" />
             <div className="relative z-10">
               <h3 className="text-2xl font-medium text-white mb-4">Patient Qualification Protocol</h3>
               <ul className="space-y-6">
                 <li className="flex items-start gap-4">
                   <div className="w-8 h-8 rounded-full bg-accent-cyan/10 flex items-center justify-center text-accent-cyan font-mono text-sm border border-accent-cyan/30 shrink-0">1</div>
                   <p className="text-gray-300 font-light">Register via the ImpulseLabs National Waitlist portal.</p>
                 </li>
                 <li className="flex items-start gap-4">
                   <div className="w-8 h-8 rounded-full bg-accent-cyan/10 flex items-center justify-center text-accent-cyan font-mono text-sm border border-accent-cyan/30 shrink-0">2</div>
                   <p className="text-gray-300 font-light">Undergo virtual screening with AI-assisted government clinical review boards.</p>
                 </li>
                 <li className="flex items-start gap-4">
                   <div className="w-8 h-8 rounded-full bg-accent-cyan/10 flex items-center justify-center text-accent-cyan font-mono text-sm border border-accent-cyan/30 shrink-0">3</div>
                   <p className="text-gray-300 font-light">Receive clearance for subsidized domestic surgery scheduling.</p>
                 </li>
               </ul>
             </div>
          </motion.div>

        </div>
      </section>

    </div>
  );
}
