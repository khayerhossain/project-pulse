'use client';

import React from 'react';
import PublicNavbar from '@/components/shared/PublicNavbar';
import { Footer } from '@/components/landing/Footer';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <PublicNavbar />
      <main className="pt-32 pb-20 container mx-auto px-6 max-w-4xl">
        <h1 className="text-4xl font-bold text-slate-900 mb-8">About ProjectPulse</h1>
        <p className="text-xl text-slate-600 mb-6 leading-relaxed">
          ProjectPulse was born from a simple frustration: clients never knew what was happening, and developers were tired of writing long emails.
        </p>
        <p className="text-lg text-slate-600 mb-6 leading-relaxed">
          We built a platform that bridges the gap. By automating health scores and simplifying status updates, we give everyone the transparency they crave without the administrative overhead.
        </p>
        <div className="bg-slate-50 p-8 rounded-2xl border border-slate-100 my-12">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Our Mission</h2>
            <p className="text-slate-700">To make project management feel human again, by replacing micromanagement with radical transparency.</p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
