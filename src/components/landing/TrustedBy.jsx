import React from 'react';
import { Globe, Zap, Layout, Shield, Trophy } from 'lucide-react';

export function TrustedBy() {
  return (
    <section className="py-12 border-y border-slate-100 bg-slate-50/50">
        <div className="container mx-auto px-6">
          <p className="text-center text-sm font-bold text-slate-400 tracking-widest uppercase mb-8">Trusted by 500+ Engineering Teams</p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-60 grayscale hover:grayscale-0 transition-all duration-700">
             <span className="text-xl font-extrabold text-slate-800 flex items-center gap-2"><Globe size={24} className="text-indigo-600"/> GlobalTech</span>
             <span className="text-xl font-extrabold text-slate-800 flex items-center gap-2"><Zap size={24} className="text-amber-500"/> FastScale</span>
             <span className="text-xl font-extrabold text-slate-800 flex items-center gap-2"><Layout size={24} className="text-purple-600"/> UXStudio</span>
             <span className="text-xl font-extrabold text-slate-800 flex items-center gap-2"><Shield size={24} className="text-emerald-500"/> SafeGuard</span>
             <span className="text-xl font-extrabold text-slate-800 flex items-center gap-2"><Trophy size={24} className="text-rose-500"/> WinCorp</span>
          </div>
        </div>
      </section>
  );
}
