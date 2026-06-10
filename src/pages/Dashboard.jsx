import React, { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { Package, BookOpen, CheckSquare, Sparkles, TrendingUp, ArrowRight, Droplets } from 'lucide-react'
import { useApp } from '../context/AppContext'
import StatCard from '../components/StatCard'
import { formatDate } from '../utils/storage'

// Label kondisi kulit yang mudah dibaca
const CONDITION_EMOJI = { Normal: '😊', Kering: '💧', Berminyak: '✨', Kombinasi: '🌿', Sensitif: '🌸', Berjerawat: '😣' }
const MOOD_EMOJI = { Senang: '😊', Biasa: '😐', Lelah: '😴', Stres: '😰', Sedih: '😢', Bersemangat: '🤩' }

export default function Dashboard() {
  const { products, journals, routines } = useApp()

  // Hitung total routine selesai hari ini
  const todayKey = new Date().toISOString().split('T')[0]
  const todayRoutine = routines[todayKey] || {}
  const routineItems = Object.values(todayRoutine)
  const routineDone  = routineItems.filter(Boolean).length
  const routineTotal = routineItems.length

  // Jurnal terbaru
  const latestJournals = useMemo(() =>
    [...journals].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 3)
  , [journals])

  // Produk mendekati expired (dalam 30 hari)
  const expiringProducts = useMemo(() => {
    const now = Date.now()
    return products.filter(p => {
      if (!p.expiredDate) return false
      const diff = new Date(p.expiredDate).getTime() - now
      return diff > 0 && diff < 30 * 86400000
    })
  }, [products])

  // Rata-rata kondisi kulit 7 hari terakhir
  const avgAcne = useMemo(() => {
    const recent = journals.slice(0, 7)
    if (!recent.length) return 0
    return (recent.reduce((a, j) => a + (j.acneLevel || 0), 0) / recent.length).toFixed(1)
  }, [journals])

  const progressPct = routineTotal > 0 ? Math.round((routineDone / routineTotal) * 100) : 0

  return (
    <div className="p-6 space-y-6 animate-in">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="page-title">Selamat Datang!</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            {formatDate(new Date().toISOString())}
          </p>
        </div>
        <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-pink-400 to-lavender-500 flex items-center justify-center shadow-float">
          <Sparkles size={20} className="text-white" />
        </div>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon={Package}    label="Total Produk"    value={products.length} color="pink" />
        <StatCard icon={BookOpen}   label="Catatan Jurnal"  value={journals.length} color="lavender" />
        <StatCard icon={CheckSquare} label="Rutinitas Hari Ini" value={`${routineDone}/${routineTotal || 9}`} color="green" />
        <StatCard icon={TrendingUp}  label="Rata-rata Jerawat" value={avgAcne} color="orange" />
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        {/* Progress rutinitas */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-gray-800 dark:text-white">Rutinitas Hari Ini</h2>
            <Link to="/routine" className="text-xs text-pink-500 hover:text-pink-600 flex items-center gap-1">
              Lihat <ArrowRight size={12} />
            </Link>
          </div>
          <div className="mb-3">
            <div className="flex justify-between text-sm mb-1.5">
              <span className="text-gray-600 dark:text-gray-400">{routineDone} dari {routineTotal || 9} langkah selesai</span>
              <span className="font-semibold text-pink-500">{progressPct}%</span>
            </div>
            <div className="h-3 bg-pink-100 dark:bg-gray-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-pink-400 to-lavender-500 rounded-full transition-all duration-700"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
          {progressPct === 100 && (
            <p className="text-xs text-green-600 dark:text-green-400 font-medium">Rutinitas hari ini selesai! Kulit kamu pasti bersyukur 🎉</p>
          )}
          {progressPct === 0 && (
            <p className="text-xs text-gray-400">Belum mulai? Yuk, checklist rutinitas skincare kamu!</p>
          )}
        </div>

        {/* Produk hampir expired */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-gray-800 dark:text-white">Segera Expired</h2>
            <Link to="/products" className="text-xs text-pink-500 hover:text-pink-600 flex items-center gap-1">
              Lihat semua <ArrowRight size={12} />
            </Link>
          </div>
          {expiringProducts.length === 0 ? (
            <div className="flex flex-col items-center py-4">
              <Droplets size={32} className="text-pink-200 mb-2" />
              <p className="text-sm text-gray-400">Tidak ada produk yang akan kadaluarsa dalam 30 hari</p>
            </div>
          ) : (
            <div className="space-y-2">
              {expiringProducts.map(p => (
                <div key={p.id} className="flex items-center gap-3 p-2.5 rounded-lg bg-orange-50 dark:bg-orange-900/20 border border-orange-100 dark:border-orange-800/30">
                  <div className="w-2 h-2 rounded-full bg-orange-400 shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-800 dark:text-gray-200 truncate">{p.name}</p>
                    <p className="text-xs text-orange-600 dark:text-orange-400">Expired: {formatDate(p.expiredDate)}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Jurnal terbaru */}
      <div className="card p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-gray-800 dark:text-white">Catatan Kulit Terbaru</h2>
          <Link to="/journal" className="text-xs text-pink-500 hover:text-pink-600 flex items-center gap-1">
            Lihat semua <ArrowRight size={12} />
          </Link>
        </div>
        {latestJournals.length === 0 ? (
          <p className="text-sm text-gray-400 text-center py-4">Belum ada catatan jurnal. Mulai mencatat kondisi kulit kamu!</p>
        ) : (
          <div className="space-y-3">
            {latestJournals.map(j => (
              <div key={j.id} className="flex items-start gap-3 p-3 rounded-xl bg-gradient-card border border-pink-100 dark:border-gray-700 dark:bg-gray-800/50">
                <div className="text-2xl leading-none pt-0.5">
                  {MOOD_EMOJI[j.mood] || '😊'}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-medium text-gray-500 dark:text-gray-400">{formatDate(j.date)}</span>
                    <span className="badge bg-pink-100 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400">
                      {CONDITION_EMOJI[j.condition]} {j.condition}
                    </span>
                  </div>
                  {j.notes && <p className="text-sm text-gray-600 dark:text-gray-300 mt-1 truncate">{j.notes}</p>}
                  <div className="flex gap-3 mt-1.5 text-xs text-gray-500 dark:text-gray-400">
                    <span>Jerawat: {j.acneLevel}/5</span>
                    <span>Minyak: {j.oilLevel}/5</span>
                    <span>Lembap: {j.moistureLevel}/5</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
