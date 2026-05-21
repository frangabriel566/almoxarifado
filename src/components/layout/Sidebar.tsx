import { NavLink } from 'react-router-dom'
import { LayoutDashboard, PackagePlus, PackageMinus, History, Users, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useAuth } from '@/hooks/useAuth'
import { ConnectLogo } from '@/components/ConnectLogo'

const userNav = [
  { to: '/dashboard', label: 'Estoque',         icon: LayoutDashboard },
  { to: '/entrada',   label: 'Entrada',          icon: PackagePlus },
  { to: '/saida',     label: 'Saída',            icon: PackageMinus },
  { to: '/historico', label: 'Histórico',        icon: History },
]

const adminNav = [
  { to: '/admin/dashboard', label: 'Painel Geral',    icon: LayoutDashboard },
  { to: '/admin/usuarios',  label: 'Usuários',         icon: Users },
  { to: '/admin/historico', label: 'Histórico Geral',  icon: History },
]

type Props = { open: boolean; onClose: () => void }

export function Sidebar({ open, onClose }: Props) {
  const { profile } = useAuth()
  const isAdmin = profile?.role === 'admin'
  const nav = isAdmin ? adminNav : userNav

  return (
    <aside
      className={cn(
        'fixed inset-y-0 left-0 z-30 flex w-60 flex-col transition-transform duration-200',
        'bg-brand-navy',
        open ? 'translate-x-0' : '-translate-x-full md:translate-x-0',
      )}
    >
      {/* Logo */}
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
        <ConnectLogo variant="full" light className="h-12 w-auto" />
        <button
          onClick={onClose}
          className="ml-2 shrink-0 text-white/50 hover:text-white md:hidden"
          aria-label="Fechar menu"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Cidade / papel */}
      <div className="mx-3 mt-3 rounded-lg border border-white/10 bg-white/5 px-3 py-2.5">
        <p className="text-[10px] uppercase tracking-wider text-brand-teal">
          {isAdmin ? 'Administrador' : 'Escritório'}
        </p>
        <p className="mt-0.5 truncate text-sm font-semibold text-white">
          {isAdmin ? 'Connect — Admin' : (profile?.office?.city ?? '—')}
        </p>
        <p className="truncate text-xs text-white/50">{profile?.full_name}</p>
      </div>

      {/* Seção nav */}
      <p className="mt-4 px-4 text-[10px] font-semibold uppercase tracking-widest text-white/30">
        {isAdmin ? 'Administração' : 'Almoxarifado'}
      </p>

      <nav className="mt-1 flex flex-1 flex-col gap-0.5 px-3">
        {nav.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            onClick={onClose}
            className={({ isActive }) =>
              cn(
                'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all',
                isActive
                  ? 'bg-brand-blue text-white shadow-sm'
                  : 'text-white/60 hover:bg-white/8 hover:text-white',
              )
            }
          >
            <Icon className="h-4 w-4 shrink-0" />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-white/10 px-4 py-3 text-[10px] text-white/25">
        Connect Setor Almoxarifado · v1.0
      </div>
    </aside>
  )
}
