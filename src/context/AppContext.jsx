import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { getData, saveData, KEYS } from '../utils/storage'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [products,  setProductsState]  = useState([])
  const [journals,  setJournalsState]  = useState([])
  const [routines,  setRoutinesState]  = useState({})
  const [history,   setHistoryState]   = useState([])
  const [settings,  setSettingsState]  = useState({ darkMode: false })
  const [loading,   setLoading]        = useState(true)

  // Load semua data dari localStorage waktu pertama mount
  useEffect(() => {
    setProductsState(getData(KEYS.PRODUCTS, []))
    setJournalsState(getData(KEYS.JOURNALS, []))
    setRoutinesState(getData(KEYS.ROUTINES, {}))
    setHistoryState(getData(KEYS.HISTORY,  []))
    setSettingsState(getData(KEYS.SETTINGS, { darkMode: false }))
    setLoading(false)
  }, [])

  // Dark mode toggle
  useEffect(() => {
    if (settings.darkMode) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [settings.darkMode])

  // Helper: tambah entry history
  const addHistory = useCallback((type, description) => {
    setHistoryState(prev => {
      const entry = { id: `${Date.now()}`, type, description, createdAt: new Date().toISOString() }
      const updated = [entry, ...prev].slice(0, 200) // batas 200 entry
      saveData(KEYS.HISTORY, updated)
      return updated
    })
  }, [])

  // === PRODUCTS ===
  const setProducts = useCallback((data) => {
    setProductsState(data)
    saveData(KEYS.PRODUCTS, data)
  }, [])

  const addProduct = useCallback((product) => {
    setProductsState(prev => {
      const updated = [product, ...prev]
      saveData(KEYS.PRODUCTS, updated)
      return updated
    })
    addHistory('product_add', `Menambah produk: ${product.name}`)
  }, [addHistory])

  const updateProduct = useCallback((id, data) => {
    setProductsState(prev => {
      const updated = prev.map(p => p.id === id ? { ...p, ...data } : p)
      saveData(KEYS.PRODUCTS, updated)
      return updated
    })
    addHistory('product_edit', `Mengedit produk: ${data.name}`)
  }, [addHistory])

  const deleteProduct = useCallback((id, name) => {
    setProductsState(prev => {
      const updated = prev.filter(p => p.id !== id)
      saveData(KEYS.PRODUCTS, updated)
      return updated
    })
    addHistory('product_delete', `Menghapus produk: ${name}`)
  }, [addHistory])

  // === JOURNALS ===
  const addJournal = useCallback((journal) => {
    setJournalsState(prev => {
      const updated = [journal, ...prev]
      saveData(KEYS.JOURNALS, updated)
      return updated
    })
    addHistory('journal_add', `Mencatat kondisi kulit: ${journal.condition}`)
  }, [addHistory])

  const updateJournal = useCallback((id, data) => {
    setJournalsState(prev => {
      const updated = prev.map(j => j.id === id ? { ...j, ...data } : j)
      saveData(KEYS.JOURNALS, updated)
      return updated
    })
    addHistory('journal_edit', `Mengedit catatan jurnal tanggal ${data.date}`)
  }, [addHistory])

  const deleteJournal = useCallback((id) => {
    setJournalsState(prev => {
      const updated = prev.filter(j => j.id !== id)
      saveData(KEYS.JOURNALS, updated)
      return updated
    })
    addHistory('journal_delete', `Menghapus catatan jurnal`)
  }, [addHistory])

  // === ROUTINES ===
  const updateRoutine = useCallback((dateKey, routineData) => {
    setRoutinesState(prev => {
      const updated = { ...prev, [dateKey]: routineData }
      saveData(KEYS.ROUTINES, updated)
      return updated
    })
    addHistory('routine_done', `Menyelesaikan rutinitas skincare`)
  }, [addHistory])

  // === SETTINGS ===
  const updateSettings = useCallback((data) => {
    setSettingsState(prev => {
      const updated = { ...prev, ...data }
      saveData(KEYS.SETTINGS, updated)
      return updated
    })
  }, [])

  const resetAllData = useCallback(() => {
    setProductsState([])
    setJournalsState([])
    setRoutinesState({})
    setHistoryState([])
    setSettingsState({ darkMode: false })
    Object.values(KEYS).forEach(k => localStorage.removeItem(k))
  }, [])

  return (
    <AppContext.Provider value={{
      products, addProduct, updateProduct, deleteProduct, setProducts,
      journals, addJournal, updateJournal, deleteJournal,
      routines, updateRoutine,
      history,
      settings, updateSettings, resetAllData,
      loading,
    }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
