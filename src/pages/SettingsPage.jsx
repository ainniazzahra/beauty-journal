import React, { useRef, useState } from 'react'
import {
  Moon, Sun, Download, Upload, Trash2, Settings, AlertTriangle, CheckCircle
} from 'lucide-react'
import { useApp } from '../context/AppContext'
import { useToast } from '../components/Toast'
import { exportAllData, importAllData } from '../utils/storage'
import ConfirmDialog from '../components/ConfirmDialog'

function ToggleSwitch({ checked, onChange }) {
  return (
    <button
      role="switch" aria-checked={checked}
      onClick={onChange}
      className={`relative w-12 h-6 rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-pink-300
        ${checked ? 'bg-pink-500' : 'bg-gray-200 dark:bg-gray-700'}`}
    >
      <div className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-sm transition-transform duration-200
        ${checked ? 'translate-x-6' : 'translate-x-0'}`}
      />
    </button>
  )
}

function SettingRow({ icon: Icon, label, description, action }) {
  return (
    <div className="flex items-center justify-between gap-4 py-4 border-b border-pink-50 dark:border-gray-700/50 last:border-0">
      <div className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-xl bg-gradient-beauty flex items-center justify-center shrink-0">
          <Icon size={16} className="text-pink-500" />
        </div>
        <div>
          <p className="text-sm font-medium text-gray-800 dark:text-gray-200">{label}</p>
          {description && <p className="text-xs text-gray-500 dark:text-gray-400">{description}</p>}
        </div>
      </div>
      {action}
    </div>
  )
}

export default function SettingsPage() {
  const { settings, updateSettings, resetAllData, products, journals, routines, history } = useApp()
  const toast    = useToast()
  const fileRef  = useRef(null)
  const [confirmReset, setConfirmReset] = useState(false)

  function handleExport() {
    exportAllData()
    toast('Data berhasil diexport!', 'success')
  }

  function handleImportClick() {
    fileRef.current?.click()
  }

  function handleImportFile(e) {
    const file = e.target.files[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => {
      const ok = importAllData(ev.target.result)
      if (ok) {
        toast('Data berhasil diimport! Refresh halaman untuk melihat perubahan.', 'success')
        setTimeout(() => window.location.reload(), 1500)
      } else {
        toast('Format file tidak valid!', 'error')
      }
    }
    reader.readAsText(file)
    e.target.value = ''
  }

  function handleReset() {
    resetAllData()
    toast('Semua data berhasil direset.', 'info')
  }

  const totalData = products.length + journals.length + Object.keys(routines).length + history.length

  return (
    <div className="p-6 space-y-6 animate-in">
      <div>
        <h1 className="page-title">Pengaturan</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">Kelola preferensi aplikasimu</p>
      </div>

      {/* Tampilan */}
      <div className="card p-5">
        <h2 className="font-semibold text-gray-800 dark:text-white mb-1 text-sm">Tampilan</h2>
        <p className="text-xs text-gray-400 dark:text-gray-500 mb-4">Sesuaikan tema aplikasi</p>
        <SettingRow
          icon={settings.darkMode ? Moon : Sun}
          label="Mode Gelap"
          description="Aktifkan tampilan dark mode"
          action={
            <ToggleSwitch
              checked={settings.darkMode}
              onChange={() => updateSettings({ darkMode: !settings.darkMode })}
            />
          }
        />
      </div>

      {/* Data */}
      <div className="card p-5">
        <h2 className="font-semibold text-gray-800 dark:text-white mb-1 text-sm">Manajemen Data</h2>
        <p className="text-xs text-gray-400 dark:text-gray-500 mb-4">
          {totalData} item tersimpan di perangkat ini
        </p>

        <SettingRow
          icon={Download}
          label="Export Data"
          description="Unduh semua data sebagai file JSON"
          action={
            <button onClick={handleExport} className="btn-secondary text-xs px-3 py-1.5">
              Export
            </button>
          }
        />
        <SettingRow
          icon={Upload}
          label="Import Data"
          description="Pulihkan data dari file backup JSON"
          action={
            <>
              <button onClick={handleImportClick} className="btn-secondary text-xs px-3 py-1.5">
                Import
              </button>
              <input ref={fileRef} type="file" accept=".json" className="hidden" onChange={handleImportFile} />
            </>
          }
        />
        <SettingRow
          icon={Trash2}
          label="Reset Semua Data"
          description="Hapus semua data secara permanen"
          action={
            <button onClick={() => setConfirmReset(true)} className="btn-danger text-xs px-3 py-1.5">
              Reset
            </button>
          }
        />
      </div>

      {/* Info */}
      <div className="card p-5">
        <h2 className="font-semibold text-gray-800 dark:text-white mb-4 text-sm">Tentang Aplikasi</h2>
        <div className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
          <div className="flex justify-between">
            <span>Versi</span>
            <span className="font-medium text-gray-800 dark:text-gray-200">1.0.0</span>
          </div>
          <div className="flex justify-between">
            <span>Total Produk</span>
            <span className="font-medium text-pink-500">{products.length}</span>
          </div>
          <div className="flex justify-between">
            <span>Total Jurnal</span>
            <span className="font-medium text-lavender-500">{journals.length}</span>
          </div>
          <div className="flex justify-between">
            <span>Hari Berutinitas</span>
            <span className="font-medium text-green-500">{Object.keys(routines).length}</span>
          </div>
          <div className="flex justify-between">
            <span>Penyimpanan</span>
            <span className="font-medium text-gray-800 dark:text-gray-200">Local Storage</span>
          </div>
        </div>
      </div>

      <ConfirmDialog
        isOpen={confirmReset}
        onClose={() => setConfirmReset(false)}
        onConfirm={handleReset}
        title="Reset Semua Data"
        message="Tindakan ini akan menghapus SEMUA data secara permanen dan tidak bisa dibatalkan. Pastikan sudah export backup dulu."
      />
    </div>
  )
}
