import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'
import type { TRole } from '@/types'

type Props = { children?: React.ReactNode; requiredRole?: TRole }

export function ProtectedRoute({ children, requiredRole }: Props) {
  const { profile, loading } = useAuth()

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <span className="text-sm text-muted-foreground">Carregando...</span>
      </div>
    )
  }

  if (!profile) return <Navigate to="/login" replace />

  if (requiredRole && profile.role !== requiredRole) {
    return <Navigate to="/dashboard" replace />
  }

  return <>{children ?? <Outlet />}</>
}
