'use client';

import React from 'react';
import PublicNavbar from '@/components/shared/PublicNavbar';
import { FeaturesGrid } from '@/components/landing/FeaturesGrid';
import { DeepDive } from '@/components/landing/DeepDive';
import { Footer } from '@/components/landing/Footer';
import { CTA } from '@/components/landing/CTA';

export default function FeaturesPage() {
  return (
    <div className="min-h-screen bg-white">
      <PublicNavbar />
      <main className="pt-20">
        <div className="bg-slate-50 py-20 text-center">
             <h1 className="text-4xl font-bold text-slate-900 mb-4">Powerful Features</h1>
             <p className="text-xl text-slate-600">Everything you need to deliver success.</p>
        </div>
        <FeaturesGrid />
        <DeepDive />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
