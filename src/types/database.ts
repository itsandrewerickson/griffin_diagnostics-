export type TicketStatus = 'pending' | 'analyzing' | 'completed';
export type SubscriptionStatus = 'active' | 'past_due' | 'canceled';

export interface VehicleInfo {
  year: number;
  model: string;
  vin?: string;
}

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export interface Database {
  public: {
    Tables: {
      tickets: {
        Row: {
          id: string;
          created_at: string;
          status: TicketStatus;
          contact_email: string;
          contact_name: string;
          contact_phone: string;
          vehicle_info: Json;
          symptom_log: string;
          error_codes: string | null;
          media_urls: string[];
          stripe_session_id: string | null;
          guaranteed_by: string;
        };
        Insert: {
          id?: string;
          created_at?: string;
          status?: TicketStatus;
          contact_email: string;
          contact_name: string;
          contact_phone: string;
          vehicle_info: Json;
          symptom_log: string;
          error_codes?: string | null;
          media_urls?: string[];
          stripe_session_id?: string | null;
          guaranteed_by: string;
        };
        Update: {
          id?: string;
          created_at?: string;
          status?: TicketStatus;
          contact_email?: string;
          contact_name?: string;
          contact_phone?: string;
          vehicle_info?: Json;
          symptom_log?: string;
          error_codes?: string | null;
          media_urls?: string[];
          stripe_session_id?: string | null;
          guaranteed_by?: string;
        };
        Relationships: [];
      };
      profiles: {
        Row: {
          id: string;
          subscription_status: SubscriptionStatus;
          stripe_customer_id: string | null;
        };
        Insert: {
          id: string;
          subscription_status?: SubscriptionStatus;
          stripe_customer_id?: string | null;
        };
        Update: {
          id?: string;
          subscription_status?: SubscriptionStatus;
          stripe_customer_id?: string | null;
        };
        Relationships: [];
      };
      newsletter_subscribers: {
        Row: {
          id: string;
          email: string;
          subscribed_at: string;
        };
        Insert: {
          id?: string;
          email: string;
          subscribed_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          subscribed_at?: string;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: {
      ticket_status: TicketStatus;
      subscription_status: SubscriptionStatus;
    };
    CompositeTypes: Record<string, never>;
  };
}
