'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Crown,
  Mail,
  Phone,
  Calendar,
  CreditCard,
  Shield,
  Lock,
  Loader2,
  AlertCircle,
  CheckCircle,
  ArrowRight,
} from 'lucide-react';
import { supabase } from '@/lib/supabase';

type AuthState = 'loading' | 'unauthenticated' | 'checking' | 'active' | 'inactive';

export default function PortalContent() {
  const [authState, setAuthState] = useState<AuthState>('loading');
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [user, setUser] = useState<{ email: string } | null>(null);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession();

      if (!session) {
        setAuthState('unauthenticated');
        return;
      }

      setUser({ email: session.user.email || '' });
      setAuthState('checking');

      // Check subscription status
      const { data: profile } = await supabase
        .from('profiles')
        .select('subscription_status')
        .eq('id', session.user.id)
        .single();

      if (profile?.subscription_status === 'active') {
        setAuthState('active');
      } else {
        setAuthState('inactive');
      }
    } catch (error) {
      console.error('Auth check error:', error);
      setAuthState('unauthenticated');
    }
  };

  const handleMagicLink = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage(null);

    try {
      const { error } = await supabase.auth.signInWithOtp({
        email,
        options: {
          emailRedirectTo: `${window.location.origin}/portal`,
        },
      });

      if (error) {
        setMessage({ type: 'error', text: error.message });
      } else {
        setMessage({
          type: 'success',
          text: 'Check your email for a magic link to sign in.',
        });
      }
    } catch {
      setMessage({ type: 'error', text: 'Failed to send magic link. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    setAuthState('unauthenticated');
    setUser(null);
  };

  // Loading state
  if (authState === 'loading' || authState === 'checking') {
    return (
      <div className="min-h-screen pt-20 bg-[#0F0F0F] flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-8 h-8 text-[#3461D2] animate-spin mx-auto mb-4" />
          <p className="text-[#A0A0A0]">Loading your portal...</p>
        </div>
      </div>
    );
  }

  // Unauthenticated - show login form
  if (authState === 'unauthenticated') {
    return (
      <div className="min-h-screen pt-20 bg-[#0F0F0F]">
        <div className="max-w-md mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-2xl bg-[#3461D2]/10 flex items-center justify-center mx-auto mb-4">
              <Crown className="w-8 h-8 text-[#3461D2]" />
            </div>
            <h1 className="font-display text-3xl font-bold text-[#F0F0F0] mb-2">
              Retainer Portal
            </h1>
            <p className="text-[#A0A0A0]">
              Sign in with your email to access VIP content and priority contact methods.
            </p>
          </div>

          <div className="bg-[#1A1A1A] border border-white/10 rounded-xl p-6">
            <form onSubmit={handleMagicLink} className="space-y-4">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-[#A0A0A0] mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 bg-[#0F0F0F] border border-white/10 rounded-lg text-[#F0F0F0] placeholder-[#606060] focus:outline-none focus:border-[#3461D2] transition-colors"
                  placeholder="you@example.com"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full btn-primary py-3 rounded-lg font-medium text-white flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Mail className="w-5 h-5" />
                    Send Magic Link
                  </>
                )}
              </button>
            </form>

            {message && (
              <div
                className={`mt-4 flex items-center gap-2 text-sm ${
                  message.type === 'success' ? 'text-green-400' : 'text-[#D23434]'
                }`}
              >
                {message.type === 'success' ? (
                  <CheckCircle className="w-4 h-4" />
                ) : (
                  <AlertCircle className="w-4 h-4" />
                )}
                {message.text}
              </div>
            )}
          </div>

          <p className="mt-6 text-center text-sm text-[#A0A0A0]">
            Not a retainer client yet?{' '}
            <Link href="/services#retainer" className="text-[#3461D2] hover:underline">
              Learn about the retainer program
            </Link>
          </p>
        </div>
      </div>
    );
  }

  // Inactive subscription - show upgrade prompt
  if (authState === 'inactive') {
    return (
      <div className="min-h-screen pt-20 bg-[#0F0F0F]">
        <div className="max-w-md mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-2xl bg-[#A0A0A0]/10 flex items-center justify-center mx-auto mb-4">
              <Lock className="w-8 h-8 text-[#A0A0A0]" />
            </div>
            <h1 className="font-display text-3xl font-bold text-[#F0F0F0] mb-2">
              Subscription Required
            </h1>
            <p className="text-[#A0A0A0]">
              Your account doesn&apos;t have an active retainer subscription.
            </p>
          </div>

          <div className="bg-[#1A1A1A] border border-white/10 rounded-xl p-6 space-y-4">
            <p className="text-[#A0A0A0] text-sm">
              The retainer portal provides priority access to:
            </p>
            <ul className="space-y-2">
              <li className="flex items-center gap-2 text-[#A0A0A0] text-sm">
                <Mail className="w-4 h-4 text-[#3461D2]" />
                Priority email alias
              </li>
              <li className="flex items-center gap-2 text-[#A0A0A0] text-sm">
                <Phone className="w-4 h-4 text-[#3461D2]" />
                Direct phone & text access
              </li>
              <li className="flex items-center gap-2 text-[#A0A0A0] text-sm">
                <Calendar className="w-4 h-4 text-[#3461D2]" />
                Priority scheduling availability
              </li>
            </ul>

            <Link
              href="/book?service=retainer"
              className="w-full btn-primary py-3 rounded-lg font-medium text-white flex items-center justify-center gap-2"
            >
              Subscribe to Retainer
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>

          <div className="mt-6 text-center">
            <button
              onClick={handleSignOut}
              className="text-sm text-[#A0A0A0] hover:text-[#F0F0F0] transition-colors"
            >
              Sign out
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Active subscription - show VIP content
  return (
    <div className="min-h-screen pt-20 bg-[#0F0F0F]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="flex items-start justify-between mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-[#3461D2] flex items-center justify-center">
                <Crown className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="font-display text-2xl font-bold text-[#F0F0F0]">VIP Retainer Portal</h1>
                <p className="text-sm text-[#A0A0A0]">Welcome back, {user?.email}</p>
              </div>
            </div>
          </div>
          <button
            onClick={handleSignOut}
            className="text-sm text-[#A0A0A0] hover:text-[#F0F0F0] transition-colors"
          >
            Sign out
          </button>
        </div>

        {/* Priority Contact Methods */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <div className="bg-[#1A1A1A] border border-[#3461D2]/30 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-[#3461D2]/10 flex items-center justify-center">
                <Mail className="w-5 h-5 text-[#3461D2]" />
              </div>
              <h2 className="font-display text-lg font-semibold text-[#F0F0F0]">Priority Email</h2>
            </div>
            <a
              href="mailto:vip@griffindiagnostics.com"
              className="text-[#3461D2] hover:underline text-lg font-medium"
            >
              vip@griffindiagnostics.com
            </a>
            <p className="text-sm text-[#A0A0A0] mt-2">
              Guaranteed 2-hour response during business hours
            </p>
          </div>

          <div className="bg-[#1A1A1A] border border-[#3461D2]/30 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-[#3461D2]/10 flex items-center justify-center">
                <Phone className="w-5 h-5 text-[#3461D2]" />
              </div>
              <h2 className="font-display text-lg font-semibold text-[#F0F0F0]">Direct Line</h2>
            </div>
            <a
              href="tel:+1XXXXXXXXXX"
              className="text-[#3461D2] hover:underline text-lg font-medium"
            >
              (XXX) XXX-XXXX
            </a>
            <p className="text-sm text-[#A0A0A0] mt-2">
              Available during extended hours for retainer clients
            </p>
          </div>
        </div>

        {/* Priority Booking */}
        <div className="bg-[#1A1A1A] border border-white/10 rounded-xl p-6 mb-12">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-[#3461D2]/10 flex items-center justify-center">
              <Calendar className="w-5 h-5 text-[#3461D2]" />
            </div>
            <h2 className="font-display text-lg font-semibold text-[#F0F0F0]">Priority Scheduling</h2>
          </div>
          <p className="text-[#A0A0A0] mb-4">
            As a retainer client, you have access to extended scheduling availability including early
            morning and evening slots.
          </p>
          <a
            href="https://calendly.com/griffindiagnostics/vip"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-flex items-center gap-2 px-6 py-3 rounded-lg font-medium text-white"
          >
            <Calendar className="w-5 h-5" />
            Book Priority Session
          </a>
        </div>

        {/* Subscription Management */}
        <div className="bg-[#1A1A1A] border border-white/10 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-[#3461D2]/10 flex items-center justify-center">
              <CreditCard className="w-5 h-5 text-[#3461D2]" />
            </div>
            <h2 className="font-display text-lg font-semibold text-[#F0F0F0]">
              Subscription Management
            </h2>
          </div>
          <p className="text-[#A0A0A0] mb-4">
            Manage your subscription, update payment methods, or view billing history.
          </p>
          <a
            href="/api/create-portal-session"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg font-medium text-[#F0F0F0] bg-[#0F0F0F] border border-white/10 hover:border-white/20 transition-colors"
          >
            <CreditCard className="w-5 h-5" />
            Manage Billing
          </a>
        </div>

        {/* Trust badge */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-2 text-sm text-[#A0A0A0]">
            <Shield className="w-4 h-4 text-[#3461D2]" />
            Your priority access is active
          </div>
        </div>
      </div>
    </div>
  );
}
