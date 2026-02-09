'use client';

import { useState, useEffect } from 'react';
import { Clock, CheckCircle } from 'lucide-react';
import { calculateSLA, getCurrentSLAStatus } from '@/lib/sla';

export default function SLADisplay() {
  const [slaInfo, setSlaInfo] = useState<ReturnType<typeof calculateSLA> | null>(null);
  const [status, setStatus] = useState<ReturnType<typeof getCurrentSLAStatus> | null>(null);

  useEffect(() => {
    // Calculate initial SLA
    setSlaInfo(calculateSLA());
    setStatus(getCurrentSLAStatus());

    // Update every minute
    const interval = setInterval(() => {
      setSlaInfo(calculateSLA());
      setStatus(getCurrentSLAStatus());
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  if (!slaInfo || !status) {
    return null;
  }

  return (
    <div className="bg-[#1A1A1A] border border-white/10 rounded-xl p-5">
      <div className="flex items-start gap-4">
        <div
          className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
            status.isOpen ? 'bg-green-500/10' : 'bg-[#3461D2]/10'
          }`}
        >
          {status.isOpen ? (
            <CheckCircle className="w-6 h-6 text-green-500" />
          ) : (
            <Clock className="w-6 h-6 text-[#3461D2]" />
          )}
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span
              className={`inline-block w-2 h-2 rounded-full ${
                status.isOpen ? 'bg-green-500' : 'bg-[#A0A0A0]'
              }`}
            />
            <span className="text-sm font-medium text-[#F0F0F0]">{status.statusMessage}</span>
          </div>
          <p className="text-[#3461D2] font-display font-semibold">{slaInfo.message}</p>
          <p className="text-xs text-[#A0A0A0] mt-1">
            Business hours: Mon-Fri, 8AM - 4PM PST
          </p>
        </div>
      </div>
    </div>
  );
}
