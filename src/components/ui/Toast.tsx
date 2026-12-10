
import { CheckCircle2, X } from 'lucide-react'

interface ToastProps {
  message: string
  onClose: () => void
}

export function Toast({
  message,
  onClose,
}: ToastProps) {
  return (
    <div
      role="status"
      className="flex items-center gap-3
                 rounded-xl border p-4 shadow-lg"
      style={{
        backgroundColor: 'var(--color-surface)',
        borderColor: 'var(--color-border)',
      }}
    >
      <CheckCircle2
        size={20}
        aria-hidden="true"
        className="shrink-0"
        style={{
          color: 'var(--color-success)',
        }}
      />

      <p className="flex-1 text-sm">
        {message}
      </p>

      <button
        type="button"
        onClick={onClose}
        aria-label="Dismiss notification"
        className="shrink-0 rounded-md p-1
                   hover:opacity-70"
        style={{
          color: 'var(--color-text-secondary)',
        }}
      >
        <X size={16} aria-hidden="true" />
      </button>
    </div>
  )
}
