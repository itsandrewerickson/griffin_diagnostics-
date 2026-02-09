/**
 * Email notification utilities for Griffin Diagnostics
 * Supports Resend or SendGrid - configure in .env
 */

interface TicketNotification {
  ticketId: string;
  name: string;
  email: string;
  phone: string;
  vehicle: {
    year: number;
    model: string;
    vin?: string;
  };
  symptoms: string;
  errorCodes?: string;
  serviceType: string;
  guaranteedBy: string;
  mediaUrls: string[];
}

export async function sendTicketNotification(ticket: TicketNotification): Promise<void> {
  const notificationEmail = process.env.NOTIFICATION_EMAIL;

  if (!notificationEmail) {
    console.warn('NOTIFICATION_EMAIL not set, skipping notification');
    return;
  }

  const subject = `New ${ticket.serviceType} Request - ${ticket.vehicle.year} ${ticket.vehicle.model}`;

  const html = `
    <h1>New Diagnostic Request</h1>
    <p><strong>Service Type:</strong> ${ticket.serviceType}</p>
    <p><strong>Response Due:</strong> ${ticket.guaranteedBy}</p>

    <h2>Contact Information</h2>
    <ul>
      <li><strong>Name:</strong> ${ticket.name}</li>
      <li><strong>Email:</strong> ${ticket.email}</li>
      <li><strong>Phone:</strong> ${ticket.phone}</li>
    </ul>

    <h2>Vehicle</h2>
    <ul>
      <li><strong>Year:</strong> ${ticket.vehicle.year}</li>
      <li><strong>Model:</strong> ${ticket.vehicle.model}</li>
      ${ticket.vehicle.vin ? `<li><strong>VIN:</strong> ${ticket.vehicle.vin}</li>` : ''}
    </ul>

    <h2>Symptoms</h2>
    <p>${ticket.symptoms.replace(/\n/g, '<br>')}</p>

    ${ticket.errorCodes ? `<h2>Error Codes</h2><p>${ticket.errorCodes}</p>` : ''}

    ${
      ticket.mediaUrls.length > 0
        ? `
    <h2>Attached Media</h2>
    <ul>
      ${ticket.mediaUrls.map((url) => `<li><a href="${url}">${url}</a></li>`).join('')}
    </ul>
    `
        : ''
    }

    <hr>
    <p><small>Ticket ID: ${ticket.ticketId}</small></p>
  `;

  // Try Resend first
  if (process.env.RESEND_API_KEY) {
    try {
      const response = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: 'Griffin Diagnostics <notifications@griffindiagnostics.com>',
          to: notificationEmail,
          subject,
          html,
        }),
      });

      if (!response.ok) {
        const error = await response.text();
        console.error('Resend error:', error);
        throw new Error('Resend failed');
      }

      return;
    } catch (error) {
      console.error('Resend notification error:', error);
    }
  }

  // Fallback to SendGrid
  if (process.env.SENDGRID_API_KEY) {
    try {
      const response = await fetch('https://api.sendgrid.com/v3/mail/send', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.SENDGRID_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          personalizations: [{ to: [{ email: notificationEmail }] }],
          from: { email: 'notifications@griffindiagnostics.com', name: 'Griffin Diagnostics' },
          subject,
          content: [{ type: 'text/html', value: html }],
        }),
      });

      if (!response.ok) {
        const error = await response.text();
        console.error('SendGrid error:', error);
        throw new Error('SendGrid failed');
      }

      return;
    } catch (error) {
      console.error('SendGrid notification error:', error);
    }
  }

  console.warn('No email provider configured (RESEND_API_KEY or SENDGRID_API_KEY)');
}

export async function sendPaymentConfirmation(email: string, name: string): Promise<void> {
  // Similar implementation for payment confirmations
  // Would send confirmation email to the customer
}
