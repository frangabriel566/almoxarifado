export type TOffice = {
  id: string
  city: string
  created_at: string
}

export type TProfile = {
  id: string
  full_name: string
  office_id: string
  office: TOffice
  created_at: string
}

export type TItem = {
  id: string
  name: string
  unit: string
  active: boolean
  created_at: string
}

export type TMovement = {
  id: string
  office_id: string
  item_id: string
  type: 'entrada' | 'saida'
  quantity: number
  taken_by: string | null
  notes: string | null
  created_by: string
  created_at: string
  item?: TItem
}

export type TStockRow = {
  office_id: string
  office_city: string
  item_id: string
  item_name: string
  unit: string
  quantity: number
}

export type TMovementInsert = {
  item_id: string
  type: 'entrada' | 'saida'
  quantity: number
  taken_by?: string
  notes?: string
}
