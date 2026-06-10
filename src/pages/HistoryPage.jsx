import React, { useMemo } from 'react'
import { Package, BookOpen, CheckSquare, Edit2, Trash2, Clock } from 'lucide-react'
import { useApp } from '../context/AppContext'
import EmptyState from '../components/EmptyState'
import { timeAgo } from '../utils/storage'

const TYPE_META = {
  product_add:    { icon: Package,    color: 'bg-pink-100 dark:bg-pink-900/20 text-pink-500',         label: 'Produk Baru' },
  product_edit:   { icon: Edit2,      color: 'bg-blue-100 dark:bg-blue-900/20 text-blue-500',          label: 'Edit Produk' },
  product_delete: { icon: Trash2,     color: 'bg-red-100 dark:bg-red-900/20 text-red-500',             label: 'Hapus Produk' },
  journal_add:    { icon: BookOpen,   color: 'bg-lavender-100 dark:bg-lavender-900/20 text-lavender-500', label: 'Catatan Baru' },
  journal_edit:   { icon: Edit2,      color: 'bg-teal-100 dark:bg-teal-900/20 text-teal-500',           label: 'Edit Catatan' },
  journal_delete: { icon: Trash2,     color: 'bg-red-100 dark:bg-red-900/20 text-red-500',             label: 'Hapus Catatan' },
  routine_done:   { icon: CheckSquare, color: 'bg-green-100 dark:bg-green-900/20 text-green-500',       label: 'Rutinitas' },
}

export default function HistoryPage() {
  const { history } = useApp()

  const grouped = useMemo(() => {
    const sorted = [...history].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    const groups = {}
    sorted.forEach(item => {
      const day = new Date(item.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })
      if (!groups[day]) groups[day] = []
      groups[day].push(item)
    })
    return groups
  }, [history])

  const days = Object.keys(grouped)

  if (days.length === 0) {
    return (
      <div className="p-6 animate-in">
        <h1 className="page-title mb-6">Riwayat Aktivitas</h1>
        <EmptyState
          icon={Clock}
          title="Belum ada riwayat"
          description="Semua aktivitasmu, mulai dari tambah produk hingga selesaikan rutinitas, akan tercatat di sini."
        />
      </div>
    )
  }

  return (
    <div className="p-6 space-y-6 animate-in">
      <div>
        <h1 className="page-title">Riwayat Aktivitas</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">{history.length} aktivitas tercatat</p>
      </div>

      {days.map(day => (
        <div key={day}>
          <div className="flex items-center gap-3 mb-3">
            <div className="h-px flex-1 bg-pink-100 dark:bg-gray-700" />
            <span className="text-xs font-medium text-pink-500 dark:text-pink-400 bg-pink-50 dark:bg-gray-800 px-2.5 py-1 rounded-full border border-pink-100 dark:border-gray-700">
              {day}
            </span>
            <div className="h-px flex-1 bg-pink-100 dark:bg-gray-700" />
          </div>

          <div className="space-y-2 relative">
            {/* Garis vertikal timeline */}
            <div className="absolute left-[19px] top-6 bottom-6 w-px bg-pink-100 dark:bg-gray-700" />

            {grouped[day].map((item) => {
              const meta = TYPE_META[item.type] || TYPE_META.journal_add
              const Icon = meta.icon
              return (
                <div key={item.id} className="flex items-start gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${meta.color} relative z-10`}>
                    <Icon size={16} />
                  </div>
                  <div className="flex-1 card px-4 py-3">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="text-xs font-semibold text-pink-500 dark:text-pink-400 uppercase tracking-wide">
                          {meta.label}
                        </span>
                        <p className="text-sm text-gray-700 dark:text-gray-300 mt-0.5">{item.description}</p>
                      </div>
                      <span className="text-xs text-gray-400 shrink-0">{timeAgo(item.createdAt)}</span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      ))}
    </div>
  )
}
