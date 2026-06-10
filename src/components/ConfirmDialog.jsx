import React from 'react'
import { AlertTriangle } from 'lucide-react'
import Modal from './Modal'

export default function ConfirmDialog({ isOpen, onClose, onConfirm, title, message }) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="" size="sm">
      <div className="flex flex-col items-center text-center gap-3 pb-2">
        <div className="w-14 h-14 rounded-2xl bg-red-50 dark:bg-red-900/20 flex items-center justify-center">
          <AlertTriangle size={26} className="text-red-500" />
        </div>
        <h3 className="font-display font-semibold text-lg text-gray-900 dark:text-white">{title}</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400">{message}</p>
      </div>
      <div className="flex gap-3 mt-5">
        <button onClick={onClose}   className="btn-secondary flex-1">Batal</button>
        <button onClick={() => { onConfirm(); onClose() }} className="btn-danger flex-1">Hapus</button>
      </div>
    </Modal>
  )
}
