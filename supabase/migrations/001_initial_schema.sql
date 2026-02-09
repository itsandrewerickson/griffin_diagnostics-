-- Griffin Diagnostics Database Schema
-- Run this in your Supabase SQL editor

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create custom types
CREATE TYPE ticket_status AS ENUM ('pending', 'analyzing', 'completed');
CREATE TYPE subscription_status AS ENUM ('active', 'past_due', 'canceled');

-- Tickets table for diagnostic requests
CREATE TABLE tickets (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
    status ticket_status DEFAULT 'pending' NOT NULL,
    contact_email TEXT NOT NULL,
    contact_name TEXT NOT NULL,
    contact_phone TEXT NOT NULL,
    vehicle_info JSONB NOT NULL, -- { year: number, model: string, vin?: string }
    symptom_log TEXT NOT NULL,
    error_codes TEXT,
    media_urls TEXT[] DEFAULT '{}',
    stripe_session_id TEXT,
    guaranteed_by TIMESTAMPTZ NOT NULL
);

-- Profiles table for authenticated users (retainer clients)
CREATE TABLE profiles (
    id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
    subscription_status subscription_status DEFAULT 'canceled' NOT NULL,
    stripe_customer_id TEXT
);

-- Newsletter subscribers table
CREATE TABLE newsletter_subscribers (
    id UUID DEFAULT uuid_generate_v4() PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    subscribed_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- Indexes for better query performance
CREATE INDEX idx_tickets_status ON tickets(status);
CREATE INDEX idx_tickets_created_at ON tickets(created_at DESC);
CREATE INDEX idx_tickets_email ON tickets(contact_email);
CREATE INDEX idx_profiles_stripe_customer ON profiles(stripe_customer_id);
CREATE INDEX idx_newsletter_email ON newsletter_subscribers(email);

-- Row Level Security (RLS) policies
ALTER TABLE tickets ENABLE ROW LEVEL SECURITY;
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE newsletter_subscribers ENABLE ROW LEVEL SECURITY;

-- Tickets policies
-- Allow anyone to insert tickets (public form submission)
CREATE POLICY "Anyone can create tickets" ON tickets
    FOR INSERT WITH CHECK (true);

-- Only service role can read/update tickets (admin only)
CREATE POLICY "Service role can read all tickets" ON tickets
    FOR SELECT USING (auth.role() = 'service_role');

CREATE POLICY "Service role can update tickets" ON tickets
    FOR UPDATE USING (auth.role() = 'service_role');

-- Profiles policies
-- Users can read their own profile
CREATE POLICY "Users can read own profile" ON profiles
    FOR SELECT USING (auth.uid() = id);

-- Only service role can insert/update profiles
CREATE POLICY "Service role can manage profiles" ON profiles
    FOR ALL USING (auth.role() = 'service_role');

-- Newsletter policies
-- Anyone can subscribe
CREATE POLICY "Anyone can subscribe to newsletter" ON newsletter_subscribers
    FOR INSERT WITH CHECK (true);

-- Only service role can read/manage newsletter
CREATE POLICY "Service role can manage newsletter" ON newsletter_subscribers
    FOR SELECT USING (auth.role() = 'service_role');

-- Function to create a profile when a new user signs up
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
    INSERT INTO public.profiles (id)
    VALUES (new.id);
    RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger to create profile on signup
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- Storage bucket for media uploads
-- Note: Create this bucket in Supabase Storage dashboard
-- Bucket name: diagnostic-media
-- Public: false (authenticated uploads only via signed URLs)
