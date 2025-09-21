import { PayoutDetails, PayoutStatus, Revision, SongStatus, UserRole, UserStatus, WriterRole } from "./types";

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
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
          payoutDetails: Json | null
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
          payoutDetails?: Json | null
        }
        Update: {
          updated_at?: string | null
          name?: string
          email?: string
          country?: string | null
          ipi_cae?: string | null
          pro?: string | null
          status?: UserStatus
          role?: UserRole
          payoutDetails?: Json | null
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
          revisionHistory: Json[] | null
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
          revisionHistory?: Json[] | null
          contract_text?: string | null
        }
        Update: {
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
          revisionHistory?: Json[] | null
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
            payoutDetails: Json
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
            payoutDetails: Json
            rejectionReason?: string | null
        }
        Update: {
          status?: PayoutStatus
          processedDate?: string | null
          rejectionReason?: string | null
        }
      }
      settings: {
        Row: {
          id: string
          content: string | Json
        }
        Insert: {
          id: string
          content: string | Json
        }
        Update: {
          content?: string | Json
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
