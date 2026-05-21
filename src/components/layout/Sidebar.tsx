import { NavLink } from 'react-router-dom'
import { LayoutDashboard, PackagePlus, PackageMinus, History } from 'lucide-react'
import { cn } from '@/lib/utils'

const navItems = [
  { to: '/dashboard', label: 'Estoque', icon: LayoutDashboard },
  { to: '/entrada', label: 'Entrada', icon: PackagePlus },
  { to: '/saida', label: 'Saída', icon: PackageMinus },
  { to: '/historico', label: 'Histórico', icon: History },
]

export function Sidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 z-10 flex w-56 flex-col bg-brand-navy">
      <div className="flex h-16 items-center px-6">
        <span className="text-lg font-bold tracking-tight text-white">ConnectStock</span>
      </div>

      <nav className="flex flex-1 flex-col gap-1 px-3 py-4">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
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
    </aside>
  )
}
