import React, { createContext, useContext, useState, useCallback } from 'react'
import { CheckCircle, XCircle, Info, X } from 'lucide-react'

const ToastContext = createContext(null)

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const toast = useCallback((message, type = 'success') => {
    const id = Date.now()
    setToasts(prev => [...prev, { id, message, type }])
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3500)
  }, [])

  const remove = (id) => setToasts(prev => prev.filter(t => t.id !== id))

  return (
    <ToastContext.Provider value={toast}>
      {children}
      <div className="fixed top-4 right-4 z-[100] flex flex-col gap-2 w-80">
        {toasts.map(({ id, message, type }) => {
          const icons = { success: CheckCircle, error: XCircle, info: Info }
          const colors = {
            success: 'border-green-200 bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-300',
            error:   'border-red-200 bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-300',
            info:    'border-pink-200 bg-pink-50 dark:bg-pink-900/30 text-pink-700 dark:text-pink-300',
          }
          const Icon = icons[type] || icons.info
          return (
            <div key={id} className={`flex items-start gap-3 px-4 py-3 rounded-xl border shadow-card animate-slide-up ${colors[type] || colors.info}`}>
              <Icon size={16} className="mt-0.5 shrink-0" />
              <p className="text-sm font-medium flex-1">{message}</p>
              <button onClick={() => remove(id)} className="shrink-0 opacity-60 hover:opacity-100">
                <X size={14} />
              </button>
            </div>
          )
        })}
      </div>
    </ToastContext.Provider>
  )
}

export function useToast() {
  return useContext(ToastContext)
}
