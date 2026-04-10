import React from "react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="w-full border-t border-white/5 bg-black/50 backdrop-blur-md pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        <div className="col-span-1 md:col-span-2">
          <Link href="/" className="text-xl font-medium tracking-tight text-white inline-block mb-4">
            Impulse<span className="text-white/50">Labs</span>
          </Link>
          <p className="text-sm text-gray-400 font-light max-w-xs">
            Pushing the boundaries of human potential through advanced neural interfaces.
          </p>
        </div>
        
        <div>
          <h4 className="text-white font-medium mb-4 text-sm">Navigation</h4>
          <ul className="space-y-3 text-sm text-gray-500">
            <li><Link href="#products" className="hover:text-white transition-colors">Products</Link></li>
            <li><Link href="#technology" className="hover:text-white transition-colors">Technology</Link></li>
            <li><Link href="#about" className="hover:text-white transition-colors">About Us</Link></li>
            <li><Link href="#careers" className="hover:text-white transition-colors">Careers</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-medium mb-4 text-sm">Legal</h4>
          <ul className="space-y-3 text-sm text-gray-500">
            <li><Link href="#privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
            <li><Link href="#terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
            <li><Link href="#compliance" className="hover:text-white transition-colors">FDA Compliance</Link></li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between text-xs text-gray-600">
        <p>© {new Date().getFullYear()} ImpulseLabs Inc. All rights reserved.</p>
        <div className="flex gap-4 mt-4 md:mt-0 font-medium">
          <a href="#" className="hover:text-white transition-colors">Twitter</a>
          <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
          <a href="#" className="hover:text-white transition-colors">GitHub</a>
        </div>
      </div>
    </footer>
  );
}
