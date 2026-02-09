import { NextRequest, NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';
import { createServerSupabaseClient } from '@/lib/supabase';
import { cookies } from 'next/headers';
import { createClient } from '@supabase/supabase-js';

export async function GET(request: NextRequest) {
  try {
    // Get the current user session from cookies
    const cookieStore = await cookies();
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
    const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

    // Get access token from cookie
    const accessToken = cookieStore.get('sb-access-token')?.value;
    const refreshToken = cookieStore.get('sb-refresh-token')?.value;

    if (!accessToken) {
      return NextResponse.redirect(new URL('/portal', request.url));
    }

    const supabase = createClient(supabaseUrl, supabaseAnonKey);

    // Set the session manually
    const { data: { session }, error: sessionError } = await supabase.auth.setSession({
      access_token: accessToken,
      refresh_token: refreshToken || '',
    });

    if (sessionError || !session) {
      return NextResponse.redirect(new URL('/portal', request.url));
    }

    // Get the user's Stripe customer ID from their profile
    const serverSupabase = createServerSupabaseClient();
    const { data: profile } = await serverSupabase
      .from('profiles')
      .select('stripe_customer_id')
      .eq('id', session.user.id)
      .single();

    const profileData = profile as { stripe_customer_id: string | null } | null;
    const stripeCustomerId = profileData?.stripe_customer_id;
    if (!stripeCustomerId) {
      return NextResponse.redirect(new URL('/portal', request.url));
    }

    // Create Stripe Customer Portal session
    const portalSession = await stripe.billingPortal.sessions.create({
      customer: stripeCustomerId,
      return_url: `${process.env.NEXT_PUBLIC_APP_URL}/portal`,
    });

    return NextResponse.redirect(portalSession.url);
  } catch (error) {
    console.error('Portal session error:', error);
    return NextResponse.redirect(new URL('/portal', request.url));
  }
}
