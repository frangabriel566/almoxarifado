import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { supabase } from '@/lib/supabase'
import type { TMovement, TMovementInsert } from '@/types'

type TFilters = {
  officeId: string | undefined
  type?: 'entrada' | 'saida' | 'todos'
  itemId?: string
}

export function useMovements({ officeId, type, itemId }: TFilters) {
  return useQuery<TMovement[]>({
    queryKey: ['movements', officeId, type, itemId],
    queryFn: async () => {
      if (!officeId) return []

      let query = supabase
        .from('movements')
        .select('*, item:items(id, name, unit)')
        .eq('office_id', officeId)
        .order('created_at', { ascending: false })
        .limit(200)

      if (type && type !== 'todos') {
        query = query.eq('type', type)
      }
      if (itemId) {
        query = query.eq('item_id', itemId)
      }

      const { data, error } = await query
      if (error) throw new Error(error.message)
      return data as TMovement[]
    },
    enabled: !!officeId,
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
        .insert({
          ...movement,
          office_id: officeId,
          created_by: userId,
        })
        .select()
        .single()

      if (error) throw new Error(error.message)
      return data
    },
    onSuccess: (_data, variables) => {
      void queryClient.invalidateQueries({ queryKey: ['movements', variables.officeId] })
      void queryClient.invalidateQueries({ queryKey: ['stock', variables.officeId] })
    },
  })
}
