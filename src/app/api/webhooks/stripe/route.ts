import { NextRequest, NextResponse } from 'next/server';
import { headers } from 'next/headers';
import Stripe from 'stripe';
import { stripe } from '@/lib/stripe';
import { createServerSupabaseClient } from '@/lib/supabase';
import { sendTicketNotification } from '@/lib/email';
import type { Database } from '@/types/database';

type Ticket = Database['public']['Tables']['tickets']['Row'];

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!;

export async function POST(request: NextRequest) {
  const body = await request.text();
  const headersList = await headers();
  const signature = headersList.get('stripe-signature');

  if (!signature) {
    return NextResponse.json({ error: 'No signature' }, { status: 400 });
  }

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
  } catch (err) {
    console.error('Webhook signature verification failed:', err);
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });
  }

  const supabase = createServerSupabaseClient();

  try {
    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object as Stripe.Checkout.Session;
        const { ticketId, serviceType } = session.metadata || {};

        if (ticketId) {
          // Update ticket status
          const { data } = await supabase
            .from('tickets')
            .update({ status: 'pending' as const })
            .eq('id', ticketId)
            .select('*')
            .single();

          const ticket = data as Ticket | null;

          if (ticket) {
            // Send notification to Garrett
            await sendTicketNotification({
              ticketId: ticket.id,
              name: ticket.contact_name,
              email: ticket.contact_email,
              phone: ticket.contact_phone,
              vehicle: ticket.vehicle_info as { year: number; model: string; vin?: string },
              symptoms: ticket.symptom_log,
              errorCodes: ticket.error_codes || undefined,
              serviceType: serviceType || 'Paid Service',
              guaranteedBy: new Date(ticket.guaranteed_by).toLocaleString('en-US', {
                timeZone: 'America/Los_Angeles',
                dateStyle: 'medium',
                timeStyle: 'short',
              }),
              mediaUrls: ticket.media_urls || [],
            });
          }
        }

        // If this is a subscription, update the user's profile
        if (session.mode === 'subscription' && session.customer) {
          const customerId =
            typeof session.customer === 'string' ? session.customer : session.customer.id;

          // Check if user exists in profiles by email
          const customerEmail = session.customer_email;
          if (customerEmail) {
            // For now, just log - in production, you'd look up or create the user
            console.log(`Subscription created for ${customerEmail}, customer: ${customerId}`);
          }
        }
        break;
      }

      case 'customer.subscription.updated':
      case 'customer.subscription.deleted': {
        const subscription = event.data.object as Stripe.Subscription;
        const customerId =
          typeof subscription.customer === 'string'
            ? subscription.customer
            : subscription.customer.id;

        // Map Stripe status to our status
        const statusMap: Record<string, 'active' | 'past_due' | 'canceled'> = {
          active: 'active',
          past_due: 'past_due',
          canceled: 'canceled',
          unpaid: 'past_due',
          incomplete: 'past_due',
          incomplete_expired: 'canceled',
          trialing: 'active',
        };

        const newStatus = statusMap[subscription.status] || 'canceled';

        // Update profile by stripe_customer_id
        await supabase
          .from('profiles')
          .update({ subscription_status: newStatus })
          .eq('stripe_customer_id', customerId);

        break;
      }

      case 'invoice.payment_failed': {
        const invoice = event.data.object as Stripe.Invoice;
        const customerId =
          typeof invoice.customer === 'string' ? invoice.customer : invoice.customer?.id;

        if (customerId) {
          await supabase
            .from('profiles')
            .update({ subscription_status: 'past_due' as const })
            .eq('stripe_customer_id', customerId);
        }
        break;
      }

      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error('Webhook processing error:', error);
    return NextResponse.json({ error: 'Webhook processing failed' }, { status: 500 });
  }
}
