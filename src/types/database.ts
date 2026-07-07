export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          nickname: string;
          avatar_url: string | null;
          role: "user" | "admin";
          created_at: string;
        };
        Insert: {
          id: string;
          nickname: string;
          avatar_url?: string | null;
          role?: "user" | "admin";
          created_at?: string;
        };
        Update: {
          nickname?: string;
          avatar_url?: string | null;
          role?: "user" | "admin";
        };
      };
      venues: {
        Row: {
          id: number;
          name: string;
          type: string;
          region: string;
          city: string;
          address: string;
          latitude: number | null;
          longitude: number | null;
          min_guest: number;
          max_guest: number;
          meal_price: number;
          rental_fee: number;
          min_guarantee: number;
          parking: string;
          meal_type: string;
          description: string;
          mood_tags: string[];
          image_urls: string[];
          is_published: boolean;
          created_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["venues"]["Row"], "id" | "created_at"> & {
          id?: number;
          created_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["venues"]["Insert"]>;
      };
      venue_likes: {
        Row: {
          id: number;
          venue_id: number;
          user_id: string;
          created_at: string;
        };
        Insert: {
          id?: number;
          venue_id: number;
          user_id: string;
          created_at?: string;
        };
        Update: never;
      };
      community_posts: {
        Row: {
          id: number;
          user_id: string;
          category: string;
          title: string;
          content: string;
          view_count: number;
          like_count: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: number;
          user_id: string;
          category: string;
          title: string;
          content: string;
          view_count?: number;
          like_count?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: Partial<Database["public"]["Tables"]["community_posts"]["Insert"]>;
      };
      post_comments: {
        Row: {
          id: number;
          post_id: number;
          user_id: string;
          content: string;
          created_at: string;
        };
        Insert: {
          id?: number;
          post_id: number;
          user_id: string;
          content: string;
          created_at?: string;
        };
        Update: {
          content?: string;
        };
      };
      post_likes: {
        Row: {
          id: number;
          post_id: number;
          user_id: string;
          created_at: string;
        };
        Insert: {
          id?: number;
          post_id: number;
          user_id: string;
          created_at?: string;
        };
        Update: never;
      };
      reports: {
        Row: {
          id: number;
          target_type: string;
          target_id: number;
          user_id: string;
          reason: string;
          status: "pending" | "reviewed" | "dismissed";
          created_at: string;
        };
        Insert: {
          id?: number;
          target_type: string;
          target_id: number;
          user_id: string;
          reason: string;
          status?: "pending" | "reviewed" | "dismissed";
          created_at?: string;
        };
        Update: {
          reason?: string;
          status?: "pending" | "reviewed" | "dismissed";
        };
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
