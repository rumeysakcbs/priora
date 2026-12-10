
import {
  AlertTriangle,
  RefreshCw,
} from 'lucide-react'

import type {
  StorageError,
} from '../../interfaces/storage'

interface StorageErrorBannerProps {
  error: Exclude<StorageError, null>
  onRetry: () => void
}

export function StorageErrorBanner({
  error,
  onRetry,
}: StorageErrorBannerProps) {
  const description =
    error === 'backup_failed'
      ? 'Existing browser data could not be backed up safely. Your latest changes have not been saved.'
      : 'Your changes could not be saved to this browser. Please try again before refreshing the page.'

  return (
    <div
      className="flex flex-col gap-3
                 rounded-xl border p-4
                 sm:flex-row sm:items-center"
      style={{
        backgroundColor: 'var(--color-surface)',
        borderColor: 'var(--color-danger)',
      }}
    >
      <div role="alert" className="flex flex-1 items-start gap-3">
        <AlertTriangle
          size={22}
          aria-hidden="true"
          className="shrink-0"
          style={{
            color: 'var(--color-danger)',
          }}
        />

        <div className="min-w-0 space-y-1">
          <h2
            className="text-sm font-semibold"
            style={{
              color: 'var(--color-danger)',
            }}
          >
            Unable to save your tasks
          </h2>

          <p
            className="text-sm"
            style={{
              color: 'var(--color-text-secondary)',
            }}
          >
            {description}
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={onRetry}
        className="flex min-h-10 shrink-0
                   items-center justify-center gap-2
                   rounded-lg border px-4 py-2
                   text-sm font-medium
                   transition-opacity hover:opacity-70"
        style={{
          color: 'var(--color-danger)',
          borderColor: 'var(--color-danger)',
        }}
      >
        <RefreshCw
          size={16}
          aria-hidden="true"
        />

        Retry
      </button>
    </div>
  )
}
