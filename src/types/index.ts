export type TRole = 'user' | 'admin'

export type TOffice = {
  id: string
  city: string
  created_at: string
}

export type TProfile = {
  id: string
  full_name: string
  office_id: string | null
  role: TRole
  office: TOffice | null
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
  registered_by?: string
  office_city?: string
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

export type TUserRecord = {
  id: string
  full_name: string
  role: TRole
  office_id: string | null
  office: TOffice | null
  email?: string
  created_at: string
}
