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
