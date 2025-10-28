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
      users: {
        Row: {
          id: string;
          email: string;
          name: string | null;
          created_at: string;
          subscription_tier: string;
          voice_preference: string | null;
          onboarding_completed: boolean;
        };
        Insert: {
          id?: string;
          email: string;
          name?: string | null;
          created_at?: string;
          subscription_tier?: string;
          voice_preference?: string | null;
          onboarding_completed?: boolean;
        };
        Update: {
          id?: string;
          email?: string;
          name?: string | null;
          created_at?: string;
          subscription_tier?: string;
          voice_preference?: string | null;
          onboarding_completed?: boolean;
        };
      };
      user_profile: {
        Row: {
          id: string;
          user_id: string;
          background: string | null;
          goals: string[] | null;
          challenges: string[] | null;
          life_areas: string[] | null;
          tone_preference: string | null;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          background?: string | null;
          goals?: string[] | null;
          challenges?: string[] | null;
          life_areas?: string[] | null;
          tone_preference?: string | null;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          background?: string | null;
          goals?: string[] | null;
          challenges?: string[] | null;
          life_areas?: string[] | null;
          tone_preference?: string | null;
          updated_at?: string;
        };
      };
      affirmations: {
        Row: {
          id: string;
          user_id: string;
          text: string;
          generated_by: string;
          voice_url: string | null;
          category: string | null;
          favorited: boolean;
          plays_count: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          text: string;
          generated_by?: string;
          voice_url?: string | null;
          category?: string | null;
          favorited?: boolean;
          plays_count?: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          text?: string;
          generated_by?: string;
          voice_url?: string | null;
          category?: string | null;
          favorited?: boolean;
          plays_count?: number;
          created_at?: string;
        };
      };
      daily_sessions: {
        Row: {
          id: string;
          user_id: string;
          affirmations_played: string[] | null;
          duration_seconds: number | null;
          mood_before: string | null;
          mood_after: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          affirmations_played?: string[] | null;
          duration_seconds?: number | null;
          mood_before?: string | null;
          mood_after?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          affirmations_played?: string[] | null;
          duration_seconds?: number | null;
          mood_before?: string | null;
          mood_after?: string | null;
          created_at?: string;
        };
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      [_ in never]: never;
    };
  };
}
