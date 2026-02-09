import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  Shield,
  Award,
  Wrench,
  Zap,
  Leaf,
  Clock,
  ArrowRight,
  Target,
  Lightbulb,
  Users,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Garrett Griffin | Griffin Diagnostics',
  description:
    'Meet Garrett Griffin: Porsche Master Certified Technical Investigator with 17 years of experience and dual Master certifications in Porsche and BMW.',
};

const credentials = [
  {
    icon: Shield,
    title: 'Porsche Master Certified',
    description: 'Factory-trained at the highest certification level for Porsche vehicles.',
  },
  {
    icon: Award,
    title: 'BMW Master Certified',
    description: 'Dual-brand expertise providing comprehensive German automotive knowledge.',
  },
  {
    icon: Wrench,
    title: 'ASE Certified',
    description: 'Nationally recognized certification for automotive service excellence.',
  },
  {
    icon: Zap,
    title: 'EV Certified',
    description: 'Specialized training for Taycan and electric vehicle diagnostics.',
  },
  {
    icon: Leaf,
    title: 'Diesel Certified',
    description: 'Expert diagnostics for Cayenne and Panamera diesel powertrains.',
  },
  {
    icon: Clock,
    title: '17 Years Experience',
    description: 'Deep expertise spanning all Porsche generations from air-cooled to modern.',
  },
];

const values = [
  {
    icon: Target,
    title: 'Precision First',
    description:
      'Every diagnosis is methodical and data-driven. No guesswork, no assumptions—just accurate answers based on evidence.',
  },
  {
    icon: Lightbulb,
    title: 'Clear Communication',
    description:
      'Technical complexity translated into clear, actionable guidance. You\'ll understand exactly what\'s happening and why.',
  },
  {
    icon: Users,
    title: 'Your Advocate',
    description:
      'I work for you, not a dealership or shop. My only interest is helping you make informed decisions about your Porsche.',
  },
];

export default function AboutPage() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-[#0F0F0F] to-[#0A0A0A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Image */}
            <div className="relative order-2 lg:order-1">
              <div className="relative aspect-[4/5] rounded-2xl overflow-hidden max-w-md mx-auto lg:max-w-none">
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-transparent z-10" />
                <Image
                  src="/images/Garrett 1.jpg"
                  alt="Garrett Griffin - Technical Investigator"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>

              {/* Floating credential card */}
              <div className="absolute -bottom-6 -right-6 md:right-6 bg-[#1A1A1A] border border-white/10 rounded-xl p-4 z-20 shadow-2xl">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-[#3461D2]/20 flex items-center justify-center">
                    <Shield className="w-6 h-6 text-[#3461D2]" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-[#F0F0F0]">Technical Investigator</p>
                    <p className="text-xs text-[#A0A0A0]">17 Years • Dual Master Certified</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="order-1 lg:order-2">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#3461D2]/10 border border-[#3461D2]/20 mb-6">
                <Shield className="w-4 h-4 text-[#3461D2]" />
                <span className="text-sm font-medium text-[#3461D2]">About</span>
              </div>

              <h1 className="font-display text-4xl md:text-5xl font-bold text-[#F0F0F0] mb-6">
                Meet Garrett Griffin
              </h1>

              <div className="space-y-4 text-[#A0A0A0] leading-relaxed">
                <p className="text-lg">
                  I&apos;m a <strong className="text-[#F0F0F0]">Technical Investigator</strong> with 17 years of hands-on experience diagnosing complex Porsche issues. My approach is simple: precise, methodical diagnosis done correctly the first time, every time.
                </p>
                <p>
                  After earning dual Master certifications from both Porsche and BMW, I&apos;ve developed a deep understanding of German automotive engineering. This expertise, combined with years of real-world troubleshooting, allows me to quickly identify issues that often stump other technicians.
                </p>
                <p>
                  I started Griffin Diagnostics because I saw too many owners and shops struggling with the same pattern: throwing parts at problems, getting conflicting advice, and wasting time and money. Remote diagnostics changes that equation—you get expert analysis without the overhead of a physical shop visit.
                </p>
              </div>

              <div className="mt-8">
                <Link
                  href="/book"
                  className="btn-primary inline-flex items-center gap-2 px-6 py-3 rounded-lg font-medium text-white group"
                >
                  Work With Me
                  <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 md:py-24 bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-[#F0F0F0] mb-4">
              My Approach
            </h2>
            <p className="text-lg text-[#A0A0A0] max-w-2xl mx-auto">
              What you can expect when working with Griffin Diagnostics.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value) => (
              <div
                key={value.title}
                className="bg-[#1A1A1A] border border-white/5 rounded-2xl p-8 hover:border-white/10 transition-colors"
              >
                <div className="w-14 h-14 rounded-xl bg-[#0F0F0F] flex items-center justify-center mb-6">
                  <value.icon className="w-7 h-7 text-[#3461D2]" />
                </div>
                <h3 className="font-display text-xl font-semibold text-[#F0F0F0] mb-3">
                  {value.title}
                </h3>
                <p className="text-[#A0A0A0] leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials Section */}
      <section className="py-16 md:py-24 bg-[#0F0F0F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-[#F0F0F0] mb-4">
              Credentials & Certifications
            </h2>
            <p className="text-lg text-[#A0A0A0] max-w-2xl mx-auto">
              Industry-leading certifications earned through years of specialized training and proven expertise.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {credentials.map((credential) => (
              <div
                key={credential.title}
                className="bg-[#1A1A1A] border border-white/5 rounded-xl p-6 hover:border-[#3461D2]/30 transition-colors group"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#0F0F0F] flex items-center justify-center flex-shrink-0 group-hover:bg-[#3461D2]/10 transition-colors">
                    <credential.icon className="w-6 h-6 text-[#3461D2]" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-[#F0F0F0] mb-1">
                      {credential.title}
                    </h3>
                    <p className="text-sm text-[#A0A0A0] leading-relaxed">
                      {credential.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote Section */}
      <section className="py-16 md:py-24 bg-[#0A0A0A]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-br from-[#3461D2]/10 to-transparent border border-[#3461D2]/20 rounded-2xl p-8 md:p-12 text-center">
            <blockquote className="font-display text-2xl md:text-3xl font-medium text-[#F0F0F0] mb-6 leading-relaxed">
              &ldquo;Straight answers for solving complex issues. No upsells, guesswork, or unnecessary repairs.&rdquo;
            </blockquote>
            <div className="flex items-center justify-center gap-3">
              <div className="w-12 h-12 rounded-full bg-[#3461D2]/20 flex items-center justify-center">
                <Shield className="w-6 h-6 text-[#3461D2]" />
              </div>
              <div className="text-left">
                <p className="font-medium text-[#F0F0F0]">Garrett Griffin</p>
                <p className="text-sm text-[#A0A0A0]">Founder, Griffin Diagnostics</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-[#0F0F0F]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-[#F0F0F0] mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-[#A0A0A0] mb-8 max-w-2xl mx-auto">
            Schedule a free intro call and let&apos;s discuss how I can help solve your Porsche diagnostic challenges.
          </p>
          <Link
            href="/book"
            className="btn-primary inline-flex items-center gap-3 px-8 py-4 rounded-lg text-lg font-medium text-white group"
          >
            Schedule Free Intro Call
            <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>
    </div>
  );
}
