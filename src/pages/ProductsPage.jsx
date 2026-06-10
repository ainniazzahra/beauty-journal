import React, { useState, useMemo } from 'react'
import { useForm } from 'react-hook-form'
import { Plus, Search, Edit2, Trash2, Package, Filter } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { useToast } from '../components/Toast'
import Modal from '../components/Modal'
import ConfirmDialog from '../components/ConfirmDialog'
import EmptyState from '../components/EmptyState'
import { generateId, formatDate } from '../utils/storage'
import { PRODUCT_CATEGORIES } from '../data/seed'

const CATEGORY_COLORS = {
  Cleanser:     'bg-blue-100 text-blue-600',
  Toner:        'bg-teal-100 text-teal-600',
  Serum:        'bg-purple-100 text-purple-600',
  Moisturizer:  'bg-green-100 text-green-600',
  Sunscreen:    'bg-yellow-100 text-yellow-700',
  Mask:         'bg-pink-100 text-pink-600',
  'Eye Cream':  'bg-indigo-100 text-indigo-600',
  Exfoliator:   'bg-orange-100 text-orange-600',
  Treatment:    'bg-red-100 text-red-600',
  Oil:          'bg-amber-100 text-amber-600',
  Lainnya:      'bg-gray-100 text-gray-600',
}

function ProductForm({ onSubmit, defaultValues, onClose }) {
  const { register, handleSubmit, formState: { errors } } = useForm({ defaultValues })

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="col-span-2">
          <label className="label">Nama Produk *</label>
          <input className="input" placeholder="e.g. Cetaphil Gentle Cleanser"
            {...register('name', { required: 'Wajib diisi' })} />
          {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name.message}</p>}
        </div>
        <div>
          <label className="label">Brand *</label>
          <input className="input" placeholder="e.g. Cetaphil"
            {...register('brand', { required: 'Wajib diisi' })} />
          {errors.brand && <p className="text-xs text-red-500 mt-1">{errors.brand.message}</p>}
        </div>
        <div>
          <label className="label">Kategori *</label>
          <select className="input" {...register('category', { required: 'Wajib diisi' })}>
            <option value="">Pilih kategori</option>
            {PRODUCT_CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          {errors.category && <p className="text-xs text-red-500 mt-1">{errors.category.message}</p>}
        </div>
        <div>
          <label className="label">Tanggal Beli</label>
          <input type="date" className="input" {...register('purchaseDate')} />
        </div>
        <div>
          <label className="label">Tanggal Expired</label>
          <input type="date" className="input" {...register('expiredDate')} />
        </div>
        <div className="col-span-2">
          <label className="label">Catatan</label>
          <textarea className="input resize-none" rows={3} placeholder="Kesan, cara pakai, dll..."
            {...register('notes')} />
        </div>
      </div>
      <div className="flex gap-3 pt-2">
        <button type="button" onClick={onClose} className="btn-secondary flex-1">Batal</button>
        <button type="submit" className="btn-primary flex-1">Simpan Produk</button>
      </div>
    </form>
  )
}

export default function ProductsPage() {
  const { products, addProduct, updateProduct, deleteProduct } = useApp()
  const toast = useToast()

  const [search,       setSearch]       = useState('')
  const [filterCat,    setFilterCat]    = useState('Semua')
  const [modalOpen,    setModalOpen]    = useState(false)
  const [editTarget,   setEditTarget]   = useState(null)
  const [deleteTarget, setDeleteTarget] = useState(null)

  const filtered = useMemo(() => {
    let res = [...products]
    if (search)               res = res.filter(p => `${p.name} ${p.brand}`.toLowerCase().includes(search.toLowerCase()))
    if (filterCat !== 'Semua') res = res.filter(p => p.category === filterCat)
    return res.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  }, [products, search, filterCat])

  function handleAdd(data) {
    addProduct({ ...data, id: generateId(), createdAt: new Date().toISOString() })
    setModalOpen(false)
    toast('Produk berhasil ditambahkan!', 'success')
  }

  function handleEdit(data) {
    updateProduct(editTarget.id, data)
    setEditTarget(null)
    toast('Produk berhasil diperbarui!', 'success')
  }

  function handleDelete() {
    deleteProduct(deleteTarget.id, deleteTarget.name)
    toast('Produk dihapus.', 'info')
  }

  // Cek apakah produk sudah expired
  function isExpired(dateStr) {
    if (!dateStr) return false
    return new Date(dateStr) < new Date()
  }

  return (
    <div className="p-6 space-y-6 animate-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="page-title">Produk Skincare</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">{products.length} produk tersimpan</p>
        </div>
        <button onClick={() => setModalOpen(true)} className="btn-primary flex items-center gap-2">
          <Plus size={16} />
          <span className="hidden sm:inline">Tambah Produk</span>
        </button>
      </div>

      {/* Filter dan Search */}
      <div className="card p-4 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            className="input pl-9"
            placeholder="Cari produk atau brand..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter size={15} className="text-gray-400 shrink-0" />
          <select
            className="input w-auto min-w-[130px]"
            value={filterCat}
            onChange={e => setFilterCat(e.target.value)}
          >
            <option value="Semua">Semua</option>
            {PRODUCT_CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </div>
      </div>

      {/* Product list */}
      {filtered.length === 0 ? (
        <EmptyState
          icon={Package}
          title="Belum ada produk"
          description="Mulai tambahkan produk skincare kamu untuk melacak koleksi."
          action={
            <button onClick={() => setModalOpen(true)} className="btn-primary">
              Tambah Produk Pertama
            </button>
          }
        />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map(product => {
            const expired = isExpired(product.expiredDate)
            return (
              <div key={product.id} className={`card p-4 hover:shadow-float transition-shadow ${expired ? 'border-red-200 dark:border-red-800/40' : ''}`}>
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-gray-900 dark:text-white text-sm leading-snug">{product.name}</h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{product.brand}</p>
                  </div>
                  <div className="flex gap-1.5 shrink-0">
                    <button
                      onClick={() => setEditTarget(product)}
                      className="p-1.5 rounded-lg hover:bg-pink-50 dark:hover:bg-gray-700 text-gray-400 hover:text-pink-500 transition-colors"
                    >
                      <Edit2 size={14} />
                    </button>
                    <button
                      onClick={() => setDeleteTarget(product)}
                      className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-gray-400 hover:text-red-500 transition-colors"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-3">
                  <span className={`badge ${CATEGORY_COLORS[product.category] || 'bg-gray-100 text-gray-600'}`}>
                    {product.category}
                  </span>
                  {expired && (
                    <span className="badge bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400">Expired</span>
                  )}
                </div>

                <div className="space-y-1 text-xs text-gray-500 dark:text-gray-400">
                  {product.purchaseDate && (
                    <p>Beli: {formatDate(product.purchaseDate)}</p>
                  )}
                  {product.expiredDate && (
                    <p className={expired ? 'text-red-500' : ''}>
                      Expired: {formatDate(product.expiredDate)}
                    </p>
                  )}
                </div>

                {product.notes && (
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 border-t border-pink-50 dark:border-gray-700 pt-2 line-clamp-2">
                    {product.notes}
                  </p>
                )}
              </div>
            )
          })}
        </div>
      )}

      {/* Modal Tambah */}
      <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title="Tambah Produk Baru">
        <ProductForm onSubmit={handleAdd} onClose={() => setModalOpen(false)} />
      </Modal>

      {/* Modal Edit */}
      <Modal isOpen={!!editTarget} onClose={() => setEditTarget(null)} title="Edit Produk">
        {editTarget && (
          <ProductForm
            onSubmit={handleEdit}
            defaultValues={editTarget}
            onClose={() => setEditTarget(null)}
          />
        )}
      </Modal>

      {/* Confirm Delete */}
      <ConfirmDialog
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleDelete}
        title="Hapus Produk"
        message={`Yakin hapus "${deleteTarget?.name}"? Tindakan ini tidak bisa dibatalkan.`}
      />
    </div>
  )
}
