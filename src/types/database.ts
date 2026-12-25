export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  __InternalSupabase: {
    PostgrestVersion: '17.2';
  };
  public: {
    Tables: {
      appointments: {
        Row: {
          appointment_date: string;
          created_at: string;
          health_problem: string;
          id: string;
          language: string;
          patient_age: number;
          patient_name: string;
          patient_phone: string;
          status: string;
          time_slot: string;
        };
        Insert: {
          appointment_date: string;
          created_at?: string;
          health_problem: string;
          id?: string;
          language?: string;
          patient_age: number;
          patient_name: string;
          patient_phone: string;
          status?: string;
          time_slot: string;
        };
        Update: {
          appointment_date?: string;
          created_at?: string;
          health_problem?: string;
          id?: string;
          language?: string;
          patient_age?: number;
          patient_name?: string;
          patient_phone?: string;
          status?: string;
          time_slot?: string;
        };
        Relationships: [];
      };
      booked_slots: {
        Row: {
          appointment_date: string;
          created_at: string;
          id: string;
          status: string;
          time_slot: string;
        };
        Insert: {
          appointment_date: string;
          created_at?: string;
          id?: string;
          status?: string;
          time_slot: string;
        };
        Update: {
          appointment_date?: string;
          created_at?: string;
          id?: string;
          status?: string;
          time_slot?: string;
        };
        Relationships: [];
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
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};
