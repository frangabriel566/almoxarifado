import { useQuery } from '@tanstack/react-query'
import { supabase } from '@/lib/supabase'
import type { TStockRow } from '@/types'

export function useStock(officeId: string | undefined) {
  return useQuery<TStockRow[]>({
    queryKey: ['stock', officeId],
    queryFn: async () => {
      if (!officeId) return []

      const { data, error } = await supabase
        .from('stock_summary')
        .select('*')
        .eq('office_id', officeId)
        .order('item_name')

      if (error) throw new Error(error.message)
      return data
    },
    enabled: !!officeId,
  })
}
