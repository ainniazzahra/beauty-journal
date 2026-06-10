import React, { useState, useMemo } from 'react'
import { useForm } from 'react-hook-form'
import { Plus, Search, Edit2, Trash2, BookOpen } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { useToast } from '../components/Toast'
import Modal from '../components/Modal'
import ConfirmDialog from '../components/ConfirmDialog'
import EmptyState from '../components/EmptyState'
import { generateId, formatDate } from '../utils/storage'
import { SKIN_CONDITIONS, MOOD_OPTIONS } from '../data/seed'

const MOOD_EMOJI = { Senang: '😊', Biasa: '😐', Lelah: '😴', Stres: '😰', Sedih: '😢', Bersemangat: '🤩' }
const CONDITION_BADGE = { Normal: 'bg-green-100 text-green-700', Kering: 'bg-blue-100 text-blue-700', Berminyak: 'bg-yellow-100 text-yellow-700', Kombinasi: 'bg-purple-100 text-purple-700', Sensitif: 'bg-pink-100 text-pink-700', Berjerawat: 'bg-red-100 text-red-700' }

function LevelInput({ label, name, register }) {
  return (
    <div>
      <label className="label">{label} (1-5)</label>
      <select className="input" {...register(name, { valueAsNumber: true })}>
        {[1,2,3,4,5].map(n => <option key={n} value={n}>{n}</option>)}
      </select>
    </div>
  )
}

function JournalForm({ onSubmit, defaultValues, onClose }) {
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: defaultValues || {
      date: new Date().toISOString().split('T')[0],
      condition: 'Normal', acneLevel: 1, oilLevel: 1, moistureLevel: 3, mood: 'Senang', notes: ''
    }
  })

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="label">Tanggal *</label>
          <input type="date" className="input" {...register('date', { required: 'Wajib diisi' })} />
          {errors.date && <p className="text-xs text-red-500 mt-1">{errors.date.message}</p>}
        </div>
        <div>
          <label className="label">Kondisi Kulit *</label>
          <select className="input" {...register('condition', { required: 'Wajib diisi' })}>
            {SKIN_CONDITIONS.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
        <LevelInput label="Tingkat Jerawat"     name="acneLevel"     register={register} />
        <LevelInput label="Tingkat Minyak"      name="oilLevel"      register={register} />
        <LevelInput label="Tingkat Kelembapan"  name="moistureLevel" register={register} />
        <div>
          <label className="label">Mood Hari Ini</label>
          <select className="input" {...register('mood')}>
            {MOOD_OPTIONS.map(m => <option key={m} value={m}>{MOOD_EMOJI[m]} {m}</option>)}
          </select>
        </div>
        <div className="col-span-2">
          <label className="label">Catatan</label>
          <textarea className="input resize-none" rows={3} placeholder="Ceritakan kondisi kulitmu hari ini..."
            {...register('notes')} />
        </div>
      </div>
      <div className="flex gap-3 pt-2">
        <button type="button" onClick={onClose} className="btn-secondary flex-1">Batal</button>
        <button type="submit" className="btn-primary flex-1">Simpan Catatan</button>
      </div>
    </form>
  )
}

function LevelBar({ value, max = 5, color = 'pink' }) {
  const pct = (value / max) * 100
  const colorMap = {
    pink:   'bg-pink-400',
    red:    'bg-red-400',
    yellow: 'bg-yellow-400',
    blue:   'bg-blue-400',
  }
  return (
    <div className="h-1.5 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden w-full">
      <div className={`h-full rounded-full ${colorMap[color]}`} style={{ width: `${pct}%` }} />
    </div>
  )
}

export default function JournalPage() {
  const { journals, addJournal, updateJournal, deleteJournal } = useApp()
  const toast = useToast()

  const [search,       setSearch]       = useState('')
  const [modalOpen,    setModalOpen]    = useState(false)
  const [editTarget,   setEditTarget]   = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)

  const filtered = useMemo(() => {
    let res = [...journals]
    if (search) res = res.filter(j => `${j.condition} ${j.notes} ${j.mood}`.toLowerCase().includes(search.toLowerCase()))
    return res.sort((a, b) => new Date(b.date) - new Date(a.date))
  }, [journals, search])

  function handleAdd(data) {
    addJournal({ ...data, id: generateId(), createdAt: new Date().toISOString() })
    setModalOpen(false)
    toast('Catatan jurnal berhasil disimpan!', 'success')
  }

  function handleEdit(data) {
    updateJournal(editTarget.id, data)
    setEditTarget(null)
    toast('Catatan diperbarui!', 'success')
  }

  function handleDelete() {
    deleteJournal(deleteTarget.id)
    toast('Catatan dihapus.', 'info')
  }

  return (
    <div className="p-6 space-y-6 animate-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="page-title">Jurnal Harian</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">{journals.length} catatan tersimpan</p>
        </div>
        <button onClick={() => setModalOpen(true)} className="btn-primary flex items-center gap-2">
          <Plus size={16} />
          <span className="hidden sm:inline">Tambah Catatan</span>
        </button>
      </div>

      {/* Search */}
      <div className="card p-4">
        <div className="relative">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            className="input pl-9"
            placeholder="Cari berdasarkan kondisi, mood, catatan..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Journal list */}
      {filtered.length === 0 ? (
        <EmptyState
          icon={BookOpen}
          title="Belum ada catatan"
          description="Mulai catat kondisi kulit harianmu dan pantau perkembangannya dari waktu ke waktu."
          action={
            <button onClick={() => setModalOpen(true)} className="btn-primary">
              Mulai Catat Sekarang
            </button>
          }
        />
      ) : (
        <div className="space-y-4">
          {filtered.map(j => (
            <div key={j.id} className="card p-5 hover:shadow-float transition-shadow">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3 flex-1 min-w-0">
                  <div className="text-3xl leading-none shrink-0 pt-0.5">{MOOD_EMOJI[j.mood] || '😊'}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="text-sm font-semibold text-gray-800 dark:text-white">{formatDate(j.date)}</span>
                      <span className={`badge ${CONDITION_BADGE[j.condition] || 'bg-gray-100 text-gray-600'}`}>{j.condition}</span>
                      <span className="badge bg-lavender-100 dark:bg-lavender-900/30 text-lavender-600 dark:text-lavender-400">{j.mood}</span>
                    </div>
                    {j.notes && <p className="text-sm text-gray-600 dark:text-gray-300">{j.notes}</p>}
                  </div>
                </div>
                <div className="flex gap-1.5 shrink-0">
                  <button onClick={() => setEditTarget(j)} className="p-1.5 rounded-lg hover:bg-pink-50 dark:hover:bg-gray-700 text-gray-400 hover:text-pink-500 transition-colors">
                    <Edit2 size={14} />
                  </button>
                  <button onClick={() => setDeleteTarget(j)} className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-gray-400 hover:text-red-500 transition-colors">
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>

              {/* Level indicators */}
              <div className="grid grid-cols-3 gap-3 mt-4 pt-3 border-t border-pink-50 dark:border-gray-700">
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Jerawat {j.acneLevel}/5</p>
                  <LevelBar value={j.acneLevel} color="red" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Minyak {j.oilLevel}/5</p>
                  <LevelBar value={j.oilLevel} color="yellow" />
                </div>
                <div>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Lembap {j.moistureLevel}/5</p>
                  <LevelBar value={j.moistureLevel} color="blue" />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal tambah */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Catatan Kondisi Kulit">
        <JournalForm onSubmit={handleAdd} onClose={() => setModalOpen(false)} />
      </Modal>

      {/* Modal edit */}
      <Modal isOpen={!!editTarget} onClose={() => setEditTarget(null)} title="Edit Catatan">
        {editTarget && (
          <JournalForm
            onSubmit={handleEdit}
            defaultValues={editTarget}
            onClose={() => setEditTarget(null)}
          />
        )}
      </Modal>

      <ConfirmDialog
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Hapus Catatan"
        message="Yakin mau hapus catatan ini?"
      />
    </div>
  )
}
