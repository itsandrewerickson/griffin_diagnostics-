'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Shield, Clock, Award } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0F0F0F] via-[#0F0F0F] to-[#1A1A1A]" />

      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div className="animate-fade-in">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#3461D2]/10 border border-[#3461D2]/20 mb-6">
              <Shield className="w-4 h-4 text-[#3461D2]" />
              <span className="text-sm font-medium text-[#3461D2]">Technical Investigator</span>
            </div>

            {/* Headline */}
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              <span className="text-[#F0F0F0]">Precision Porsche</span>
              <br />
              <span className="text-gradient">Diagnostics</span>
            </h1>

            {/* Subheadline */}
            <p className="text-lg md:text-xl text-[#A0A0A0] mb-8 max-w-lg leading-relaxed">
              Straight answers for solving complex issues. 17 years of experience delivering precise, methodical diagnosis done correctly the first time, every time.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Link
                href="/book"
                className="btn-primary px-8 py-4 rounded-lg text-base font-medium text-white inline-flex items-center justify-center gap-2 group"
              >
                Schedule Free Intro Call
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/services"
                className="px-8 py-4 rounded-lg text-base font-medium text-[#F0F0F0] bg-[#1A1A1A] border border-white/10 hover:border-white/20 transition-colors inline-flex items-center justify-center"
              >
                View Services
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#1A1A1A] flex items-center justify-center">
                  <Award className="w-5 h-5 text-[#3461D2]" />
                </div>
                <div>
                  <p className="text-sm font-medium text-[#F0F0F0]">Dual Master</p>
                  <p className="text-xs text-[#A0A0A0]">Certified</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-[#1A1A1A] flex items-center justify-center">
                  <Clock className="w-5 h-5 text-[#3461D2]" />
                </div>
                <div>
                  <p className="text-sm font-medium text-[#F0F0F0]">3-Hour</p>
                  <p className="text-xs text-[#A0A0A0]">Response SLA</p>
                </div>
              </div>
              <div className="flex items-center gap-3 col-span-2 sm:col-span-1">
                <div className="w-10 h-10 rounded-lg bg-[#1A1A1A] flex items-center justify-center">
                  <Shield className="w-5 h-5 text-[#3461D2]" />
                </div>
                <div>
                  <p className="text-sm font-medium text-[#F0F0F0]">17 Years</p>
                  <p className="text-xs text-[#A0A0A0]">Experience</p>
                </div>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative animate-fade-in stagger-2">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden">
              {/* Gradient overlay on image */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F] via-transparent to-transparent z-10" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0F0F0F]/50 via-transparent to-transparent z-10" />

              <Image
                src="/images/hero1.jpg"
                alt="Garrett Griffin - Technical Investigator"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            </div>

            {/* Floating card */}
            <div className="absolute -bottom-6 -left-6 md:left-6 bg-[#1A1A1A] border border-white/10 rounded-xl p-4 z-20 shadow-2xl">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-[#3461D2]/20 flex items-center justify-center">
                  <Shield className="w-6 h-6 text-[#3461D2]" />
                </div>
                <div>
                  <p className="text-sm font-medium text-[#F0F0F0]">Garrett Griffin</p>
                  <p className="text-xs text-[#A0A0A0]">Porsche Master Certified</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-[#3461D2]/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
    </section>
  );
}
