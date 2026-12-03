export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      blog_comments: {
        Row: {
          article_id: number
          created_at: string
          id: string
          name: string
          text: string
        }
        ComputedFields: never
        Insert: {
          article_id: number
          created_at?: string
          id?: string
          name: string
          text: string
        }
        Update: {
          article_id?: number
          created_at?: string
          id?: string
          name?: string
          text?: string
        }
        Relationships: []
      }
      booking_dates: {
        Row: {
          created_at: string
          date: string
          id: string
          is_busy: boolean
          note: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          date: string
          id?: string
          is_busy?: boolean
          note?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          date?: string
          id?: string
          is_busy?: boolean
          note?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      item_clicks: {
        Row: {
          action: string
          created_at: string
          id: string
          item_category: string | null
          item_id: string
          item_name: string
          language: string | null
          location: string | null
          page_path: string | null
          price: number | null
        }
        ComputedFields: never
        Insert: {
          action?: string
          created_at?: string
          id?: string
          item_category?: string | null
          item_id: string
          item_name: string
          language?: string | null
          location?: string | null
          page_path?: string | null
          price?: number | null
        }
        Update: {
          action?: string
          created_at?: string
          id?: string
          item_category?: string | null
          item_id?: string
          item_name?: string
          language?: string | null
          location?: string | null
          page_path?: string | null
          price?: number | null
        }
        Relationships: []
      }
      leads: {
        Row: {
          address: string | null
          became_client: boolean
          city: string | null
          created_at: string
          email: string | null
          id: string
          is_processed: boolean
          message: string | null
          name: string
          page_path: string | null
          payment_type: string | null
          phone: string
          preferred_date: string | null
          preferred_time: string | null
          processed_at: string | null
          service: string | null
          source: string
          traffic_source: string | null
          updated_at: string
          utm_campaign: string | null
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          became_client?: boolean
          city?: string | null
          created_at?: string
          email?: string | null
          id?: string
          is_processed?: boolean
          message?: string | null
          name: string
          page_path?: string | null
          payment_type?: string | null
          phone: string
          preferred_date?: string | null
          preferred_time?: string | null
          processed_at?: string | null
          service?: string | null
          source?: string
          traffic_source?: string | null
          updated_at?: string
          utm_campaign?: string | null
        }
        Update: {
          address?: string | null
          became_client?: boolean
          city?: string | null
          created_at?: string
          email?: string | null
          id?: string
          is_processed?: boolean
          message?: string | null
          name?: string
          page_path?: string | null
          payment_type?: string | null
          phone?: string
          preferred_date?: string | null
          preferred_time?: string | null
          processed_at?: string | null
          service?: string | null
          source?: string
          traffic_source?: string | null
          updated_at?: string
          utm_campaign?: string | null
        }
        Relationships: []
      }
      page_visits: {
        Row: {
          created_at: string
          device: string | null
          id: string
          is_landing: boolean
          language: string | null
          page_path: string
          referrer_host: string | null
          session_id: string
          source: string
          utm_campaign: string | null
          utm_medium: string | null
          utm_source: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          device?: string | null
          id?: string
          is_landing?: boolean
          language?: string | null
          page_path: string
          referrer_host?: string | null
          session_id: string
          source?: string
          utm_campaign?: string | null
          utm_medium?: string | null
          utm_source?: string | null
        }
        Update: {
          created_at?: string
          device?: string | null
          id?: string
          is_landing?: boolean
          language?: string | null
          page_path?: string
          referrer_host?: string | null
          session_id?: string
          source?: string
          utm_campaign?: string | null
          utm_medium?: string | null
          utm_source?: string | null
        }
        Relationships: []
      }
      prices: {
        Row: {
          created_at: string
          id: string
          price_value: number
          service_key: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          price_value: number
          service_key: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          id?: string
          price_value?: number
          service_key?: string
          updated_at?: string
        }
        Relationships: []
      }
      rate_limits: {
        Row: {
          client_ip: string
          function_name: string
          id: string
          request_count: number
          window_end: string
          window_start: string
        }
        ComputedFields: never
        Insert: {
          client_ip: string
          function_name: string
          id?: string
          request_count?: number
          window_end: string
          window_start?: string
        }
        Update: {
          client_ip?: string
          function_name?: string
          id?: string
          request_count?: number
          window_end?: string
          window_start?: string
        }
        Relationships: []
      }
      reviews: {
        Row: {
          created_at: string
          id: string
          name: string
          rating: number
          text: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          name: string
          rating: number
          text: string
        }
        Update: {
          created_at?: string
          id?: string
          name?: string
          rating?: number
          text?: string
        }
        Relationships: []
      }
      site_content: {
        Row: {
          content_key: string
          content_value: string
          created_at: string
          id: string
          language: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          content_key: string
          content_value: string
          created_at?: string
          id?: string
          language?: string
          updated_at?: string
        }
        Update: {
          content_key?: string
          content_value?: string
          created_at?: string
          id?: string
          language?: string
          updated_at?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          created_at?: string
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      booking_dates_public: {
        Row: {
          created_at: string | null
          date: string | null
          id: string | null
          is_busy: boolean | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          date?: string | null
          id?: string | null
          is_busy?: boolean | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          date?: string | null
          id?: string | null
          is_busy?: boolean | null
          updated_at?: string | null
        }
        Relationships: []
      }
    }
    Functions: {
      check_rate_limit: {
        Args: {
          p_client_ip: string
          p_function_name: string
          p_max_requests: number
          p_window_minutes: number
        }
        Returns: boolean
      }
      cleanup_expired_rate_limits: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      get_blog_comments: {
        Args: { p_article_id: number }
        Returns: {
          created_at: string
          id: string
          name: string
          text: string
        }[]
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      hash_ip: { Args: { ip: string }; Returns: string }
    }
    Enums: {
      app_role: "admin" | "user"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "user"],
    },
  },
} as const
