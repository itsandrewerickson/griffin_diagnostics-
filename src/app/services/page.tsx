import { Metadata } from 'next';
import Link from 'next/link';
import {
  Phone,
  Mail,
  Video,
  Crown,
  ArrowRight,
  Check,
  Clock,
  Upload,
  MessageSquare,
  Users,
  Shield,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Services | Griffin Diagnostics',
  description:
    'Expert Porsche diagnostic services: Free intro calls, email diagnostics with 3-hour SLA, live video consultations, and VIP retainer programs.',
};

const services = [
  {
    id: 'intro',
    icon: Phone,
    title: 'Free Intro Call',
    subtitle: '15-minute consultation',
    price: 'Free',
    priceNote: 'No commitment',
    description:
      'Start here. A quick call to discuss your Porsche issues, understand your needs, and determine the best path forward.',
    features: [
      { text: '15-minute video or phone call', icon: Clock },
      { text: 'Discuss symptoms and concerns', icon: MessageSquare },
      { text: 'Get expert recommendations', icon: Shield },
      { text: 'No payment required', icon: Check },
    ],
    cta: 'Schedule Free Call',
    href: '/book?service=intro',
    highlighted: false,
  },
  {
    id: 'email',
    icon: Mail,
    title: 'Email Diagnostic',
    subtitle: 'Async expert analysis',
    price: '$XXX',
    priceNote: 'per diagnostic',
    description:
      'Submit your case with supporting media and receive a comprehensive "Guided Next Steps" report within 3 hours during business hours.',
    features: [
      { text: '3-hour SLA during business hours (8AM-4PM PST)', icon: Clock },
      { text: 'Upload images, videos, and audio files (50MB)', icon: Upload },
      { text: 'Detailed written diagnostic report', icon: MessageSquare },
      { text: 'Clear, actionable next steps', icon: Check },
    ],
    cta: 'Start Diagnostic',
    href: '/book?service=email',
    highlighted: true,
  },
  {
    id: 'video',
    icon: Video,
    title: 'Live Video Consultation',
    subtitle: 'Real-time screen sharing',
    price: '$XXX',
    priceNote: 'per session',
    description:
      'Real-time troubleshooting with screen sharing. Walk through diagnostic tools together and get immediate answers.',
    features: [
      { text: '30 or 60-minute video sessions', icon: Clock },
      { text: 'Real-time screen sharing', icon: Video },
      { text: 'Live data analysis together', icon: MessageSquare },
      { text: 'Interactive troubleshooting', icon: Check },
    ],
    cta: 'Book Video Session',
    href: '/book?service=video',
    highlighted: false,
  },
  {
    id: 'retainer',
    icon: Crown,
    title: 'Retainer Program',
    subtitle: 'VIP Priority Access',
    price: '$XXX',
    priceNote: 'per month',
    description:
      'Become a priority client with direct access, faster response times, and expanded availability for ongoing diagnostic support.',
    features: [
      { text: 'Priority email alias for fastest response', icon: Mail },
      { text: 'Direct phone and text access', icon: Phone },
      { text: 'Priority Calendly with expanded hours', icon: Clock },
      { text: 'Stripe Customer Portal for billing', icon: Users },
    ],
    cta: 'Apply for Retainer',
    href: '/book?service=retainer',
    highlighted: false,
  },
];

const whoIsThisFor = [
  {
    title: 'DIY Enthusiasts',
    description:
      'When electronics get weird and forums fall short, get data-driven answers from a master tech who speaks your language.',
    image: '/images/stock DIY-er.png',
  },
  {
    title: 'Independent Shops',
    description:
      'Reduce diagnostic time and rework costs with remote expert support. Get confident answers for complex electrical faults.',
    image: '/images/stock mechanic shop.png',
  },
  {
    title: 'Porsche Owners',
    description:
      'Understand what your car needs before authorizing repairs. Get straight answers without the upsell pressure.',
    image: '/images/hero2.jpg',
  },
];

export default function ServicesPage() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-[#0F0F0F] to-[#0A0A0A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-[#F0F0F0] mb-6">
            Diagnostic Services
          </h1>
          <p className="text-lg md:text-xl text-[#A0A0A0] max-w-2xl mx-auto mb-8">
            Choose the support level that fits your needs. Every service delivers precise, no-guesswork diagnostics.
          </p>
          <div className="flex items-center justify-center gap-6 text-sm text-[#A0A0A0]">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#3461D2]" />
              <span>3-hour SLA</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-[#3461D2]" />
              <span>17 Years Experience</span>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16 md:py-24 bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service) => (
              <div
                key={service.id}
                id={service.id}
                className={`relative rounded-2xl p-8 transition-all duration-300 ${
                  service.highlighted
                    ? 'bg-gradient-to-b from-[#3461D2]/20 to-[#1A1A1A] border-2 border-[#3461D2]/50'
                    : 'bg-[#1A1A1A] border border-white/5 hover:border-white/10'
                }`}
              >
                {service.highlighted && (
                  <div className="absolute -top-3 left-6 px-3 py-1 bg-[#3461D2] rounded-full text-xs font-medium text-white">
                    Most Popular
                  </div>
                )}

                <div className="flex items-start justify-between mb-6">
                  <div>
                    <div
                      className={`w-14 h-14 rounded-xl flex items-center justify-center mb-4 ${
                        service.highlighted ? 'bg-[#3461D2]' : 'bg-[#0F0F0F]'
                      }`}
                    >
                      <service.icon
                        className={`w-7 h-7 ${service.highlighted ? 'text-white' : 'text-[#3461D2]'}`}
                      />
                    </div>
                    <h2 className="font-display text-2xl font-semibold text-[#F0F0F0]">
                      {service.title}
                    </h2>
                    <p className="text-sm text-[#A0A0A0] mt-1">{service.subtitle}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-display text-3xl font-bold text-[#F0F0F0]">{service.price}</p>
                    <p className="text-xs text-[#A0A0A0]">{service.priceNote}</p>
                  </div>
                </div>

                <p className="text-[#A0A0A0] mb-6 leading-relaxed">{service.description}</p>

                <ul className="space-y-3 mb-8">
                  {service.features.map((feature) => (
                    <li key={feature.text} className="flex items-start gap-3 text-[#A0A0A0]">
                      <feature.icon className="w-5 h-5 text-[#3461D2] mt-0.5 flex-shrink-0" />
                      <span>{feature.text}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href={service.href}
                  className={`w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-lg font-medium transition-all group ${
                    service.highlighted
                      ? 'bg-[#3461D2] hover:bg-[#4573E8] text-white'
                      : 'bg-[#0F0F0F] hover:bg-[#252525] text-[#F0F0F0] border border-white/10'
                  }`}
                >
                  {service.cta}
                  <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who Is This For */}
      <section className="py-16 md:py-24 bg-[#0F0F0F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-[#F0F0F0] mb-4">
              Who Is This For?
            </h2>
            <p className="text-lg text-[#A0A0A0] max-w-2xl mx-auto">
              Whether you turn wrenches professionally or in your home garage, get the diagnostic expertise you need.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {whoIsThisFor.map((persona) => (
              <div
                key={persona.title}
                className="bg-[#1A1A1A] border border-white/5 rounded-2xl overflow-hidden hover:border-white/10 transition-colors"
              >
                <div className="aspect-video relative bg-[#0F0F0F]">
                  <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: `url(${persona.image})` }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1A1A1A] to-transparent" />
                </div>
                <div className="p-6">
                  <h3 className="font-display text-xl font-semibold text-[#F0F0F0] mb-3">
                    {persona.title}
                  </h3>
                  <p className="text-[#A0A0A0] text-sm leading-relaxed">{persona.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SLA Information */}
      <section className="py-16 md:py-24 bg-[#0A0A0A]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#1A1A1A] border border-white/5 rounded-2xl p-8 md:p-12">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-xl bg-[#3461D2]/10 flex items-center justify-center">
                <Clock className="w-7 h-7 text-[#3461D2]" />
              </div>
              <div>
                <h2 className="font-display text-2xl font-semibold text-[#F0F0F0]">
                  3-Hour Response Guarantee
                </h2>
                <p className="text-[#A0A0A0]">During business hours (8AM - 4PM PST)</p>
              </div>
            </div>

            <div className="prose prose-invert max-w-none">
              <p className="text-[#A0A0A0] leading-relaxed mb-6">
                Submit your diagnostic request during business hours and receive your comprehensive
                report within 3 hours. For requests submitted outside business hours, expect a
                priority response by 11:00 AM the next business day.
              </p>

              <div className="grid sm:grid-cols-2 gap-6">
                <div className="bg-[#0F0F0F] rounded-xl p-5">
                  <p className="text-sm font-medium text-[#F0F0F0] mb-2">During Business Hours</p>
                  <p className="text-2xl font-display font-bold text-[#3461D2]">Report by Now + 3 Hours</p>
                </div>
                <div className="bg-[#0F0F0F] rounded-xl p-5">
                  <p className="text-sm font-medium text-[#F0F0F0] mb-2">Outside Business Hours</p>
                  <p className="text-2xl font-display font-bold text-[#3461D2]">Report by 11:00 AM Next Day</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-[#0F0F0F]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-[#F0F0F0] mb-6">
            Not Sure Where to Start?
          </h2>
          <p className="text-lg text-[#A0A0A0] mb-8 max-w-2xl mx-auto">
            Schedule a free 15-minute intro call. We&apos;ll discuss your situation and I&apos;ll recommend the
            best path forward—no pressure, no commitment.
          </p>
          <Link
            href="/book?service=intro"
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
