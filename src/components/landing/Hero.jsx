import React from 'react';
import Link from 'next/link';
import { ArrowRight, Activity } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export function Hero() {
  return (
    <section className="pt-32 pb-20 px-6 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-50 via-white to-white overflow-hidden">
        <div className="container mx-auto text-center max-w-5xl relative">
          
          {/* Decorative background blobs */}
          <div className="absolute -top-20 -left-20 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
          <div className="absolute top-0 -right-20 w-72 h-72 bg-indigo-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>

          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-indigo-100 text-indigo-700 text-sm font-medium mb-8 animate-in fade-in slide-in-from-bottom-4 duration-500 shadow-sm hover:shadow-md transition-all">
                <span className="flex h-2 w-2 rounded-full bg-indigo-600 animate-pulse"></span>
                v2.0 is Live: See what's new
            </div>
            
            <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight mb-8 leading-[1.1] animate-in fade-in slide-in-from-bottom-6 duration-700">
                Manage Projects with <br className="hidden md:block" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 animate-gradient-x">Radical Transparency</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-900">
                The all-in-one platform for health scores, risk management, and client feedback. Stop guessing, start delivering.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom-10 duration-1000">
                <Link href="/register">
                <Button size="lg" className="h-16 px-10 text-xl rounded-full shadow-xl shadow-indigo-200 hover:shadow-2xl hover:shadow-indigo-300 hover:-translate-y-1 transition-all bg-indigo-600 hover:bg-indigo-700">
                    Start Free Trial <ArrowRight className="ml-2 h-6 w-6" />
                </Button>
                </Link>
                <Link href="#demo">
                    <Button size="lg" variant="secondary" className="h-16 px-10 text-xl rounded-full border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 shadow-sm hover:shadow-md transition-all">
                    See Functionality
                    </Button>
                </Link>
            </div>
          </div>
          
          {/* Glassmorphism Dashboard Preview */}
          <div className="mt-20 relative mx-auto max-w-5xl animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-200">
             <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent z-20 h-full w-full pointer-events-none"></div>
             <div className="rounded-2xl border border-slate-200/60 shadow-2xl overflow-hidden glass-card p-3 bg-white/40 backdrop-blur-xl">
                 <div className="bg-slate-50 rounded-xl overflow-hidden aspect-[16/9] flex items-center justify-center relative border border-slate-100">
                    <div className="absolute inset-0 bg-[url('https://i.ibb.co/27WzDC15/1.jpg')] bg-cover bg-center opacity-20 transform hover:scale-105 transition-transform duration-1000"></div>
                    <div className="relative text-center p-8 z-10 glass-card bg-white/80 p-12 rounded-2xl shadow-lg backdrop-blur-sm border border-white/50">
                       <Activity className="mx-auto h-24 w-24 text-indigo-600 mb-6 drop-shadow-lg" />
                       <h3 className="text-3xl font-bold text-slate-900 mb-2">ProjectPulse Dashboard</h3>
                       <p className="text-slate-500 text-lg">Real-time health monitoring & risk analytics</p>
                    </div>
                 </div>
             </div>
          </div>
        </div>
      </section>
  );
}
