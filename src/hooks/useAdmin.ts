import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { supabase } from '@/lib/supabase'
import { supabaseAdmin } from '@/lib/supabase-admin'
import type { TUserRecord } from '@/types'

export function useAllUsers() {
  return useQuery<TUserRecord[]>({
    queryKey: ['admin', 'users'],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('profiles')
        .select('*, office:offices(*)')
        .order('full_name')
      if (error) throw new Error(error.message)
      return data as TUserRecord[]
    },
  })
}

export function useAllOffices() {
  return useQuery({
    queryKey: ['offices'],
    queryFn: async () => {
      const { data, error } = await supabase.from('offices').select('*').order('city')
      if (error) throw new Error(error.message)
      return data
    },
  })
}

export function useCreateUser() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async ({
      email,
      password,
      fullName,
      officeId,
    }: {
      email: string
      password: string
      fullName: string
      officeId: string
    }) => {
      if (!supabaseAdmin) throw new Error('Chave de serviço não configurada.')

      const { data: authData, error: authError } = await supabaseAdmin.auth.admin.createUser({
        email,
        password,
        email_confirm: true,
      })
      if (authError) throw new Error(authError.message)

      const { error: profileError } = await supabase.from('profiles').insert({
        id: authData.user.id,
        full_name: fullName,
        office_id: officeId,
        role: 'user',
      })
      if (profileError) throw new Error(profileError.message)

      return authData.user
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['admin', 'users'] })
    },
  })
}

export function useUpdateUser() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async ({
      id,
      fullName,
      officeId,
    }: {
      id: string
      fullName: string
      officeId: string | null
    }) => {
      const { error } = await supabase
        .from('profiles')
        .update({ full_name: fullName, office_id: officeId })
        .eq('id', id)
      if (error) throw new Error(error.message)
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['admin', 'users'] })
    },
  })
}

export function useResetPassword() {
  return useMutation({
    mutationFn: async ({ id, password }: { id: string; password: string }) => {
      if (!supabaseAdmin) throw new Error('Chave de serviço não configurada.')
      const { error } = await supabaseAdmin.auth.admin.updateUserById(id, { password })
      if (error) throw new Error(error.message)
    },
  })
}
