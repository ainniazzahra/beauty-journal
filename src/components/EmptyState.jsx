import React from 'react'

export default function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-6 text-center animate-in">
      <div className="w-16 h-16 rounded-2xl bg-gradient-beauty flex items-center justify-center mb-4">
        {Icon && <Icon size={28} className="text-pink-400" />}
      </div>
      <h3 className="font-display font-semibold text-lg text-gray-800 dark:text-gray-200 mb-1">{title}</h3>
      {description && <p className="text-sm text-gray-500 dark:text-gray-400 max-w-xs mb-5">{description}</p>}
      {action}
    </div>
  )
}
