import React from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export function CTA() {
  return (
    <section className="py-32 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f46e5,#9333ea)] opacity-20"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        
        <div className="container mx-auto px-6 text-center relative z-10">
          <h2 className="text-5xl font-bold mb-8 tracking-tight">Ready to take control?</h2>
          <p className="text-xl text-indigo-100 mb-12 max-w-2xl mx-auto">
            Join 10,000+ teams who deliver better projects with less stress.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/register">
               <Button size="lg" className="h-16 px-12 text-xl font-bold rounded-full bg-white text-indigo-700 hover:bg-slate-100 border-none shadow-2xl hover:scale-105 transition-transform">
                  Get Started for Free
               </Button>
            </Link>
          </div>
          <p className="mt-8 text-sm text-indigo-300 font-medium">No credit card required. Cancel anytime.</p>
        </div>
      </section>
  );
}
