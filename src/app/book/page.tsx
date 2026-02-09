import { Metadata } from 'next';
import { Suspense } from 'react';
import BookingContent from './BookingContent';

export const metadata: Metadata = {
  title: 'Book a Diagnostic Session | Griffin Diagnostics',
  description:
    'Schedule your Porsche diagnostic session. Free intro calls, email diagnostics with 3-hour SLA, and live video consultations available.',
};

export default function BookPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen pt-20 bg-[#0F0F0F] flex items-center justify-center">
          <div className="animate-pulse text-[#A0A0A0]">Loading...</div>
        </div>
      }
    >
      <BookingContent />
    </Suspense>
  );
}
