import { MapPin, LogOut } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/hooks/useAuth'

export function Header() {
  const { profile, logout } = useAuth()

  return (
    <header className="flex h-16 items-center justify-between border-b bg-white px-6">
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <MapPin className="h-4 w-4 text-brand-blue" />
        <span className="font-medium text-foreground">{profile?.office.city}</span>
      </div>

      <div className="flex items-center gap-4">
        <span className="text-sm text-muted-foreground">{profile?.full_name}</span>
        <Button variant="ghost" size="sm" onClick={() => void logout()} className="gap-2 text-muted-foreground hover:text-destructive">
          <LogOut className="h-4 w-4" />
          Sair
        </Button>
      </div>
    </header>
  )
}
