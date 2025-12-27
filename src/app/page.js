'use client';

import React from 'react';
import PublicNavbar from '@/components/shared/PublicNavbar';
import { Hero } from '@/components/landing/Hero';
import { TrustedBy } from '@/components/landing/TrustedBy';
import { FeaturesGrid } from '@/components/landing/FeaturesGrid';
import { DeepDive } from '@/components/landing/DeepDive';
import { Testimonials } from '@/components/landing/Testimonials';
import { CTA } from '@/components/landing/CTA';
import { Footer } from '@/components/landing/Footer';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      <PublicNavbar />
      <Hero />
      <TrustedBy />
      <FeaturesGrid />
      <DeepDive />
      <Testimonials />
      <CTA />
      <Footer />
    </div>
  );
}
