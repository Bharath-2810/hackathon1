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
      assessment_questions: {
        Row: {
          correct_option: number
          created_at: string
          domain: Database["public"]["Enums"]["domain_type"]
          id: string
          is_initial: boolean | null
          options: Json
          order_index: number
          question: string
          skill_id: string | null
        }
        Insert: {
          correct_option: number
          created_at?: string
          domain: Database["public"]["Enums"]["domain_type"]
          id?: string
          is_initial?: boolean | null
          options: Json
          order_index: number
          question: string
          skill_id?: string | null
        }
        Update: {
          correct_option?: number
          created_at?: string
          domain?: Database["public"]["Enums"]["domain_type"]
          id?: string
          is_initial?: boolean | null
          options?: Json
          order_index?: number
          question?: string
          skill_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "assessment_questions_skill_id_fkey"
            columns: ["skill_id"]
            isOneToOne: false
            referencedRelation: "skills"
            referencedColumns: ["id"]
          },
        ]
      }
      certificates: {
        Row: {
          certificate_number: string
          domain: Database["public"]["Enums"]["domain_type"]
          id: string
          issued_at: string
          user_id: string
        }
        Insert: {
          certificate_number: string
          domain: Database["public"]["Enums"]["domain_type"]
          id?: string
          issued_at?: string
          user_id: string
        }
        Update: {
          certificate_number?: string
          domain?: Database["public"]["Enums"]["domain_type"]
          id?: string
          issued_at?: string
          user_id?: string
        }
        Relationships: []
      }
      companies: {
        Row: {
          created_at: string
          description: string | null
          domain: Database["public"]["Enums"]["domain_type"]
          id: string
          logo_url: string | null
          name: string
          position: string
          registration_url: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          domain: Database["public"]["Enums"]["domain_type"]
          id?: string
          logo_url?: string | null
          name: string
          position: string
          registration_url: string
        }
        Update: {
          created_at?: string
          description?: string | null
          domain?: Database["public"]["Enums"]["domain_type"]
          id?: string
          logo_url?: string | null
          name?: string
          position?: string
          registration_url?: string
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          current_skill_index: number | null
          full_name: string
          id: string
          selected_domain: Database["public"]["Enums"]["domain_type"] | null
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          current_skill_index?: number | null
          full_name: string
          id?: string
          selected_domain?: Database["public"]["Enums"]["domain_type"] | null
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          current_skill_index?: number | null
          full_name?: string
          id?: string
          selected_domain?: Database["public"]["Enums"]["domain_type"] | null
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      skill_videos: {
        Row: {
          created_at: string
          duration_minutes: number | null
          id: string
          order_index: number
          skill_id: string
          title: string
          youtube_url: string
        }
        Insert: {
          created_at?: string
          duration_minutes?: number | null
          id?: string
          order_index: number
          skill_id: string
          title: string
          youtube_url: string
        }
        Update: {
          created_at?: string
          duration_minutes?: number | null
          id?: string
          order_index?: number
          skill_id?: string
          title?: string
          youtube_url?: string
        }
        Relationships: [
          {
            foreignKeyName: "skill_videos_skill_id_fkey"
            columns: ["skill_id"]
            isOneToOne: false
            referencedRelation: "skills"
            referencedColumns: ["id"]
          },
        ]
      }
      skills: {
        Row: {
          created_at: string
          description: string | null
          domain: Database["public"]["Enums"]["domain_type"]
          id: string
          name: string
          order_index: number
        }
        Insert: {
          created_at?: string
          description?: string | null
          domain: Database["public"]["Enums"]["domain_type"]
          id?: string
          name: string
          order_index: number
        }
        Update: {
          created_at?: string
          description?: string | null
          domain?: Database["public"]["Enums"]["domain_type"]
          id?: string
          name?: string
          order_index?: number
        }
        Relationships: []
      }
      user_assessments: {
        Row: {
          completed_at: string
          domain: Database["public"]["Enums"]["domain_type"]
          id: string
          is_initial: boolean | null
          passed: boolean | null
          score: number
          skill_id: string | null
          total_questions: number
          user_id: string
        }
        Insert: {
          completed_at?: string
          domain: Database["public"]["Enums"]["domain_type"]
          id?: string
          is_initial?: boolean | null
          passed?: boolean | null
          score: number
          skill_id?: string | null
          total_questions: number
          user_id: string
        }
        Update: {
          completed_at?: string
          domain?: Database["public"]["Enums"]["domain_type"]
          id?: string
          is_initial?: boolean | null
          passed?: boolean | null
          score?: number
          skill_id?: string | null
          total_questions?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_assessments_skill_id_fkey"
            columns: ["skill_id"]
            isOneToOne: false
            referencedRelation: "skills"
            referencedColumns: ["id"]
          },
        ]
      }
      user_skill_progress: {
        Row: {
          assessment_attempts: number | null
          completed_at: string | null
          id: string
          is_completed: boolean | null
          skill_id: string
          started_at: string
          user_id: string
        }
        Insert: {
          assessment_attempts?: number | null
          completed_at?: string | null
          id?: string
          is_completed?: boolean | null
          skill_id: string
          started_at?: string
          user_id: string
        }
        Update: {
          assessment_attempts?: number | null
          completed_at?: string | null
          id?: string
          is_completed?: boolean | null
          skill_id?: string
          started_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_skill_progress_skill_id_fkey"
            columns: ["skill_id"]
            isOneToOne: false
            referencedRelation: "skills"
            referencedColumns: ["id"]
          },
        ]
      }
      user_video_progress: {
        Row: {
          completed_at: string | null
          id: string
          is_completed: boolean | null
          started_at: string
          user_id: string
          video_id: string
          watched_minutes: number | null
        }
        Insert: {
          completed_at?: string | null
          id?: string
          is_completed?: boolean | null
          started_at?: string
          user_id: string
          video_id: string
          watched_minutes?: number | null
        }
        Update: {
          completed_at?: string | null
          id?: string
          is_completed?: boolean | null
          started_at?: string
          user_id?: string
          video_id?: string
          watched_minutes?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "user_video_progress_video_id_fkey"
            columns: ["video_id"]
            isOneToOne: false
            referencedRelation: "skill_videos"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      domain_type:
        | "web_development"
        | "data_science"
        | "ai_ml"
        | "cybersecurity"
        | "cloud_computing"
      skill_level: "beginner" | "intermediate" | "advanced"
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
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
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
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
      domain_type: [
        "web_development",
        "data_science",
        "ai_ml",
        "cybersecurity",
        "cloud_computing",
      ],
      skill_level: ["beginner", "intermediate", "advanced"],
    },
  },
} as const
