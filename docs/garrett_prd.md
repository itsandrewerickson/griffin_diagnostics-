# Product Requirements Document (PRD)

**Project:** Porsche Digital Diagnostic & Consulting Platform
**Version:** 1.0

---

## 1. Executive Summary

We are building a high-performance, expert-led diagnostic platform for Porsche owners. The core value proposition is **speed and authority**: distinct from a forum (too slow/unreliable) or a dealership (too long of a wait).

The platform leverages Garrett’s 17 years of experience (Porsche/BMW Master, EV/Diesel, Retrofit Specialist) to provide a guaranteed "Guided Next Steps" report within **3 business hours**.

## 2. User Personas

1. **The DIY Enthusiast:** Has a Durametric or PIWIS tool but doesn't know how to interpret the data. Needs a "second opinion" before throwing parts at the car.
2. **The Frustrated Owner:** Has a noise/vibration issue that the dealership marked as "Could Not Duplicate" or "Normal Operation." Needs a root-cause investigator.
3. **The Independent Shop (Retainer Client):** A generalist shop working on a Porsche that needs a Master Tech’s guidance on a complex retrofit or coding issue.

## 3. Functional Requirements

### 3.1. The Diagnostic Booking Engine (Core Feature)

* **Intake Form:**
* **User Details:** Name, Email, Phone.
* **Vehicle Data:** Year, Model (Dropdown: 911, Cayman, Boxster, Macan, Cayenne, Panamera), VIN (Optional but recommended).
* **The Issue:**
* "What are the symptoms?" (Text Area).
* "Error Codes" (Text Input).
* **Media Upload (Critical):** Integration with **Supabase Storage**. Users must be able to upload audio (for noise complaints) or video/images of the dash. Limit file size to 50MB.




* **Service Selection:**
1. **Email Diagnostic ($X):** Async review.
2. **Live Video Call ($Y):** Sync review (via Calendly).
3. **Retainer Subscription ($Z/mo):** Recurring billing.


* **SLA Calculation (The "3-Hour Promise"):**
* Logic must check the server time against Business Hours (**8:00 AM – 4:00 PM PST**).
* **If Inside Hours:** Display "Estimated Report Delivery: Today by [Current Time + 3 Hours]."
* **If Outside Hours:** Display "Shop Closed. Priority Report Guaranteed by 11:00 AM Tomorrow."



### 3.2. Payments & Subscription (Stripe)

* **One-Time Payments:**
* Use Stripe Checkout for "Email Diagnostic" and "Live Call."
* **Webhooks:** On `checkout.session.completed`, trigger the database entry and notification email to Garrett.


* **Retainer Subscription (Monthly):**
* Use Stripe Subscription mode.
* **Gatekeeping:** Active subscribers gain access to a "Priority Dashboard" or a hidden contact method (e.g., a priority email alias or distinct Calendly link).
* **Customer Portal:** Allow users to cancel/upgrade via Stripe Customer Portal.



### 3.3. Content & Authority

* **The Expert Bio:**
* Must prominently display certifications: **Porsche Master, BMW Master, ASE, EV, Diesel.**
* Highlight specializations: Retrofits (CarPlay, OEM+), NVH (Noise, Vibration, Harshness).


* **Blog (MDX):**
* A statically generated blog (`/blog`) powered by Markdown files.
* Optimized for SEO (Schema.org markup for "AutomotiveRepair").
* Categories: *Case Studies, Retrofit Guides, Technical Deep Dives.*


* **Newsletter Capture:**
* "Bi-weekly Porsche Technical Deep Dives."
* Store emails in Supabase `newsletter_subscribers` table for now.



---

## 4. Technical Architecture

### 4.1. Stack

* **Frontend:** Next.js 14+ (App Router).
* **Webhosting:** Vercel.
* **Styling:** Tailwind CSS (Dark Mode default).
* **Database:** Supabase (PostgreSQL).
* **File Storage:** Supabase Storage (Bucket: `diagnostic-media`).
* **Auth:** Supabase Auth (Magic Link or Email/Pass) — *Primarily for Retainer clients to manage subs.*
* **Payment:** Stripe.
* **Scheduling:** Calendly API (or Embed).


### 4.2. Database Schema (Draft)

**Table: `tickets**`
| Column | Type | Notes |
| :--- | :--- | :--- |
| `id` | `uuid` | Primary Key |
| `created_at` | `timestamptz` | |
| `status` | `enum` | `pending`, `analyzing`, `completed` |
| `contact_email` | `text` | |
| `vehicle_info` | `jsonb` | `{ year, model, vin }` |
| `symptom_log` | `text` | |
| `media_urls` | `text[]` | Array of Supabase Storage URLs |
| `stripe_session_id` | `text` | For reconciliation |
| `guaranteed_by` | `timestamptz` | Calculated SLA deadline |

**Table: `profiles` (For Retainer Clients)**
| Column | Type | Notes |
| :--- | :--- | :--- |
| `id` | `uuid` | References `auth.users` |
| `subscription_status` | `enum` | `active`, `past_due`, `canceled` |
| `stripe_customer_id` | `text` | |

### 4.3. Design System ("GT3 Spec")

* **Visual Language:** Technical, Dark, Precision.
* **Colors:**
* Background: `#0F0F0F` (Matte Black) to `#1A1A1A` (Dark Grey).
* Primary Action: `#3461D2` (Shark Blue).
* Secondary/Data: `#C0C0C0` (Silver/Aluminum).
* Text: `#F0F0F0` (High Contrast White).


* **Typography:**
* Headers: *Chakra Petch* or *JetBrains Mono* (Technical feel).
* Body: *Inter* or *Roboto* (Readability).


---

## 5. Success Metrics

* **SLA Adherence:** % of reports delivered within the 3-hour window.
* **Conversion Rate:** Visitor -> Paid Ticket.
* **Retainer Churn:** % of subscribers cancelling per month.

---

## 6. Context

* **Previous Website** https://griffin-diagnostics-e00e82.webflow.io/. Use this for testimonials and more context. 
