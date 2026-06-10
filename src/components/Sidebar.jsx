import React from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import {
  LayoutDashboard, Package, BookOpen, CheckSquare,
  BarChart2, Clock, Settings, Sparkles, LogOut, User
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const NAV_ITEMS = [
  { to: '/',          label: 'Dashboard',   icon: LayoutDashboard },
  { to: '/products',  label: 'Produk',      icon: Package },
  { to: '/journal',   label: 'Jurnal',      icon: BookOpen },
  { to: '/routine',   label: 'Rutinitas',   icon: CheckSquare },
  { to: '/statistics',label: 'Statistik',   icon: BarChart2 },
  { to: '/history',   label: 'Riwayat',     icon: Clock },
  { to: '/settings',  label: 'Pengaturan',  icon: Settings },
]

export default function Sidebar() {
  const location = useLocation()
  const { currentUser, logout } = useAuth()

  return (
    <aside className="hidden md:flex flex-col w-60 shrink-0 h-screen sticky top-0 bg-white dark:bg-gray-900 border-r border-pink-100 dark:border-gray-800 shadow-sm z-30">
      {/* Logo */}
      <div className="flex items-center gap-3 px-6 py-6 border-b border-pink-100 dark:border-gray-800">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-pink-400 to-lavender-500 flex items-center justify-center shadow-float">
          <Sparkles size={18} className="text-white" />
        </div>
        <div>
          <p className="font-display font-bold text-lg leading-tight text-gray-900 dark:text-white">Beauty</p>
          <p className="text-xs text-pink-500 font-medium tracking-wide">Journal</p>
        </div>
      </div>

      {/* Nav links */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-0.5">
        {NAV_ITEMS.map(({ to, label, icon: Icon }) => {
          const isActive = to === '/'
            ? location.pathname === '/'
            : location.pathname.startsWith(to)
          return (
            <NavLink
              key={to}
              to={to}
              className={`nav-item ${isActive ? 'active' : ''}`}
            >
              <Icon size={18} />
              <span>{label}</span>
            </NavLink>
          )
        })}
      </nav>

      {/* User info + logout */}
      {currentUser && (
        <div className="px-4 py-4 border-t border-pink-100 dark:border-gray-800">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-pink-400 to-purple-400 flex items-center justify-center shrink-0">
              <User size={14} className="text-white" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-gray-800 dark:text-gray-200 truncate">{currentUser.name}</p>
              <p className="text-xs text-gray-400 truncate">{currentUser.email}</p>
            </div>
          </div>
          <button
            onClick={logout}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium
                       text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
          >
            <LogOut size={14} />
            Keluar
          </button>
        </div>
      )}
    </aside>
  )
}
