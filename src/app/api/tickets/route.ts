import { NextRequest, NextResponse } from 'next/server';
import { createServerSupabaseClient } from '@/lib/supabase';
import { stripe, getPriceIdForService, isSubscriptionService, ServiceType } from '@/lib/stripe';
import { calculateSLA } from '@/lib/sla';
import { sendTicketNotification } from '@/lib/email';

// Calendly URL for free intro calls
const CALENDLY_INTRO_URL = process.env.CALENDLY_INTRO_URL || 'https://calendly.com/griffindiagnostics/intro';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();

    // Extract form data
    const serviceType = formData.get('serviceType') as ServiceType;
    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const phone = formData.get('phone') as string;
    const year = formData.get('year') as string;
    const model = formData.get('model') as string;
    const vin = formData.get('vin') as string;
    const symptoms = formData.get('symptoms') as string;
    const errorCodes = formData.get('errorCodes') as string;

    // Validate required fields
    if (!name || !email || !phone || !year || !model || !symptoms) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Calculate SLA
    const slaResult = calculateSLA();

    // Upload files to Supabase Storage (if any)
    const mediaUrls: string[] = [];
    const files = formData.getAll('files') as File[];

    if (files.length > 0) {
      const supabase = createServerSupabaseClient();

      for (const file of files) {
        if (file.size > 0) {
          const fileExt = file.name.split('.').pop();
          const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;
          const filePath = `tickets/${fileName}`;

          const { error: uploadError } = await supabase.storage
            .from('diagnostic-media')
            .upload(filePath, file, {
              contentType: file.type,
              upsert: false,
            });

          if (uploadError) {
            console.error('File upload error:', uploadError);
            continue;
          }

          const { data: { publicUrl } } = supabase.storage
            .from('diagnostic-media')
            .getPublicUrl(filePath);

          mediaUrls.push(publicUrl);
        }
      }
    }

    // Create ticket in database
    const supabase = createServerSupabaseClient();
    const { data: ticket, error: insertError } = await supabase
      .from('tickets')
      .insert({
        contact_name: name,
        contact_email: email,
        contact_phone: phone,
        vehicle_info: {
          year: parseInt(year),
          model,
          vin: vin || undefined,
        },
        symptom_log: symptoms,
        error_codes: errorCodes || null,
        media_urls: mediaUrls,
        guaranteed_by: slaResult.guaranteedBy.toISOString(),
        status: 'pending',
      })
      .select('id')
      .single();

    if (insertError) {
      console.error('Database insert error:', insertError);
      return NextResponse.json({ error: 'Failed to create ticket' }, { status: 500 });
    }

    // For free intro calls, return Calendly URL
    if (serviceType === 'intro') {
      // Send notification to Garrett
      await sendTicketNotification({
        ticketId: ticket.id,
        name,
        email,
        phone,
        vehicle: { year: parseInt(year), model, vin: vin || undefined },
        symptoms,
        errorCodes,
        serviceType: 'Free Intro Call',
        guaranteedBy: slaResult.message,
        mediaUrls,
      });

      return NextResponse.json({
        success: true,
        ticketId: ticket.id,
        calendlyUrl: `${CALENDLY_INTRO_URL}?name=${encodeURIComponent(name)}&email=${encodeURIComponent(email)}`,
      });
    }

    // For paid services, create Stripe checkout session
    const priceId = getPriceIdForService(serviceType);
    if (!priceId) {
      return NextResponse.json({ error: 'Invalid service type' }, { status: 400 });
    }

    const isSubscription = isSubscriptionService(serviceType);

    const session = await stripe.checkout.sessions.create({
      customer_email: email,
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      mode: isSubscription ? 'subscription' : 'payment',
      success_url: `${process.env.NEXT_PUBLIC_APP_URL}/book/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/book?service=${serviceType}`,
      metadata: {
        ticketId: ticket.id,
        serviceType,
      },
    });

    // Update ticket with Stripe session ID
    await supabase
      .from('tickets')
      .update({ stripe_session_id: session.id })
      .eq('id', ticket.id);

    return NextResponse.json({
      success: true,
      ticketId: ticket.id,
      checkoutUrl: session.url,
    });
  } catch (error) {
    console.error('Ticket creation error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
