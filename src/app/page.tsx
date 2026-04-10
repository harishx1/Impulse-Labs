import { Hero } from "@/components/Hero";
import { ScrollReveal } from "@/components/ScrollReveal";
import { BlurText } from "@/components/BlurText";

export default function Home() {
  return (
    <>
      <Hero />
      
      {/* The Revolution Manifesto Section */}
      <section className="relative w-full bg-[#020202] py-32 md:py-48 px-6 border-t border-accent-cyan/10 overflow-hidden">
        {/* Deep Background styling for transition */}
        <div className="absolute inset-x-0 top-0 h-[500px] bg-gradient-to-b from-black to-transparent pointer-events-none z-10" />

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-20">
          
          {/* Narrative Text */}
          <ScrollReveal x={-50} className="flex flex-col gap-8">
            <span className="px-5 py-2 text-xs font-mono tracking-widest border border-accent-cyan/30 rounded-full text-accent-cyan inline-block shadow-[0_0_20px_rgba(0,255,209,0.15)] bg-accent-cyan/5 w-max">
              OUR MANIFESTO
            </span>
            
            <h2 className="text-5xl md:text-7xl font-medium tracking-tight text-white leading-[1.1]">
              <BlurText text="Revolutionizing" stagger={0.05} delay={0.1} /> <br />
              <BlurText text="Humanity's Code." className="text-accent-cyan" stagger={0.05} delay={0.4} />
            </h2>
            
            <div className="text-xl text-gray-300 font-light leading-relaxed space-y-6 mt-4">
              <p>
                The digital and biological realms are no longer parallel—they are intersecting. At ImpulseLabs, we are actively dismantling the boundaries of human limitation.
              </p>
              <p>
                By engineering hyper-scalable Brain-Computer Interfaces, we are not just curing severe neurological ailments. We are upgrading the foundational architecture of the human experience.
              </p>
            </div>
          </ScrollReveal>

          {/* Cinematic Looping Video */}
          <ScrollReveal delay={0.3} y={50} className="relative w-full aspect-[4/5] md:aspect-square lg:aspect-[4/5] rounded-[2rem] overflow-hidden border border-white/10 shadow-[0_0_50px_rgba(0,255,209,0.1)] group">
             <div className="absolute inset-0 bg-accent-cyan/20 opacity-0 group-hover:opacity-100 transition-opacity mix-blend-overlay z-10 pointer-events-none" />
             <video 
               autoPlay 
               loop 
               muted 
               playsInline 
               className="w-full h-full object-cover filter brightness-[0.85] contrast-[1.1] transition-transform duration-1000 group-hover:scale-105"
             >
               <source src="/assets/revolution.mp4" type="video/mp4" />
             </video>
          </ScrollReveal>

        </div>
      </section>
    </>
  );
}
