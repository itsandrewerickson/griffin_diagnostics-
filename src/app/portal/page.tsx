import { Metadata } from 'next';
import { Suspense } from 'react';
import PortalContent from './PortalContent';

export const metadata: Metadata = {
  title: 'Retainer Portal | Griffin Diagnostics',
  description: 'VIP access portal for Griffin Diagnostics retainer clients.',
};

export default function PortalPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen pt-20 bg-[#0F0F0F] flex items-center justify-center">
          <div className="animate-pulse text-[#A0A0A0]">Loading...</div>
        </div>
      }
    >
      <PortalContent />
    </Suspense>
  );
}
