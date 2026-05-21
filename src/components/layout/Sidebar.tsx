import { NavLink } from 'react-router-dom'
import { LayoutDashboard, PackagePlus, PackageMinus, History, Users, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useAuth } from '@/hooks/useAuth'

const userNav = [
  { to: '/dashboard', label: 'Estoque',    icon: LayoutDashboard },
  { to: '/entrada',   label: 'Entrada',    icon: PackagePlus },
  { to: '/saida',     label: 'Saída',      icon: PackageMinus },
  { to: '/historico', label: 'Histórico',  icon: History },
]

const adminNav = [
  { to: '/admin/dashboard', label: 'Painel Geral',  icon: LayoutDashboard },
  { to: '/admin/usuarios',  label: 'Usuários',      icon: Users },
  { to: '/admin/historico', label: 'Histórico Geral', icon: History },
]

type Props = { open: boolean; onClose: () => void }

export function Sidebar({ open, onClose }: Props) {
  const { profile } = useAuth()
  const isAdmin = profile?.role === 'admin'
  const nav = isAdmin ? adminNav : userNav

  return (
    <aside
      className={cn(
        'fixed inset-y-0 left-0 z-30 flex w-56 flex-col bg-brand-navy transition-transform duration-200',
        open ? 'translate-x-0' : '-translate-x-full md:translate-x-0',
      )}
    >
      {/* Logo */}
      <div className="flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-2">
          {/* placeholder logo — substitua por <img src="/logo.png"> quando tiver a imagem */}
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-brand-orange font-bold text-white text-xs">
            C
          </div>
          <div className="leading-tight">
            <p className="text-xs font-bold text-white">Connect</p>
            <p className="text-[10px] text-blue-300">Setor Almoxarifado</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="text-blue-300 hover:text-white md:hidden"
          aria-label="Fechar menu"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Cidade / papel */}
      <div className="mx-3 mb-2 rounded-md bg-white/5 px-3 py-2">
        <p className="text-xs text-blue-300">{isAdmin ? 'Administrador' : 'Escritório'}</p>
        <p className="truncate text-sm font-medium text-white">
          {isAdmin ? profile?.full_name : (profile?.office?.city ?? '—')}
        </p>
      </div>

      {/* Nav */}
      <nav className="flex flex-1 flex-col gap-1 px-3 py-2">
        {nav.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            onClick={onClose}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors',
                isActive
                  ? 'bg-brand-blue text-white'
                  : 'text-blue-200 hover:bg-white/10 hover:text-white',
              )
            }
          >
            <Icon className="h-4 w-4 shrink-0" />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="px-4 pb-4 text-[10px] text-blue-400">v1.0 · Connect Setor Almoxarifado</div>
    </aside>
  )
}
