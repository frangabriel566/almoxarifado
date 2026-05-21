import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '@/hooks/useAuth'

export function ProtectedRoute({ children }: { children?: React.ReactNode }) {
  const { profile, loading } = useAuth()

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <span className="text-sm text-muted-foreground">Carregando...</span>
      </div>
    )
  }

  if (!profile) {
    return <Navigate to="/login" replace />
  }

  return <>{children ?? <Outlet />}</>
}
