'use client';

import { Award, Shield, Zap, Wrench, Leaf, Clock } from 'lucide-react';

const credentials = [
  {
    icon: Shield,
    title: 'Porsche Master Certified',
    description: 'Factory-trained at the highest certification level',
  },
  {
    icon: Award,
    title: 'BMW Master Certified',
    description: 'Dual-brand expertise for comprehensive knowledge',
  },
  {
    icon: Wrench,
    title: 'ASE Certified',
    description: 'Nationally recognized automotive excellence',
  },
  {
    icon: Zap,
    title: 'EV Certified',
    description: 'Taycan and electric vehicle specialist',
  },
  {
    icon: Leaf,
    title: 'Diesel Certified',
    description: 'Cayenne and Panamera diesel expertise',
  },
  {
    icon: Clock,
    title: '17 Years Experience',
    description: 'Deep expertise across all Porsche generations',
  },
];

export default function Credentials() {
  return (
    <section className="py-20 md:py-32 bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-[#F0F0F0] mb-4">
            Certified Excellence
          </h2>
          <p className="text-lg text-[#A0A0A0] max-w-2xl mx-auto">
            Industry-leading certifications backed by nearly two decades of hands-on diagnostic experience.
          </p>
        </div>

        {/* Credentials Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
          {credentials.map((credential, index) => (
            <div
              key={credential.title}
              className="group bg-[#1A1A1A] border border-white/5 rounded-xl p-5 text-center hover:border-[#3461D2]/30 hover:bg-[#1A1A1A]/80 transition-all duration-300"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-12 h-12 rounded-xl bg-[#0F0F0F] flex items-center justify-center mx-auto mb-4 group-hover:bg-[#3461D2]/10 transition-colors">
                <credential.icon className="w-6 h-6 text-[#3461D2]" />
              </div>
              <h3 className="font-display text-sm font-semibold text-[#F0F0F0] mb-2">
                {credential.title}
              </h3>
              <p className="text-xs text-[#A0A0A0] leading-relaxed">{credential.description}</p>
            </div>
          ))}
        </div>

        {/* Value Props */}
        <div className="mt-16 grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <h3 className="font-display text-xl font-semibold text-[#F0F0F0] mb-3">
              No Guesswork
            </h3>
            <p className="text-[#A0A0A0]">
              Precise, methodical diagnosis using factory tools and proven methodology. Data-driven answers, not assumptions.
            </p>
          </div>
          <div className="text-center">
            <h3 className="font-display text-xl font-semibold text-[#F0F0F0] mb-3">
              No Upsells
            </h3>
            <p className="text-[#A0A0A0]">
              Honest recommendations focused solely on solving your problem. You only get what you need.
            </p>
          </div>
          <div className="text-center">
            <h3 className="font-display text-xl font-semibold text-[#F0F0F0] mb-3">
              No Wasted Time
            </h3>
            <p className="text-[#A0A0A0]">
              3-hour guaranteed response during business hours. Fast, focused, and efficient diagnostics.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
