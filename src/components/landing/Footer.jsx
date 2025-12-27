import React from 'react';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 py-16 border-t border-slate-900">
        <div className="container mx-auto px-6 grid md:grid-cols-4 gap-12 mb-12">
           <div>
              <div className="flex items-center gap-2 font-bold text-xl text-white mb-6">
                <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white">P</div>
                ProjectPulse
              </div>
              <p className="mb-6 leading-relaxed">Making project management human again. Built for teams that care about quality.</p>
           </div>
           <div>
              <h4 className="font-bold text-white mb-6">Product</h4>
              <ul className="space-y-3">
                 <li><Link href="#features" className="hover:text-indigo-400 transition-colors">Features</Link></li>
                 <li><Link href="/pricing" className="hover:text-indigo-400 transition-colors">Pricing</Link></li>
              </ul>
           </div>
           <div>
              <h4 className="font-bold text-white mb-6">Company</h4>
              <ul className="space-y-3">
                 <li><Link href="/about" className="hover:text-indigo-400 transition-colors">About Us</Link></li>
                 <li><Link href="#" className="hover:text-indigo-400 transition-colors">Contact</Link></li>
              </ul>
           </div>
           <div>
              <h4 className="font-bold text-white mb-6">Legal</h4>
              <ul className="space-y-3">
                 <li><Link href="#" className="hover:text-indigo-400 transition-colors">Privacy</Link></li>
                 <li><Link href="#" className="hover:text-indigo-400 transition-colors">Terms</Link></li>
              </ul>
           </div>
        </div>
      </footer>
  );
}
