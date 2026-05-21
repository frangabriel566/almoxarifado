import { useQuery } from '@tanstack/react-query'
import { supabase } from '@/lib/supabase'
import type { TItem } from '@/types'

export function useItems() {
  return useQuery<TItem[]>({
    queryKey: ['items'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('items')
        .select('*')
        .eq('active', true)
        .order('name')
      if (error) throw new Error(error.message)
      return data
    },
  })
}

export async function findOrCreateItem(name: string): Promise<string> {
  const trimmed = name.trim()

  const { data: existing } = await supabase
    .from('items')
    .select('id')
    .ilike('name', trimmed)
    .single()

  if (existing) return existing.id

  const { data: created, error } = await supabase
    .from('items')
    .insert({ name: trimmed })
    .select('id')
    .single()

  if (error) throw new Error(error.message)
  return created.id
}
