import { productsList } from "@/data/products";
import { notFound } from "next/navigation";
import Link from "next/link";
import { BlurText } from "@/components/BlurText";
import { ScrollReveal } from "@/components/ScrollReveal";

// MUST implement generateStaticParams because output: "export" is defined in next.config.ts
export async function generateStaticParams() {
  return productsList.map((product) => ({
    id: product.id,
  }));
}

export default async function ProductPage(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const product = productsList.find((p) => p.id === params.id);
  
  if (!product) {
    notFound();
  }

  const Icon = product.icon;

  return (
    <div className="bg-[#010204] min-h-screen text-white">
      {/* Dynamic Cinematic Hero */}
      <section className="relative w-full h-screen flex flex-col items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-600/20 via-black to-black opacity-60 pointer-events-none" />
        
        <div className="absolute inset-x-0 top-16 container mx-auto px-6 z-50 text-sm">
           <Link href="/products" className="text-gray-400 hover:text-blue-300 transition-colors flex items-center gap-2 group w-max">
             <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:-translate-x-1 transition-transform">
               <line x1="19" y1="12" x2="5" y2="12"></line>
               <polyline points="12 19 5 12 12 5"></polyline>
             </svg>
             Return to Catalog
           </Link>
        </div>

        <div className="relative z-10 w-full max-w-6xl mx-auto px-6 h-full flex flex-col items-center justify-center pt-20">
          <div className="w-full max-w-4xl h-[50vh] relative mb-12">
            <img 
              src={product.imagePath} 
              alt={product.name} 
              className="w-full h-full object-contain filter drop-shadow-[0_0_80px_rgba(37,99,235,0.4)] animate-float"
              style={{ animation: "float 6s ease-in-out infinite" }}
            />
          </div>
          
          <div className="text-center group">
            <span className="px-4 py-1.5 text-xs font-mono tracking-widest border border-blue-500/20 rounded-full text-blue-300 mb-6 inline-block">
              {product.categoryBrand} — {product.targetPersona}
            </span>
            <h1 className="text-7xl md:text-9xl font-medium tracking-tighter mb-4">
              <BlurText text={product.name} stagger={0.05} delay={0.1} />
            </h1>
            <p className="text-xl md:text-2xl text-blue-400 font-light tracking-wide max-w-2xl mx-auto">
              <BlurText text={product.subtitle} stagger={0.01} delay={0.6} />
            </p>
          </div>
        </div>
      </section>

      {/* Specifications Details */}
      <section className="w-full bg-[#02040a] py-32 px-6 border-t border-blue-900/30">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-20 items-start">
            
            <ScrollReveal 
              x={-50} 
              y={0}
              className="w-full lg:w-1/3 sticky top-32"
            >
              <h2 className="text-3xl font-medium mb-6 text-white/50">Core Concept.</h2>
              <p className="text-xl text-gray-300 font-light leading-relaxed mb-12">
                {product.description}
              </p>

              {/* Added Custom Information Section  */}
              <div className="bg-blue-900/10 border border-blue-500/20 rounded-3xl p-8 mb-12 hidden md:block shadow-[0_0_30px_rgba(37,99,235,0.05)]">
                <h4 className="text-sm tracking-widest font-mono text-blue-400 uppercase mb-4">Phase II Clinical Metrics</h4>
                <ul className="space-y-4 text-sm text-gray-300 leading-relaxed font-light">
                  <li className="flex justify-between border-b border-blue-500/20 pb-2"><span>Latency Rate</span> <span className="text-white">{'< 4ms'}</span></li>
                  <li className="flex justify-between border-b border-blue-500/20 pb-2"><span>Biocompatibility Score</span> <span className="text-white">99.8%</span></li>
                  <li className="flex justify-between pb-2"><span>Decryption Fidelity</span> <span className="text-white">99.1%</span></li>
                </ul>
              </div>

              <Link 
                href="/waitlist" 
                className="inline-block px-8 py-4 w-full text-center rounded-full bg-blue-600 border border-blue-500 text-white font-medium hover:scale-105 hover:bg-blue-500 transition-all shadow-[0_0_20px_rgba(37,99,235,0.3)]"
              >
                Join Waitlist Pipeline
              </Link>
            </ScrollReveal>
            
            <div className="w-full lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-6">
              {product.features.map((feature, i) => (
                <ScrollReveal 
                  key={i} 
                  delay={i * 0.1}
                  y={50}
                  className="bg-[#050914] border border-blue-900/50 p-8 rounded-[2rem] shadow-xl hover:border-blue-500/50 transition-colors h-full"
                >
                  <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 mb-6 shadow-[0_0_15px_rgba(37,99,235,0.2)]">
                    <Icon size={24} />
                  </div>
                  <h3 className="text-xl font-medium mb-3">Module 0{i + 1}</h3>
                  <p className="text-gray-400 leading-relaxed text-sm">
                    {feature}
                  </p>
                </ScrollReveal>
              ))}
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
