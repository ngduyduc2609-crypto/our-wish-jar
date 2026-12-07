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
    PostgrestVersion: "14.17"
  }
  public: {
    Tables: {
      activities: {
        Row: {
          added_by: string | null
          category: string
          created_at: string
          done: boolean
          done_at: string | null
          id: string
          image_pos: string
          image_url: string | null
          images: NonNullable<Json>
          name: string
          note: string | null
          place: string | null
          tags: string[]
        }
        ComputedFields: never
        Insert: {
          added_by?: string | null
          category?: string
          created_at?: string
          done?: boolean
          done_at?: string | null
          id?: string
          image_pos?: string
          image_url?: string | null
          images?: NonNullable<Json>
          name: string
          note?: string | null
          place?: string | null
          tags?: string[]
        }
        Update: {
          added_by?: string | null
          category?: string
          created_at?: string
          done?: boolean
          done_at?: string | null
          id?: string
          image_pos?: string
          image_url?: string | null
          images?: NonNullable<Json>
          name?: string
          note?: string | null
          place?: string | null
          tags?: string[]
        }
        Relationships: [
          {
            foreignKeyName: "activities_added_by_fkey"
            columns: ["added_by"]
            isOneToOne: false
            referencedRelation: "members"
            referencedColumns: ["id"]
          },
        ]
      }
      activity_comments: {
        Row: {
          activity_id: string
          content: string
          created_at: string
          id: string
          member_id: string
          parent_id: string | null
        }
        ComputedFields: never
        Insert: {
          activity_id: string
          content: string
          created_at?: string
          id?: string
          member_id: string
          parent_id?: string | null
        }
        Update: {
          activity_id?: string
          content?: string
          created_at?: string
          id?: string
          member_id?: string
          parent_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "activity_comments_activity_id_fkey"
            columns: ["activity_id"]
            isOneToOne: false
            referencedRelation: "activities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "activity_comments_member_id_fkey"
            columns: ["member_id"]
            isOneToOne: false
            referencedRelation: "members"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "activity_comments_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "activity_comments"
            referencedColumns: ["id"]
          },
        ]
      }
      activity_log: {
        Row: {
          action: string
          created_at: string
          id: string
          member_id: string | null
          subject: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          created_at?: string
          id?: string
          member_id?: string | null
          subject?: string | null
        }
        Update: {
          action?: string
          created_at?: string
          id?: string
          member_id?: string | null
          subject?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "activity_log_member_id_fkey"
            columns: ["member_id"]
            isOneToOne: false
            referencedRelation: "members"
            referencedColumns: ["id"]
          },
        ]
      }
      activity_reactions: {
        Row: {
          activity_id: string
          created_at: string
          emoji: string
          id: string
          member_id: string | null
        }
        ComputedFields: never
        Insert: {
          activity_id: string
          created_at?: string
          emoji: string
          id?: string
          member_id?: string | null
        }
        Update: {
          activity_id?: string
          created_at?: string
          emoji?: string
          id?: string
          member_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "activity_reactions_activity_id_fkey"
            columns: ["activity_id"]
            isOneToOne: false
            referencedRelation: "activities"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "activity_reactions_member_id_fkey"
            columns: ["member_id"]
            isOneToOne: false
            referencedRelation: "members"
            referencedColumns: ["id"]
          },
        ]
      }
      daily_presence: {
        Row: {
          created_at: string
          day: string
          member_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          day?: string
          member_id: string
        }
        Update: {
          created_at?: string
          day?: string
          member_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "daily_presence_member_id_fkey"
            columns: ["member_id"]
            isOneToOne: false
            referencedRelation: "members"
            referencedColumns: ["id"]
          },
        ]
      }
      food_comments: {
        Row: {
          content: string
          created_at: string
          food_id: string
          id: string
          member_id: string
          parent_id: string | null
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          food_id: string
          id?: string
          member_id: string
          parent_id?: string | null
        }
        Update: {
          content?: string
          created_at?: string
          food_id?: string
          id?: string
          member_id?: string
          parent_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "food_comments_food_id_fkey"
            columns: ["food_id"]
            isOneToOne: false
            referencedRelation: "foods"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "food_comments_member_id_fkey"
            columns: ["member_id"]
            isOneToOne: false
            referencedRelation: "members"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "food_comments_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "food_comments"
            referencedColumns: ["id"]
          },
        ]
      }
      food_reactions: {
        Row: {
          created_at: string
          emoji: string
          food_id: string
          id: string
          member_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          emoji: string
          food_id: string
          id?: string
          member_id?: string | null
        }
        Update: {
          created_at?: string
          emoji?: string
          food_id?: string
          id?: string
          member_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "food_reactions_food_id_fkey"
            columns: ["food_id"]
            isOneToOne: false
            referencedRelation: "foods"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "food_reactions_member_id_fkey"
            columns: ["member_id"]
            isOneToOne: false
            referencedRelation: "members"
            referencedColumns: ["id"]
          },
        ]
      }
      foods: {
        Row: {
          added_by: string | null
          address: string | null
          created_at: string
          id: string
          image_pos: string
          image_url: string | null
          images: NonNullable<Json>
          name: string
          note: string | null
          place: string | null
          price_level: number
          rating: number | null
          tried: boolean
          tried_at: string | null
        }
        ComputedFields: never
        Insert: {
          added_by?: string | null
          address?: string | null
          created_at?: string
          id?: string
          image_pos?: string
          image_url?: string | null
          images?: NonNullable<Json>
          name: string
          note?: string | null
          place?: string | null
          price_level?: number
          rating?: number | null
          tried?: boolean
          tried_at?: string | null
        }
        Update: {
          added_by?: string | null
          address?: string | null
          created_at?: string
          id?: string
          image_pos?: string
          image_url?: string | null
          images?: NonNullable<Json>
          name?: string
          note?: string | null
          place?: string | null
          price_level?: number
          rating?: number | null
          tried?: boolean
          tried_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "foods_added_by_fkey"
            columns: ["added_by"]
            isOneToOne: false
            referencedRelation: "members"
            referencedColumns: ["id"]
          },
        ]
      }
      journal_entries: {
        Row: {
          content: string
          created_at: string
          created_by: string
          id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          created_by: string
          id?: string
          updated_at?: string
        }
        Update: {
          content?: string
          created_at?: string
          created_by?: string
          id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "journal_entries_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "members"
            referencedColumns: ["id"]
          },
        ]
      }
      members: {
        Row: {
          color: string
          created_at: string
          emoji: string
          id: string
          name: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          color?: string
          created_at?: string
          emoji?: string
          id?: string
          name: string
          user_id?: string | null
        }
        Update: {
          color?: string
          created_at?: string
          emoji?: string
          id?: string
          name?: string
          user_id?: string | null
        }
        Relationships: []
      }
      memories: {
        Row: {
          created_at: string
          created_by: string | null
          happened_on: string
          id: string
          image_pos: string
          image_url: string | null
          images: NonNullable<Json>
          note: string | null
          rating: number | null
          source_id: string | null
          source_type: string
          title: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          happened_on?: string
          id?: string
          image_pos?: string
          image_url?: string | null
          images?: NonNullable<Json>
          note?: string | null
          rating?: number | null
          source_id?: string | null
          source_type?: string
          title: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          happened_on?: string
          id?: string
          image_pos?: string
          image_url?: string | null
          images?: NonNullable<Json>
          note?: string | null
          rating?: number | null
          source_id?: string | null
          source_type?: string
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "memories_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "members"
            referencedColumns: ["id"]
          },
        ]
      }
      memory_comments: {
        Row: {
          content: string
          created_at: string
          id: string
          member_id: string
          memory_id: string
          parent_id: string | null
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          id?: string
          member_id: string
          memory_id: string
          parent_id?: string | null
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          member_id?: string
          memory_id?: string
          parent_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "memory_comments_member_id_fkey"
            columns: ["member_id"]
            isOneToOne: false
            referencedRelation: "members"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "memory_comments_memory_id_fkey"
            columns: ["memory_id"]
            isOneToOne: false
            referencedRelation: "memories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "memory_comments_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "memory_comments"
            referencedColumns: ["id"]
          },
        ]
      }
      memory_reactions: {
        Row: {
          created_at: string
          emoji: string
          id: string
          member_id: string | null
          memory_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          emoji: string
          id?: string
          member_id?: string | null
          memory_id: string
        }
        Update: {
          created_at?: string
          emoji?: string
          id?: string
          member_id?: string | null
          memory_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "memory_reactions_member_id_fkey"
            columns: ["member_id"]
            isOneToOne: false
            referencedRelation: "members"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "memory_reactions_memory_id_fkey"
            columns: ["memory_id"]
            isOneToOne: false
            referencedRelation: "memories"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          actor_member_id: string | null
          created_at: string
          id: string
          kind: string
          read_at: string | null
          recipient_member_id: string
          subject: string | null
        }
        ComputedFields: never
        Insert: {
          actor_member_id?: string | null
          created_at?: string
          id?: string
          kind: string
          read_at?: string | null
          recipient_member_id: string
          subject?: string | null
        }
        Update: {
          actor_member_id?: string | null
          created_at?: string
          id?: string
          kind?: string
          read_at?: string | null
          recipient_member_id?: string
          subject?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "notifications_actor_member_id_fkey"
            columns: ["actor_member_id"]
            isOneToOne: false
            referencedRelation: "members"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "notifications_recipient_member_id_fkey"
            columns: ["recipient_member_id"]
            isOneToOne: false
            referencedRelation: "members"
            referencedColumns: ["id"]
          },
        ]
      }
      wish_comments: {
        Row: {
          content: string
          created_at: string
          id: string
          member_id: string
          parent_id: string | null
          wish_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string
          id?: string
          member_id: string
          parent_id?: string | null
          wish_id: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: string
          member_id?: string
          parent_id?: string | null
          wish_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "wish_comments_member_id_fkey"
            columns: ["member_id"]
            isOneToOne: false
            referencedRelation: "members"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "wish_comments_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "wish_comments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "wish_comments_wish_id_fkey"
            columns: ["wish_id"]
            isOneToOne: false
            referencedRelation: "wishes"
            referencedColumns: ["id"]
          },
        ]
      }
      wish_reactions: {
        Row: {
          created_at: string
          emoji: string
          id: string
          member_id: string
          wish_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          emoji: string
          id?: string
          member_id: string
          wish_id: string
        }
        Update: {
          created_at?: string
          emoji?: string
          id?: string
          member_id?: string
          wish_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "wish_reactions_member_id_fkey"
            columns: ["member_id"]
            isOneToOne: false
            referencedRelation: "members"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "wish_reactions_wish_id_fkey"
            columns: ["wish_id"]
            isOneToOne: false
            referencedRelation: "wishes"
            referencedColumns: ["id"]
          },
        ]
      }
      wishes: {
        Row: {
          category: string
          completed: boolean
          completed_at: string | null
          created_at: string
          deadline: string | null
          difficulty: string
          id: string
          images: NonNullable<Json>
          note: string | null
          proposed_by: string | null
          title: string
        }
        ComputedFields: never
        Insert: {
          category?: string
          completed?: boolean
          completed_at?: string | null
          created_at?: string
          deadline?: string | null
          difficulty?: string
          id?: string
          images?: NonNullable<Json>
          note?: string | null
          proposed_by?: string | null
          title: string
        }
        Update: {
          category?: string
          completed?: boolean
          completed_at?: string | null
          created_at?: string
          deadline?: string | null
          difficulty?: string
          id?: string
          images?: NonNullable<Json>
          note?: string | null
          proposed_by?: string | null
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "wishes_proposed_by_fkey"
            columns: ["proposed_by"]
            isOneToOne: false
            referencedRelation: "members"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      notify_members: {
        Args: { _actor: string; _kind: string; _subject: string }
        Returns: undefined
      }
    }
    Enums: {
      [_ in never]: never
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
    Enums: {},
  },
} as const
