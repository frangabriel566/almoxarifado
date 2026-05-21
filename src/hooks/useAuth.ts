import { useState, useEffect, useCallback } from 'react'
import { supabase } from '@/lib/supabase'
import type { TProfile } from '@/types'

type TAuthState = {
  profile: TProfile | null
  loading: boolean
}

export function useAuth() {
  const [state, setState] = useState<TAuthState>({ profile: null, loading: true })

  const fetchProfile = useCallback(async (userId: string) => {
    const { data, error } = await supabase
      .from('profiles')
      .select('*, office:offices(*)')
      .eq('id', userId)
      .single()

    if (error || !data) {
      setState({ profile: null, loading: false })
      return
    }

    setState({ profile: data as TProfile, loading: false })
  }, [])

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        void fetchProfile(session.user.id)
      } else {
        setState({ profile: null, loading: false })
      }
    })

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        void fetchProfile(session.user.id)
      } else {
        setState({ profile: null, loading: false })
      }
    })

    return () => listener.subscription.unsubscribe()
  }, [fetchProfile])

  const login = useCallback(async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) throw new Error(error.message)
  }, [])

  const logout = useCallback(async () => {
    await supabase.auth.signOut()
  }, [])

  return { profile: state.profile, loading: state.loading, login, logout }
}
