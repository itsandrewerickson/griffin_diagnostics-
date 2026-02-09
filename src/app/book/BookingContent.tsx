'use client';

import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Phone, Mail, Video, Crown, ArrowLeft, Check } from 'lucide-react';
import Link from 'next/link';
import DiagnosticIntakeForm from '@/components/forms/DiagnosticIntakeForm';

type ServiceType = 'intro' | 'email' | 'video' | 'retainer';

const serviceInfo: Record<
  ServiceType,
  {
    icon: typeof Phone;
    title: string;
    subtitle: string;
    price: string;
    description: string;
    features: string[];
  }
> = {
  intro: {
    icon: Phone,
    title: 'Free Intro Call',
    subtitle: '15-minute consultation',
    price: 'Free',
    description: 'A quick call to discuss your Porsche issues and determine the best path forward.',
    features: ['15-minute video or phone call', 'No payment required', 'Get expert recommendations'],
  },
  email: {
    icon: Mail,
    title: 'Email Diagnostic',
    subtitle: 'Async expert analysis',
    price: '$XXX',
    description:
      'Submit your case with supporting media and receive a comprehensive diagnostic report.',
    features: [
      '3-hour response during business hours',
      'Upload images, videos, audio',
      'Detailed written report',
    ],
  },
  video: {
    icon: Video,
    title: 'Live Video Session',
    subtitle: 'Real-time consultation',
    price: '$XXX',
    description: 'Real-time troubleshooting with screen sharing and live data analysis.',
    features: ['30 or 60-minute sessions', 'Screen sharing', 'Interactive troubleshooting'],
  },
  retainer: {
    icon: Crown,
    title: 'Retainer Program',
    subtitle: 'VIP Priority Access',
    price: '$XXX/mo',
    description: 'Become a priority client with direct access and faster response times.',
    features: ['Priority email alias', 'Direct phone & text', 'Expanded availability'],
  },
};

export default function BookingContent() {
  const searchParams = useSearchParams();
  const initialService = (searchParams.get('service') as ServiceType) || null;
  const [selectedService, setSelectedService] = useState<ServiceType | null>(initialService);

  // Service selection view
  if (!selectedService) {
    return (
      <div className="pt-20 min-h-screen bg-[#0F0F0F]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-12">
            <h1 className="font-display text-4xl md:text-5xl font-bold text-[#F0F0F0] mb-4">
              Book Your Session
            </h1>
            <p className="text-lg text-[#A0A0A0]">
              Select the service that best fits your diagnostic needs.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {(Object.keys(serviceInfo) as ServiceType[]).map((serviceKey) => {
              const service = serviceInfo[serviceKey];
              const Icon = service.icon;
              return (
                <button
                  key={serviceKey}
                  onClick={() => setSelectedService(serviceKey)}
                  className="text-left bg-[#1A1A1A] border border-white/5 rounded-xl p-6 hover:border-[#3461D2]/50 transition-all group"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-[#0F0F0F] flex items-center justify-center group-hover:bg-[#3461D2]/10 transition-colors">
                      <Icon className="w-6 h-6 text-[#3461D2]" />
                    </div>
                    <span className="font-display text-lg font-bold text-[#F0F0F0]">
                      {service.price}
                    </span>
                  </div>
                  <h2 className="font-display text-xl font-semibold text-[#F0F0F0] mb-1">
                    {service.title}
                  </h2>
                  <p className="text-sm text-[#A0A0A0] mb-4">{service.subtitle}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2 text-sm text-[#A0A0A0]">
                        <Check className="w-4 h-4 text-[#3461D2]" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </button>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            <p className="text-[#A0A0A0]">
              Not sure which to choose?{' '}
              <button
                onClick={() => setSelectedService('intro')}
                className="text-[#3461D2] hover:underline"
              >
                Start with a free intro call
              </button>
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Form view
  const service = serviceInfo[selectedService];
  const Icon = service.icon;

  return (
    <div className="pt-20 min-h-screen bg-[#0F0F0F]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Back button */}
        <button
          onClick={() => setSelectedService(null)}
          className="flex items-center gap-2 text-[#A0A0A0] hover:text-[#F0F0F0] transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Choose a different service
        </button>

        {/* Service header */}
        <div className="bg-[#1A1A1A] border border-white/10 rounded-xl p-6 mb-8">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-xl bg-[#3461D2] flex items-center justify-center flex-shrink-0">
              <Icon className="w-7 h-7 text-white" />
            </div>
            <div className="flex-1">
              <div className="flex items-start justify-between">
                <div>
                  <h1 className="font-display text-2xl font-bold text-[#F0F0F0]">
                    {service.title}
                  </h1>
                  <p className="text-[#A0A0A0]">{service.subtitle}</p>
                </div>
                <span className="font-display text-2xl font-bold text-[#3461D2]">
                  {service.price}
                </span>
              </div>
              <p className="text-[#A0A0A0] mt-3">{service.description}</p>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="bg-[#1A1A1A] border border-white/10 rounded-xl p-6 md:p-8">
          <h2 className="font-display text-xl font-semibold text-[#F0F0F0] mb-6">
            Tell us about your Porsche
          </h2>
          <DiagnosticIntakeForm serviceType={selectedService} />
        </div>

        {/* Trust indicators */}
        <div className="mt-8 text-center text-sm text-[#A0A0A0]">
          <p>
            Your information is secure and will only be used for diagnostic purposes.
          </p>
          <p className="mt-2">
            Questions?{' '}
            <Link href="/services" className="text-[#3461D2] hover:underline">
              View full service details
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
