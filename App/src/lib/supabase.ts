import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('Supabase environment variables not found. Using demo mode.');
}

export const supabase = supabaseUrl && supabaseAnonKey 
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

// Database types
export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          email: string;
          full_name: string | null;
          bio: string | null;
          year_level: string | null;
          major: string | null;
          created_at: string;
          updated_at: string;
        };
      };
      courses: {
        Row: {
          id: string;
          code: string;
          name: string;
          faculty: string;
          semester: string | null;
          credits: number;
          lecturer: string | null;
          description: string | null;
          prerequisites: string[] | null;
          created_at: string;
        };
      };
      notes: {
        Row: {
          id: string;
          title: string;
          description: string | null;
          course_code: string;
          note_type: string;
          file_path: string | null;
          file_type: string | null;
          uploader_id: string | null;
          downloads: number;
          created_at: string;
        };
      };
      reviews: {
        Row: {
          id: string;
          reviewer_id: string | null;
          review_type: string;
          target_name: string;
          course_code: string;
          rating: number;
          review_text: string;
          tags: string[] | null;
          anonymous: boolean;
          helpful_count: number;
          created_at: string;
        };
      };
    };
  };
}