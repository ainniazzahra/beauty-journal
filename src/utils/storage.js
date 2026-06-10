// Kunci konsisten untuk semua data localStorage
export const KEYS = {
  PRODUCTS:  'bj_products',
  JOURNALS:  'bj_journals',
  ROUTINES:  'bj_routines',
  HISTORY:   'bj_history',
  SETTINGS:  'bj_settings',
}

/**
 * Simpan data ke localStorage dengan key tertentu
 */
export function saveData(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data))
  } catch (e) {
    console.error('saveData error:', e)
  }
}

/**
 * Ambil data dari localStorage, kembalikan fallback jika tidak ada
 */
export function getData(key, fallback = null) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch (e) {
    console.error('getData error:', e)
    return fallback
  }
}

/**
 * Hapus data dari localStorage berdasarkan key
 */
export function removeData(key) {
  try {
    localStorage.removeItem(key)
  } catch (e) {
    console.error('removeData error:', e)
  }
}

/**
 * Export semua data sebagai JSON file
 */
export function exportAllData() {
  const allData = {}
  Object.entries(KEYS).forEach(([k, v]) => {
    allData[k] = getData(v)
  })
  const blob = new Blob([JSON.stringify(allData, null, 2)], { type: 'application/json' })
  const url  = URL.createObjectURL(blob)
  const a    = document.createElement('a')
  a.href     = url
  a.download = `beauty-journal-backup-${new Date().toISOString().split('T')[0]}.json`
  a.click()
  URL.revokeObjectURL(url)
}

/**
 * Import data dari JSON file
 */
export function importAllData(jsonString) {
  try {
    const data = JSON.parse(jsonString)
    Object.entries(KEYS).forEach(([k, v]) => {
      if (data[k] !== undefined) saveData(v, data[k])
    })
    return true
  } catch (e) {
    console.error('importAllData error:', e)
    return false
  }
}

/**
 * Generate ID unik sederhana
 */
export function generateId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
}

/**
 * Format tanggal ke bahasa Indonesia
 */
export function formatDate(dateStr) {
  if (!dateStr) return '-'
  return new Date(dateStr).toLocaleDateString('id-ID', {
    day: 'numeric', month: 'long', year: 'numeric'
  })
}

/**
 * Format datetime relatif (e.g. "2 jam lalu")
 */
export function timeAgo(dateStr) {
  const diff = Date.now() - new Date(dateStr).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 1)   return 'Baru saja'
  if (mins < 60)  return `${mins} menit lalu`
  const hrs = Math.floor(mins / 60)
  if (hrs < 24)   return `${hrs} jam lalu`
  const days = Math.floor(hrs / 24)
  if (days < 7)   return `${days} hari lalu`
  return formatDate(dateStr)
}
