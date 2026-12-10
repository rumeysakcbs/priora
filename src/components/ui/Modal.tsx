
import { useEffect, useRef, useId } from 'react'
import type { ReactNode } from 'react'
import { X } from 'lucide-react'

interface ModalProps {
  title: string
  children: ReactNode
  onClose: () => void
}

export function Modal({
  title,
  children,
  onClose,
}: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = useId()

  useEffect(() => {
    const dialog = dialogRef.current

    dialog?.showModal()

    const initialFocus = dialog?.querySelector<HTMLElement>(
    '[data-initial-focus="true"]'
)

initialFocus?.focus()

    return () => {
      dialog?.close()
    }
  }, [])

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      className="fixed inset-0 m-auto
                 max-h-[90vh] w-[calc(100%-2rem)]
                 max-w-lg overflow-y-auto
                 rounded-2xl border p-6 shadow-xl
                 backdrop:bg-black/40"
      style={{
        backgroundColor: 'var(--color-surface)',
        borderColor: 'var(--color-border)',
        color: 'var(--color-text-primary)',
      }}
    >
      <div className="mb-6 flex items-center justify-between">
        <h2 id={titleId} className="text-xl font-semibold">
          {title}
        </h2>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close dialog"
          className="rounded-lg p-2 hover:opacity-70"
        >
          <X size={20} aria-hidden="true" />
        </button>
      </div>

      {children}
    </dialog>
  )
}
