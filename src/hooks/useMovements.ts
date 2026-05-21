import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { supabase } from '@/lib/supabase'
import type { TMovement, TMovementInsert } from '@/types'

type TFilters = {
  officeId?: string
  type?: 'entrada' | 'saida' | 'todos'
  itemId?: string
  allOffices?: boolean
}

export function useMovements({ officeId, type, itemId, allOffices }: TFilters) {
  return useQuery<TMovement[]>({
    queryKey: ['movements', officeId, type, itemId, allOffices],
    queryFn: async () => {
      let query = supabase
        .from('movements')
        .select(`
          *,
          item:items(id, name, unit),
          office:offices(city),
          registrant:profiles!movements_created_by_fkey(full_name)
        `)
        .order('created_at', { ascending: false })
        .limit(300)

      if (!allOffices && officeId) {
        query = query.eq('office_id', officeId)
      }
      if (type && type !== 'todos') query = query.eq('type', type)
      if (itemId) query = query.eq('item_id', itemId)

      const { data, error } = await query
      if (error) throw new Error(error.message)

      return (data ?? []).map((row) => ({
        ...row,
        registered_by: (row.registrant as { full_name: string } | null)?.full_name ?? '—',
        office_city:   (row.office as { city: string } | null)?.city ?? '—',
      })) as TMovement[]
    },
    enabled: allOffices || !!officeId,
  })
}

export function useCreateMovement() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async ({
      movement,
      officeId,
      userId,
    }: {
      movement: TMovementInsert
      officeId: string
      userId: string
    }) => {
      const { data, error } = await supabase
        .from('movements')
        .insert({ ...movement, office_id: officeId, created_by: userId })
        .select()
        .single()
      if (error) throw new Error(error.message)
      return data
    },
    onSuccess: (_data, variables) => {
      void queryClient.invalidateQueries({ queryKey: ['movements'] })
      void queryClient.invalidateQueries({ queryKey: ['stock', variables.officeId] })
    },
  })
}
