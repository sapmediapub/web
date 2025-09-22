import { PayoutDetails, PayoutStatus, Revision, SongStatus, UserRole, UserStatus, WriterRole } from "./types";

// FIX: To resolve issues where Supabase client operations infer 'never' for data payloads,
// the 'Update' types for each table have been redefined as a `Partial` of their corresponding `Row` type.
// This provides a more stable and permissive type definition that prevents TypeScript from
// failing to infer the correct type for update payloads, which was causing compilation errors.
export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          updated_at: string | null
          name: string
          email: string
          country: string | null
          ipi_cae: string | null
          pro: string | null
          status: UserStatus
          role: UserRole
          payoutDetails: PayoutDetails | null
        }
        Insert: {
          id: string
          updated_at?: string | null
          name: string
          email: string
          country?: string | null
          ipi_cae?: string | null
          pro?: string | null
          status: UserStatus
          role: UserRole
          payoutDetails?: PayoutDetails | null
        }
        Update: {
          id?: string
          updated_at?: string | null
          name?: string
          email?: string
          country?: string | null
          ipi_cae?: string | null
          pro?: string | null
          status?: UserStatus
          role?: UserRole
          payoutDetails?: PayoutDetails | null
        }
      }
      songs: {
        Row: {
          id: string
          created_at: string | null
          ownerUserId: string
          title: string
          duration_ms: number
          genre: string
          isrc: string | null
          cover_art_url: string
          spotify_track_id: string | null
          album: string | null
          release_date: string | null
          status: SongStatus
          available_for_sync: boolean
          mood_tags: string[]
          tempo: number | null
          artists: string[]
          preview_url: string | null
          rejection_reason: string | null
          revisionHistory: Revision[] | null
          contract_text: string | null
        }
        Insert: {
          id?: string
          created_at?: string | null
          ownerUserId: string
          title: string
          duration_ms: number
          genre: string
          isrc: string | null
          cover_art_url: string
          spotify_track_id?: string | null
          album?: string | null
          release_date?: string | null
          status: SongStatus
          available_for_sync: boolean
          mood_tags: string[]
          tempo?: number | null
          artists: string[]
          preview_url?: string | null
          rejection_reason?: string | null
          revisionHistory?: Revision[] | null
          contract_text?: string | null
        }
        Update: {
          id?: string
          created_at?: string | null
          ownerUserId?: string
          title?: string
          duration_ms?: number
          genre?: string
          isrc?: string | null
          cover_art_url?: string
          spotify_track_id?: string | null
          album?: string | null
          release_date?: string | null
          status?: SongStatus
          available_for_sync?: boolean
          mood_tags?: string[]
          tempo?: number | null
          artists?: string[]
          preview_url?: string | null
          rejection_reason?: string | null
          revisionHistory?: Revision[] | null
          contract_text?: string | null
        }
      }
      writers: {
        Row: {
            id: string
            song_id: string
            name: string
            ipi_cae: string
            role: WriterRole
            split_percent: number
            pro: string
        }
        Insert: {
            id?: string
            song_id: string
            name: string
            ipi_cae: string
            role: WriterRole
            split_percent: number
            pro: string
        }
        Update: {
          id?: string
          song_id?: string
          name?: string
          ipi_cae?: string
          role?: WriterRole
          split_percent?: number
          pro?: string
        }
      }
      payouts: {
        Row: {
            id: string
            created_at: string | null
            userId: string
            userName: string
            amount: number
            status: PayoutStatus
            requestedDate: string
            processedDate: string | null
            payoutDetails: PayoutDetails
            rejectionReason: string | null
        }
        Insert: {
            id?: string
            created_at?: string | null
            userId: string
            userName: string
            amount: number
            status: PayoutStatus
            requestedDate: string
            processedDate?: string | null
            payoutDetails: PayoutDetails
            rejectionReason?: string | null
        }
        Update: {
          id?: string
          created_at?: string | null
          userId?: string
          userName?: string
          amount?: number
          status?: PayoutStatus
          requestedDate?: string
          processedDate?: string | null
          payoutDetails?: PayoutDetails
          rejectionReason?: string | null
        }
      }
      settings: {
        Row: {
          id: string
          // FIX: Changed 'content' from 'any' to a specific type to prevent cascading type inference failures in the Supabase client.
          content: string | null
        }
        Insert: {
          id: string
          // FIX: Changed 'content' from 'any' to a specific type.
          content: string | null
        }
        Update: {
          id?: string
          // FIX: Changed 'content' from 'any' to a specific type.
          content?: string | null
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}
