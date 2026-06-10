import React from 'react'

export default function StatCard({ icon: Icon, label, value, color = 'pink', trend }) {
  const colorMap = {
    pink:     { bg: 'bg-pink-50 dark:bg-pink-900/20',     icon: 'text-pink-500',     border: 'border-pink-100 dark:border-pink-800/30' },
    lavender: { bg: 'bg-lavender-50 dark:bg-lavender-900/20', icon: 'text-lavender-500', border: 'border-lavender-100 dark:border-lavender-800/30' },
    green:    { bg: 'bg-green-50 dark:bg-green-900/20',   icon: 'text-green-500',    border: 'border-green-100 dark:border-green-800/30' },
    orange:   { bg: 'bg-orange-50 dark:bg-orange-900/20', icon: 'text-orange-500',   border: 'border-orange-100 dark:border-orange-800/30' },
  }
  const c = colorMap[color] || colorMap.pink

  return (
    <div className={`card p-5 border ${c.border} hover:shadow-float transition-shadow duration-300`}>
      <div className="flex items-start justify-between">
        <div className={`w-11 h-11 rounded-xl ${c.bg} flex items-center justify-center`}>
          <Icon size={22} className={c.icon} />
        </div>
        {trend !== undefined && (
          <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
            trend > 0 ? 'bg-green-100 text-green-600' : trend < 0 ? 'bg-red-100 text-red-500' : 'bg-gray-100 text-gray-500'
          }`}>
            {trend > 0 ? '+' : ''}{trend}%
          </span>
        )}
      </div>
      <div className="mt-4">
        <p className="text-3xl font-bold font-display text-gray-900 dark:text-white">{value}</p>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">{label}</p>
      </div>
    </div>
  )
}
