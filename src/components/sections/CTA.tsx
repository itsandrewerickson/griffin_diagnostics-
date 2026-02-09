'use client';

import Link from 'next/link';
import { ArrowRight, Clock, Shield, MessageSquare } from 'lucide-react';

export default function CTA() {
  return (
    <section className="py-20 md:py-32 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#3461D2]/10 via-[#0F0F0F] to-[#0F0F0F]" />

      {/* Decorative elements */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#3461D2]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#3461D2]/5 rounded-full blur-3xl" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Content */}
        <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-[#F0F0F0] mb-6">
          Ready to Solve Your
          <br />
          <span className="text-gradient">Porsche Problem?</span>
        </h2>

        <p className="text-lg md:text-xl text-[#A0A0A0] mb-8 max-w-2xl mx-auto">
          Stop guessing and start solving. Schedule your free 15-minute intro call and get expert guidance on your next steps.
        </p>

        {/* CTA Button */}
        <Link
          href="/book"
          className="btn-primary inline-flex items-center gap-3 px-8 py-4 rounded-lg text-lg font-medium text-white mb-12 group"
        >
          Schedule Your Free Intro Call
          <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
        </Link>

        {/* Trust indicators */}
        <div className="flex flex-wrap justify-center gap-8 md:gap-12">
          <div className="flex items-center gap-2 text-[#A0A0A0]">
            <Clock className="w-5 h-5 text-[#3461D2]" />
            <span className="text-sm">15-minute call</span>
          </div>
          <div className="flex items-center gap-2 text-[#A0A0A0]">
            <Shield className="w-5 h-5 text-[#3461D2]" />
            <span className="text-sm">No commitment</span>
          </div>
          <div className="flex items-center gap-2 text-[#A0A0A0]">
            <MessageSquare className="w-5 h-5 text-[#3461D2]" />
            <span className="text-sm">Direct expert access</span>
          </div>
        </div>
      </div>
    </section>
  );
}
