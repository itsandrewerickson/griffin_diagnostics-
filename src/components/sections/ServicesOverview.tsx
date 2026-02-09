'use client';

import Link from 'next/link';
import { Phone, Mail, Video, Crown, ArrowRight, Check } from 'lucide-react';

const services = [
  {
    id: 'intro',
    icon: Phone,
    title: 'Free Intro Call',
    description: 'Start with a 15-minute consultation to discuss your Porsche issues and see how I can help.',
    features: ['No commitment required', 'Qualify your diagnostic needs', 'Get expert recommendations'],
    cta: 'Schedule Call',
    href: '/book?service=intro',
    highlighted: false,
  },
  {
    id: 'email',
    icon: Mail,
    title: 'Email Diagnostic',
    description: 'Async expert review with detailed analysis. Upload media, get a comprehensive "Guided Next Steps" report.',
    features: ['3-hour response during business hours', 'Media upload support', 'Detailed written report'],
    cta: 'Get Started',
    href: '/book?service=email',
    highlighted: true,
  },
  {
    id: 'video',
    icon: Video,
    title: 'Live Video Session',
    description: 'Real-time screen sharing for live data analysis. Walk through diagnostics together.',
    features: ['30 or 60-minute sessions', 'Real-time screen sharing', 'Interactive troubleshooting'],
    cta: 'Book Session',
    href: '/book?service=video',
    highlighted: false,
  },
  {
    id: 'retainer',
    icon: Crown,
    title: 'Retainer Program',
    description: 'VIP access with priority support, direct phone/text, and dedicated availability.',
    features: ['Priority email alias', 'Direct phone & text access', 'Expanded scheduling availability'],
    cta: 'Learn More',
    href: '/services#retainer',
    highlighted: false,
  },
];

export default function ServicesOverview() {
  return (
    <section className="py-20 md:py-32 bg-[#0A0A0A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-[#F0F0F0] mb-4">
            Diagnostic Services
          </h2>
          <p className="text-lg text-[#A0A0A0] max-w-2xl mx-auto">
            Choose the support level that fits your needs. From quick consultations to comprehensive ongoing partnerships.
          </p>
        </div>

        {/* Service Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div
              key={service.id}
              className={`relative rounded-2xl p-6 transition-all duration-300 card-hover ${
                service.highlighted
                  ? 'bg-gradient-to-b from-[#3461D2]/20 to-[#1A1A1A] border-2 border-[#3461D2]/50'
                  : 'bg-[#1A1A1A] border border-white/5 hover:border-white/10'
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {service.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-[#3461D2] rounded-full text-xs font-medium text-white">
                  Most Popular
                </div>
              )}

              {/* Icon */}
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${
                  service.highlighted ? 'bg-[#3461D2]' : 'bg-[#0F0F0F]'
                }`}
              >
                <service.icon
                  className={`w-6 h-6 ${service.highlighted ? 'text-white' : 'text-[#3461D2]'}`}
                />
              </div>

              {/* Content */}
              <h3 className="font-display text-xl font-semibold text-[#F0F0F0] mb-3">
                {service.title}
              </h3>
              <p className="text-sm text-[#A0A0A0] mb-5 leading-relaxed">
                {service.description}
              </p>

              {/* Features */}
              <ul className="space-y-2 mb-6">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-sm text-[#A0A0A0]">
                    <Check className="w-4 h-4 text-[#3461D2] mt-0.5 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <Link
                href={service.href}
                className={`w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg font-medium text-sm transition-all group ${
                  service.highlighted
                    ? 'bg-[#3461D2] hover:bg-[#4573E8] text-white'
                    : 'bg-[#0F0F0F] hover:bg-[#252525] text-[#F0F0F0] border border-white/10'
                }`}
              >
                {service.cta}
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          ))}
        </div>

        {/* View All Link */}
        <div className="text-center mt-12">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-[#3461D2] hover:text-[#4573E8] font-medium transition-colors group"
          >
            View full pricing & details
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
