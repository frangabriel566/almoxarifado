import { MapPin, LogOut, Menu } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/hooks/useAuth'

type Props = { onMenuClick: () => void }

export function Header({ onMenuClick }: Props) {
  const { profile, logout } = useAuth()
  const isAdmin = profile?.role === 'admin'

  return (
    <header className="flex h-14 items-center justify-between border-b bg-white px-4 md:px-6">
      <div className="flex items-center gap-3">
        {/* hamburger mobile */}
        <button
          onClick={onMenuClick}
          className="text-muted-foreground hover:text-foreground md:hidden"
          aria-label="Abrir menu"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <MapPin className="h-4 w-4 text-brand-blue" />
          <span className="font-medium text-foreground">
            {isAdmin ? 'Administrador' : (profile?.office?.city ?? '—')}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <span className="hidden text-sm text-muted-foreground sm:block">{profile?.full_name}</span>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => void logout()}
          className="gap-1.5 text-muted-foreground hover:text-destructive"
        >
          <LogOut className="h-4 w-4" />
          <span className="hidden sm:inline">Sair</span>
        </Button>
      </div>
    </header>
  )
}
