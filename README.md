# Griffin Diagnostics

Premium remote diagnostic platform for Porsche vehicles. Built with Next.js 14, Tailwind CSS, Supabase, and Stripe.

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Styling**: Tailwind CSS with GT3 Spec design system
- **Database/Auth/Storage**: Supabase
- **Payments**: Stripe (one-time + subscriptions)
- **Scheduling**: Calendly integration
- **Hosting**: Vercel
- **Language**: TypeScript (strict mode)

## Getting Started

### Prerequisites

- Node.js 18+
- npm
- Supabase account
- Stripe account
- Calendly account

### Environment Setup

1. Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```

2. Fill in your credentials in `.env.local`

### Supabase Setup

1. Create a new Supabase project
2. Run the migration in `supabase/migrations/001_initial_schema.sql`
3. Create a storage bucket named `diagnostic-media` (private)
4. Enable Email Auth in Authentication settings

### Stripe Setup

1. Create products and prices for:
   - Email Diagnostic (one-time)
   - Video 30-minute (one-time)
   - Video 60-minute (one-time)
   - Retainer subscription (recurring monthly)
2. Add price IDs to `.env.local`
3. Set up webhook endpoint: `/api/webhooks/stripe`
   - Events: `checkout.session.completed`, `customer.subscription.*`, `invoice.payment_failed`

### Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### Build

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── api/               # API routes
│   │   ├── newsletter/    # Newsletter signup
│   │   ├── tickets/       # Diagnostic ticket creation
│   │   └── webhooks/      # Stripe webhooks
│   ├── about/             # About page
│   ├── book/              # Booking page + success
│   ├── portal/            # Retainer client portal
│   └── services/          # Services page
├── components/
│   ├── forms/             # Form components
│   ├── layout/            # Navigation, Footer
│   ├── sections/          # Page sections
│   └── ui/                # Reusable UI components
├── lib/                   # Utility functions
│   ├── email.ts          # Email notifications
│   ├── porsche-models.ts # Vehicle data
│   ├── sla.ts            # SLA calculator
│   ├── stripe.ts         # Stripe client
│   └── supabase.ts       # Supabase client
└── types/                 # TypeScript types
```

## Features

- **Home Page**: Hero, services overview, testimonials, credentials
- **Services Page**: Detailed tier cards with pricing
- **About Page**: Bio, credentials, values
- **Booking Flow**: Intake form with SLA calculator, file upload, Stripe checkout
- **Retainer Portal**: Gated VIP access with magic link auth
- **Newsletter**: "The Over-Rev Report" signup
- **SLA Calculator**: 3-hour response during 8AM-4PM PST business hours

## Design System (GT3 Spec)

### Colors
- Background: `#0F0F0F` (Matte Black)
- Primary: `#3461D2` (Shark Blue)
- Secondary: `#C0C0C0` (Silver)
- Text: `#F0F0F0` (High Contrast)
- Error: `#D23434` (Guards Red)

### Typography
- Headers: Chakra Petch / JetBrains Mono
- Body: Inter

## Deployment

Deploy to Vercel:

1. Connect your GitHub repository
2. Add environment variables
3. Deploy

Remember to:
- Configure Stripe webhook with production URL
- Update `NEXT_PUBLIC_APP_URL` for production

## License

Private - All rights reserved
