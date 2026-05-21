import { MapPin, LogOut, Menu } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/hooks/useAuth'

type Props = { onMenuClick: () => void }

export function Header({ onMenuClick }: Props) {
  const { profile, logout } = useAuth()
  const isAdmin = profile?.role === 'admin'

  return (
    <header className="flex h-14 items-center justify-between border-b bg-white px-4 shadow-sm md:px-6">
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="text-muted-foreground hover:text-brand-blue md:hidden"
          aria-label="Abrir menu"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-1.5 text-sm">
          <MapPin className="h-4 w-4 text-brand-teal" />
          <span className="font-semibold text-brand-blue">
            {isAdmin ? 'Administrador' : (profile?.office?.city ?? '—')}
          </span>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <div className="hidden flex-col items-end sm:flex">
          <span className="text-xs font-medium text-foreground">{profile?.full_name}</span>
          <span className="text-[10px] text-muted-foreground">
            {isAdmin ? 'Admin' : 'Almoxarifado'}
          </span>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => void logout()}
          className="gap-1.5 text-muted-foreground hover:text-destructive"
        >
          <LogOut className="h-4 w-4" />
          <span className="hidden sm:inline text-xs">Sair</span>
        </Button>
      </div>
    </header>
  )
}
