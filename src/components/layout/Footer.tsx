'use client';

import Link from 'next/link';
import { Shield, Mail, Phone, MapPin } from 'lucide-react';
import NewsletterSignup from '@/components/ui/NewsletterSignup';

const footerLinks = {
  services: [
    { href: '/services#intro', label: 'Free Intro Call' },
    { href: '/services#email', label: 'Email Diagnostic' },
    { href: '/services#video', label: 'Video Consultation' },
    { href: '/services#retainer', label: 'Retainer Program' },
  ],
  company: [
    { href: '/about', label: 'About Garrett' },
    { href: '/book', label: 'Book Now' },
    { href: '/portal', label: 'Client Portal' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-[#0A0A0A] border-t border-white/5">
      {/* Newsletter Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16 border-b border-white/5">
        <div className="max-w-2xl mx-auto text-center">
          <h3 className="font-display text-2xl md:text-3xl font-semibold text-[#F0F0F0] mb-3">
            The Over-Rev Report
          </h3>
          <p className="text-[#A0A0A0] mb-6">
            Bi-weekly Porsche technical deep dives. Diagnostic insights, common fault patterns, and maintenance wisdom delivered to your inbox.
          </p>
          <NewsletterSignup />
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Shield className="w-6 h-6 text-[#3461D2]" />
              <span className="font-display text-xl font-semibold">
                <span className="text-[#F0F0F0]">Griffin</span>
                <span className="text-[#C0C0C0]">Diagnostics</span>
              </span>
            </Link>
            <p className="text-[#A0A0A0] text-sm leading-relaxed mb-6">
              Premium remote diagnostic services for Porsche vehicles. 17 years of experience, dual Master certifications.
            </p>
            <div className="flex flex-col gap-2 text-sm text-[#A0A0A0]">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#3461D2]" />
                <span>garrett@griffindiagnostics.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#3461D2]" />
                <span>Available to retainer clients</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#3461D2]" />
                <span>Pacific Time Zone</span>
              </div>
            </div>
          </div>

          {/* Services Links */}
          <div>
            <h4 className="font-display text-sm font-semibold text-[#F0F0F0] uppercase tracking-wider mb-4">
              Services
            </h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#A0A0A0] hover:text-[#F0F0F0] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-display text-sm font-semibold text-[#F0F0F0] uppercase tracking-wider mb-4">
              Company
            </h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#A0A0A0] hover:text-[#F0F0F0] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Business Hours */}
          <div>
            <h4 className="font-display text-sm font-semibold text-[#F0F0F0] uppercase tracking-wider mb-4">
              Business Hours
            </h4>
            <div className="space-y-2 text-sm text-[#A0A0A0]">
              <p>Monday - Friday</p>
              <p className="text-[#F0F0F0] font-medium">8:00 AM - 4:00 PM PST</p>
              <p className="mt-4 text-xs">
                3-hour response guarantee during business hours
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-[#A0A0A0]">
              &copy; {new Date().getFullYear()} Griffin Diagnostics. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-xs text-[#A0A0A0]">
              <Link href="/privacy" className="hover:text-[#F0F0F0] transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-[#F0F0F0] transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
