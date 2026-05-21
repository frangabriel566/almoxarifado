export type Database = {
  public: {
    Tables: {
      offices: {
        Row: { id: string; city: string; created_at: string }
        Insert: { id?: string; city: string; created_at?: string }
        Update: { id?: string; city?: string; created_at?: string }
      }
      profiles: {
        Row: { id: string; full_name: string; office_id: string; created_at: string }
        Insert: { id: string; full_name: string; office_id: string; created_at?: string }
        Update: { id?: string; full_name?: string; office_id?: string; created_at?: string }
      }
      items: {
        Row: { id: string; name: string; unit: string; active: boolean; created_at: string }
        Insert: { id?: string; name: string; unit?: string; active?: boolean; created_at?: string }
        Update: { id?: string; name?: string; unit?: string; active?: boolean; created_at?: string }
      }
      movements: {
        Row: {
          id: string
          office_id: string
          item_id: string
          type: 'entrada' | 'saida'
          quantity: number
          taken_by: string | null
          notes: string | null
          created_by: string
          created_at: string
        }
        Insert: {
          id?: string
          office_id: string
          item_id: string
          type: 'entrada' | 'saida'
          quantity: number
          taken_by?: string | null
          notes?: string | null
          created_by: string
          created_at?: string
        }
        Update: Partial<{
          id: string
          office_id: string
          item_id: string
          type: 'entrada' | 'saida'
          quantity: number
          taken_by: string | null
          notes: string | null
          created_by: string
          created_at: string
        }>
      }
    }
    Views: {
      stock_summary: {
        Row: {
          office_id: string
          office_city: string
          item_id: string
          item_name: string
          unit: string
          quantity: number
        }
      }
    }
  }
}
