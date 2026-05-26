import { Outlet, NavLink, Navigate } from 'react-router-dom'
import { LayoutDashboard, Package, BookOpen, BarChart2, Tag, LogOut, Zap } from 'lucide-react'
import { useAuthStore } from '../../store/authStore'
import clsx from 'clsx'

const NAV = [
  { label: 'Dashboard', to: '/admin', icon: LayoutDashboard, end: true },
  { label: 'Products', to: '/admin/products', icon: Package },
  { label: 'Blog', to: '/admin/blog', icon: BookOpen },
  { label: 'Analytics', to: '/admin/analytics', icon: BarChart2 },
  { label: 'Categories', to: '/admin/categories', icon: Tag },
]

export default function AdminLayout() {
  const { user, logout } = useAuthStore()

  // In production: check admin role
  // if (!user?.isAdmin) return <Navigate to="/login" replace />

  return (
    <div className="flex min-h-screen bg-ink-50">
      {/* Sidebar */}
      <aside className="w-60 bg-ink-900 flex flex-col shrink-0">
        {/* Logo */}
        <div className="px-5 py-5 border-b border-ink-800">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 bg-brand-500 rounded-lg flex items-center justify-center">
              <Zap size={14} className="text-white" fill="white" />
            </div>
            <span className="font-display font-800 text-lg text-white tracking-tight">
              Ctrl+<span className="text-brand-400">F</span>
            </span>
          </div>
          <p className="text-xs font-body text-ink-500 mt-1 pl-9">Admin panel</p>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-1">
          {NAV.map(({ label, to, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                clsx(
                  'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-body font-medium transition-colors',
                  isActive
                    ? 'bg-brand-500 text-white'
                    : 'text-ink-400 hover:text-white hover:bg-ink-800'
                )
              }
            >
              <Icon size={17} />
              {label}
            </NavLink>
          ))}
        </nav>

        {/* User / logout */}
        <div className="px-3 py-4 border-t border-ink-800">
          <button
            onClick={logout}
            className="flex items-center gap-3 px-3 py-2.5 w-full rounded-lg text-sm font-body text-ink-400 hover:text-white hover:bg-ink-800 transition-colors"
          >
            <LogOut size={17} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col">
        <header className="bg-white border-b border-ink-100 px-8 py-4">
          <p className="text-sm font-body text-ink-500">
            Logged in as{' '}
            <span className="font-medium text-ink-800">{user?.email || 'Admin'}</span>
          </p>
        </header>
        <main className="flex-1 p-8 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
