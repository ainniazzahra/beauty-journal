import { KEYS, saveData, getData, generateId } from '../utils/storage'

export const SKIN_CONDITIONS = ['Normal', 'Kering', 'Berminyak', 'Kombinasi', 'Sensitif', 'Berjerawat']
export const PRODUCT_CATEGORIES = ['Cleanser', 'Toner', 'Serum', 'Moisturizer', 'Sunscreen', 'Mask', 'Eye Cream', 'Exfoliator', 'Treatment', 'Oil', 'Lainnya']
export const MOOD_OPTIONS = ['Senang', 'Biasa', 'Lelah', 'Stres', 'Sedih', 'Bersemangat']

const SEED_PRODUCTS = [
  { id: generateId(), name: 'Cetaphil Gentle Skin Cleanser', brand: 'Cetaphil', category: 'Cleanser', purchaseDate: '2024-01-15', expiredDate: '2026-01-15', notes: 'Cocok untuk kulit sensitif', createdAt: new Date(Date.now() - 86400000 * 30).toISOString() },
  { id: generateId(), name: 'Some By Mi AHA BHA PHA 30 Days', brand: 'Some By Mi', category: 'Toner', purchaseDate: '2024-02-01', expiredDate: '2026-02-01', notes: 'Bagus untuk jerawat ringan', createdAt: new Date(Date.now() - 86400000 * 20).toISOString() },
  { id: generateId(), name: 'Wardah Lightening Serum', brand: 'Wardah', category: 'Serum', purchaseDate: '2024-03-10', expiredDate: '2025-09-10', notes: 'Fokus pencerah wajah', createdAt: new Date(Date.now() - 86400000 * 15).toISOString() },
  { id: generateId(), name: 'Emina Bright Stuff Moisturizer', brand: 'Emina', category: 'Moisturizer', purchaseDate: '2024-03-20', expiredDate: '2026-03-20', notes: 'Ringan, tidak lengket', createdAt: new Date(Date.now() - 86400000 * 10).toISOString() },
  { id: generateId(), name: 'Biore UV Aqua Rich Sunscreen', brand: 'Biore', category: 'Sunscreen', purchaseDate: '2024-04-01', expiredDate: '2025-10-01', notes: 'SPF 50+, finish matte', createdAt: new Date(Date.now() - 86400000 * 5).toISOString() },
]

const SEED_JOURNALS = [
  { id: generateId(), date: new Date(Date.now() - 86400000 * 6).toISOString().split('T')[0], condition: 'Kombinasi', acneLevel: 2, oilLevel: 3, moistureLevel: 3, mood: 'Senang', notes: 'Kulit lumayan hari ini, jerawat mulai mereda', createdAt: new Date(Date.now() - 86400000 * 6).toISOString() },
  { id: generateId(), date: new Date(Date.now() - 86400000 * 5).toISOString().split('T')[0], condition: 'Berminyak', acneLevel: 3, oilLevel: 4, moistureLevel: 2, mood: 'Stres', notes: 'Kulit berminyak banget, mungkin karena kurang tidur', createdAt: new Date(Date.now() - 86400000 * 5).toISOString() },
  { id: generateId(), date: new Date(Date.now() - 86400000 * 4).toISOString().split('T')[0], condition: 'Normal', acneLevel: 1, oilLevel: 2, moistureLevel: 4, mood: 'Bersemangat', notes: 'Kulit cerah setelah maskeran semalam', createdAt: new Date(Date.now() - 86400000 * 4).toISOString() },
  { id: generateId(), date: new Date(Date.now() - 86400000 * 3).toISOString().split('T')[0], condition: 'Kering', acneLevel: 1, oilLevel: 1, moistureLevel: 2, mood: 'Lelah', notes: 'Udara AC terlalu dingin, kulit jadi kering', createdAt: new Date(Date.now() - 86400000 * 3).toISOString() },
  { id: generateId(), date: new Date(Date.now() - 86400000 * 2).toISOString().split('T')[0], condition: 'Normal', acneLevel: 2, oilLevel: 3, moistureLevel: 3, mood: 'Biasa', notes: 'Hari biasa, mulai konsisten pakai sunscreen', createdAt: new Date(Date.now() - 86400000 * 2).toISOString() },
  { id: generateId(), date: new Date(Date.now() - 86400000).toISOString().split('T')[0], condition: 'Kombinasi', acneLevel: 2, oilLevel: 3, moistureLevel: 3, mood: 'Senang', notes: 'Progress kulit kelihatan lebih baik minggu ini', createdAt: new Date(Date.now() - 86400000).toISOString() },
]

export function initDummyData() {
  // Hanya seed kalau belum ada data sama sekali
  if (!getData(KEYS.PRODUCTS)) saveData(KEYS.PRODUCTS, SEED_PRODUCTS)
  if (!getData(KEYS.JOURNALS)) saveData(KEYS.JOURNALS, SEED_JOURNALS)
  if (!getData(KEYS.ROUTINES)) saveData(KEYS.ROUTINES, {})
  if (!getData(KEYS.HISTORY))  saveData(KEYS.HISTORY, [])
  if (!getData(KEYS.SETTINGS)) saveData(KEYS.SETTINGS, { darkMode: false })
}
