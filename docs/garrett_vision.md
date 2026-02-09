### **Document 1: The Vision Document**

*(Copy everything below this line)*

# Project Vision: The Porsche Expert Diagnostic Platform

## 1. Executive Summary

We are building the definitive digital diagnostic platform for Porsche owners. The goal is to position Garrett Griffin not just as a mechanic, but as a **Technical Investigator**—a "Level 3" Master Technician accessible to the public.

The website must feel like a **Porsche 992 GT3**:

* **Precision:** Zero fluff. Every pixel has a purpose.
* **Performance:** Lightning-fast load times.
* **Aesthetic:** Dark mode, "Shark Blue" accents, exposed carbon fiber textures, and technical typography.

## 2. The Core Value Proposition

* **Speed:** A guaranteed "Guided Next Steps" report within **3 business hours**.
* **Authority:** Backed by 17 years of experience, Double Master Certification (Porsche & BMW), and specialization in "unsolvable" noise complaints and complex electrical retrofits.
* **Accessibility:** bypassing the 3-week dealership wait time for immediate, expert answers.

## 3. User Experience (UX) Philosophy

* **"The Pit Stop" Mentality:** The user is likely stressed because their car is broken. The interface must be calm, authoritative, and frictionless.
* **Trust Signals:** Immediate visibility of credentials (ASE, Porsche Master, EV/Diesel Certified) above the fold.
* **Logic-Driven:** The site respects business hours (8 AM - 4 PM). If a user books outside these hours, the UI clearly manages expectations for the next morning.

## 4. Success Metrics

* **Conversion:** Visitor to Paid Diagnostic Session.
* **Retention:** Newsletter sign-ups ("The Over-Rev Report").
* **Efficiency:** Garrett receives a structured "Ticket" with all necessary data (VIN, Codes, Audio Files) before he even opens the email.

---

### **Document 2: Product Requirements Document (PRD)**

*(Copy everything below this line)*

# Product Requirements Document (PRD): Porsche Digital Diagnostic Service

## 1. Technical Stack

* **Frontend:** Next.js 14+ (App Router), React, Tailwind CSS.
* **Language:** TypeScript (Strict mode).
* **Database & Auth:** Supabase (PostgreSQL).
* **Storage:** Supabase Storage (for user-uploaded audio/video of noise complaints).
* **Payments:** Stripe (One-time payments & Recurring Subscriptions).
* **Booking:** Calendly API or Embed.
* **Content:** MDX (Markdown for blog posts).
* **Deployment:** Vercel.

## 2. Core Features & Scope

### A. The Booking Engine (Three Tiers)

1. **"Quick Diagnostic" (Email Report)**
* **Input Form:**
* Vehicle Details: Year, Model (Drop-down: 911, Cayman, Macan, etc.), VIN (Optional).
* Symptom Description: Text area.
* **Media Upload:** Integration with Supabase Storage for audio/video files (crucial for noise diagnosis).
* Error Codes: Text field.


* **Payment:** Stripe one-time checkout.
* **Output:** Triggers an email to Garrett + Database entry.
* **SLA Logic:**
* System checks current time against Business Hours (8 AM - 4 PM).
* If within hours: Display "Report Guaranteed by [Time + 3 Hours]."
* If outside hours: Display "Report Guaranteed by 11:00 AM Tomorrow."




2. **"Live Consultation" (Video Call)**
* **Integration:** Calendly Embed triggered *after* Stripe payment or integrated via Stripe Booking flow.
* **Logic:** Blocks off 30 or 60 minutes on Garrett’s calendar.


3. **" The Retainer" (VIP Subscription)**
* **Payment:** Stripe Monthly Subscription (Recurring).
* **Perk:** "Skip the Line" access.
* **Access:** Upon successful subscription, reveal a private "Priority Contact" method (e.g., exclusive email alias or WhatsApp link).



### B. The "Expert" Bio Section

* **Design:** High-impact "About" card.
* **Content:**
* 17 Years Automotive Experience.
* **Badges:** Porsche Master Gold, BMW Master, ASE Certified, EV & Diesel Certified.
* **Specialties:** Retrofits (CarPlay/OEM+), Noise & Vibration (NVH), "No Fault Found" resolution.



### C. Content & SEO (The Blog)

* **Structure:** `/blog` route using MDX.
* **Workflow:** Garrett/Admin commits `.md` files to a `content` folder. Build pipeline renders them as static pages.
* **Categories:** "Retrofit Guides," "Common Faults," "Tech Deep Dives."

### D. Newsletter Capture

* **Placement:** Footer and "Exit Intent" modal.
* **Hook:** "Join for bi-weekly deep dives into Porsche engineering."
* **Storage:** Supabase table `subscribers` (or integration with external provider later).

## 3. Data Schema (Supabase)

**Table: `tickets**`

* `id`: uuid
* `user_email`: text
* `vehicle_model`: text
* `symptom_description`: text
* `media_urls`: array (links to Supabase Storage)
* `status`: enum ('pending', 'analyzing', 'completed')
* `created_at`: timestamp
* `guaranteed_by`: timestamp (calculated based on business hours logic)

**Table: `subscriptions**`

* `user_id`: uuid
* `stripe_customer_id`: text
* `status`: enum ('active', 'past_due', 'canceled')

## 4. UI/Design Requirements ("GT3 Spec")

* **Color Palette:**
* Background: `#0F1115` (Matte Carbon)
* Primary Accent: `#3461D2` (Shark Blue inspired)
* Text: `#EAEAEA` (High legibility)
* Alerts: `#D23434` (Guards Red - use sparingly for errors)


* **Typography:** Technical, mono-spaced headers (e.g., *JetBrains Mono* or *Space Mono*) paired with clean sans-serif body (*Inter*).

---

### **CTO's Recommended Next Step:**

Open Claude Code and paste the following prompt to initialize the repository:

> "I have a Vision Document and a PRD for a new project. I want to initialize a Next.js project using Tailwind CSS and Supabase. Please read these documents and set up the folder structure, install the necessary dependencies (stripe, @supabase/supabase-js, framer-motion), and create the initial landing page component that matches the 'GT3' aesthetic described."

*(Then paste the two documents above).*
