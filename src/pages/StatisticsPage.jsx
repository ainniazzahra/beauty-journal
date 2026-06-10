import React, { useMemo } from 'react'
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, Legend, Area, AreaChart
} from 'recharts'
import { useApp } from '../context/AppContext'
import EmptyState from '../components/EmptyState'
import { BarChart2 } from 'lucide-react'

const COLORS = ['#f72d7b', '#9563f5', '#22c55e', '#f59e0b', '#3b82f6', '#ec4899']

function ChartCard({ title, children }) {
  return (
    <div className="card p-5">
      <h2 className="font-semibold text-gray-800 dark:text-white mb-4 text-sm">{title}</h2>
      {children}
    </div>
  )
}

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white dark:bg-gray-800 border border-pink-100 dark:border-gray-700 rounded-xl px-3 py-2 shadow-card text-xs">
        <p className="font-medium text-gray-700 dark:text-gray-200 mb-1">{label}</p>
        {payload.map((p, i) => (
          <p key={i} style={{ color: p.color }}>{p.name}: <b>{p.value}</b></p>
        ))}
      </div>
    )
  }
  return null
}

export default function StatisticsPage() {
  const { journals, products, routines } = useApp()

  // Data grafik kondisi kulit 7 hari terakhir
  const skinTrendData = useMemo(() => {
    return [...journals]
      .sort((a, b) => new Date(a.date) - new Date(b.date))
      .slice(-14)
      .map(j => ({
        date: new Date(j.date).toLocaleDateString('id-ID', { day: '2-digit', month: 'short' }),
        Jerawat: j.acneLevel,
        Minyak:  j.oilLevel,
        Lembap:  j.moistureLevel,
      }))
  }, [journals])

  // Distribusi kategori produk
  const categoryData = useMemo(() => {
    const counts = {}
    products.forEach(p => { counts[p.category] = (counts[p.category] || 0) + 1 })
    return Object.entries(counts).map(([name, value]) => ({ name, value }))
  }, [products])

  // Distribusi kondisi kulit
  const conditionData = useMemo(() => {
    const counts = {}
    journals.forEach(j => { counts[j.condition] = (counts[j.condition] || 0) + 1 })
    return Object.entries(counts).map(([name, value]) => ({ name, value }))
  }, [journals])

  // Routine completion 7 hari terakhir
  const routineData = useMemo(() => {
    const result = []
    for (let i = 6; i >= 0; i--) {
      const d = new Date()
      d.setDate(d.getDate() - i)
      const key = d.toISOString().split('T')[0]
      const r   = routines[key] || {}
      const done = Object.values(r).filter(Boolean).length
      result.push({
        date: d.toLocaleDateString('id-ID', { day: '2-digit', month: 'short' }),
        Selesai: done,
        Total: 9,
        Persen: Math.round((done / 9) * 100),
      })
    }
    return result
  }, [routines])

  if (journals.length === 0 && products.length === 0) {
    return (
      <div className="p-6 animate-in">
        <h1 className="page-title mb-6">Statistik</h1>
        <EmptyState
          icon={BarChart2}
          title="Belum ada data statistik"
          description="Mulai catat produk dan jurnal harianmu agar statistik bisa tampil di sini."
        />
      </div>
    )
  }

  return (
    <div className="p-6 space-y-5 animate-in">
      <h1 className="page-title">Statistik</h1>

      {/* Summary cards */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Total Produk',    value: products.length,  color: 'text-pink-500' },
          { label: 'Total Jurnal',    value: journals.length,  color: 'text-lavender-500' },
          { label: 'Hari Berutinitas', value: Object.keys(routines).length, color: 'text-green-500' },
        ].map(item => (
          <div key={item.label} className="card p-4 text-center">
            <p className={`text-3xl font-bold font-display ${item.color}`}>{item.value}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{item.label}</p>
          </div>
        ))}
      </div>

      {/* Trend kondisi kulit */}
      {skinTrendData.length > 0 && (
        <ChartCard title="Tren Kondisi Kulit (14 Hari Terakhir)">
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={skinTrendData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#fce7f3" />
              <XAxis dataKey="date" tick={{ fontSize: 10 }} />
              <YAxis domain={[0, 5]} tick={{ fontSize: 10 }} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="Jerawat"  stroke="#f72d7b" fill="#fce7f3" strokeWidth={2} dot={false} />
              <Area type="monotone" dataKey="Minyak"   stroke="#f59e0b" fill="#fef3c7" strokeWidth={2} dot={false} />
              <Area type="monotone" dataKey="Lembap"   stroke="#3b82f6" fill="#dbeafe" strokeWidth={2} dot={false} />
              <Legend iconSize={10} wrapperStyle={{ fontSize: '11px' }} />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>
      )}

      <div className="grid md:grid-cols-2 gap-5">
        {/* Distribusi kondisi kulit */}
        {conditionData.length > 0 && (
          <ChartCard title="Distribusi Kondisi Kulit">
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie
                  data={conditionData}
                  cx="50%" cy="50%"
                  innerRadius={45}
                  outerRadius={75}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {conditionData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
                <Legend iconSize={10} wrapperStyle={{ fontSize: '11px' }} />
              </PieChart>
            </ResponsiveContainer>
          </ChartCard>
        )}

        {/* Distribusi produk per kategori */}
        {categoryData.length > 0 && (
          <ChartCard title="Koleksi Produk per Kategori">
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={categoryData} margin={{ top: 5, right: 5, left: -25, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#fce7f3" />
                <XAxis dataKey="name" tick={{ fontSize: 9 }} angle={-30} textAnchor="end" interval={0} />
                <YAxis tick={{ fontSize: 10 }} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="value" name="Produk" radius={[4, 4, 0, 0]}>
                  {categoryData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>
        )}
      </div>

      {/* Routine completion */}
      <ChartCard title="Penyelesaian Rutinitas 7 Hari Terakhir (%)">
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={routineData} margin={{ top: 5, right: 5, left: -25, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#fce7f3" />
            <XAxis dataKey="date" tick={{ fontSize: 10 }} />
            <YAxis domain={[0, 100]} tick={{ fontSize: 10 }} />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="Persen" name="%" fill="#9563f5" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>
    </div>
  )
}
