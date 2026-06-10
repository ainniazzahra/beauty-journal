import React from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { LayoutDashboard, Package, BookOpen, CheckSquare, BarChart2, Clock, Settings, LogOut } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const NAV_ITEMS = [
  { to: '/',           label: 'Home',      icon: LayoutDashboard },
  { to: '/products',   label: 'Produk',    icon: Package },
  { to: '/journal',    label: 'Jurnal',    icon: BookOpen },
  { to: '/routine',    label: 'Rutin',     icon: CheckSquare },
  { to: '/statistics', label: 'Statistik', icon: BarChart2 },
  { to: '/history',    label: 'Riwayat',   icon: Clock },
  { to: '/settings',   label: 'Settings',  icon: Settings },
]

export default function BottomNav() {
  const location = useLocation()
  const { logout } = useAuth()

  return (
    <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white dark:bg-gray-900 border-t border-pink-100 dark:border-gray-800 safe-area-inset-bottom">
      <div className="flex items-center justify-around px-1 py-1 overflow-x-auto no-scrollbar">
        {NAV_ITEMS.map(({ to, label, icon: Icon }) => {
          const isActive = to === '/'
            ? location.pathname === '/'
            : location.pathname.startsWith(to)
          return (
            <NavLink
              key={to}
              to={to}
              className={`flex flex-col items-center gap-0.5 px-2 py-2 rounded-xl min-w-[48px] transition-all
                ${isActive
                  ? 'text-pink-500 dark:text-pink-400'
                  : 'text-gray-500 dark:text-gray-400 hover:text-pink-400'
                }`}
            >
              <Icon size={20} strokeWidth={isActive ? 2.5 : 1.75} />
              <span className="text-[10px] font-medium leading-none">{label}</span>
            </NavLink>
          )
        })}
        {/* Tombol logout mobile */}
        <button
          onClick={logout}
          className="flex flex-col items-center gap-0.5 px-2 py-2 rounded-xl min-w-[48px] text-red-400 hover:text-red-500 transition-all"
        >
          <LogOut size={20} strokeWidth={1.75} />
          <span className="text-[10px] font-medium leading-none">Keluar</span>
        </button>
      </div>
    </nav>
  )
}
