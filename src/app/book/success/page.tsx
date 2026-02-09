import { Metadata } from 'next';
import Link from 'next/link';
import { CheckCircle, Mail, Clock, ArrowRight, Calendar } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Booking Confirmed | Griffin Diagnostics',
  description: 'Your diagnostic session has been booked successfully.',
};

export default function SuccessPage() {
  return (
    <div className="min-h-screen pt-20 bg-[#0F0F0F]">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        {/* Success Icon */}
        <div className="w-20 h-20 rounded-full bg-green-500/10 flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-10 h-10 text-green-500" />
        </div>

        {/* Heading */}
        <h1 className="font-display text-3xl md:text-4xl font-bold text-[#F0F0F0] mb-4">
          Payment Successful!
        </h1>
        <p className="text-lg text-[#A0A0A0] mb-8">
          Your diagnostic request has been submitted and payment received.
        </p>

        {/* Next Steps Card */}
        <div className="bg-[#1A1A1A] border border-white/10 rounded-xl p-6 md:p-8 text-left mb-8">
          <h2 className="font-display text-xl font-semibold text-[#F0F0F0] mb-6">
            What Happens Next
          </h2>

          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-lg bg-[#3461D2]/10 flex items-center justify-center flex-shrink-0">
                <Mail className="w-5 h-5 text-[#3461D2]" />
              </div>
              <div>
                <h3 className="font-medium text-[#F0F0F0] mb-1">Check Your Email</h3>
                <p className="text-sm text-[#A0A0A0]">
                  You&apos;ll receive a confirmation email with your ticket details and receipt.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-lg bg-[#3461D2]/10 flex items-center justify-center flex-shrink-0">
                <Clock className="w-5 h-5 text-[#3461D2]" />
              </div>
              <div>
                <h3 className="font-medium text-[#F0F0F0] mb-1">3-Hour Response Guarantee</h3>
                <p className="text-sm text-[#A0A0A0]">
                  During business hours (8AM-4PM PST), you&apos;ll receive your diagnostic report within 3
                  hours. Outside hours, expect it by 11AM the next business day.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-10 h-10 rounded-lg bg-[#3461D2]/10 flex items-center justify-center flex-shrink-0">
                <Calendar className="w-5 h-5 text-[#3461D2]" />
              </div>
              <div>
                <h3 className="font-medium text-[#F0F0F0] mb-1">Video Sessions</h3>
                <p className="text-sm text-[#A0A0A0]">
                  If you booked a video consultation, you&apos;ll receive a separate email to schedule
                  your session.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Info */}
        <div className="bg-[#1A1A1A] border border-white/10 rounded-xl p-6 mb-8">
          <p className="text-[#A0A0A0] text-sm">
            Have questions? Email{' '}
            <a
              href="mailto:garrett@griffindiagnostics.com"
              className="text-[#3461D2] hover:underline"
            >
              garrett@griffindiagnostics.com
            </a>
          </p>
        </div>

        {/* Return Home */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-[#3461D2] hover:text-[#4573E8] font-medium transition-colors"
        >
          Return to Home
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
