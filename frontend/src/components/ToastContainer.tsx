import React from 'react'
import { useToastStore, ToastType } from '../stores/toastStore'
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react'

export default function ToastContainer() {
  const { toasts, removeToast } = useToastStore()

  const icons: Record<ToastType, any> = {
    success: CheckCircle2,
    error: AlertCircle,
    info: Info,
    warning: AlertCircle,
  }

  const colors: Record<ToastType, string> = {
    success: 'bg-green-50 border-green-200 text-green-800 shadow-green-100',
    error: 'bg-red-50 border-red-200 text-red-800 shadow-red-100',
    info: 'bg-blue-50 border-blue-200 text-blue-800 shadow-blue-100',
    warning: 'bg-amber-50 border-amber-200 text-amber-800 shadow-amber-100',
  }

  const iconColors: Record<ToastType, string> = {
    success: 'text-green-500',
    error: 'text-red-500',
    info: 'text-blue-500',
    warning: 'text-amber-500',
  }

  return (
    <div className="fixed top-6 right-6 z-50 flex flex-col gap-3 max-w-sm w-full">
      {toasts.map((toast) => {
        const Icon = icons[toast.type]
        return (
          <div
            key={toast.id}
            className={`flex items-center gap-3 p-4 rounded-xl border shadow-lg transition-all duration-300 animate-slide-up bg-white ${colors[toast.type]}`}
          >
            <Icon className={`w-5 h-5 shrink-0 ${iconColors[toast.type]}`} />
            <p className="text-xs font-semibold flex-1 leading-normal">{toast.message}</p>
            <button
              onClick={() => removeToast(toast.id)}
              className="text-surface-400 hover:text-surface-600 focus:outline-none shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )
      })}
    </div>
  )
}
