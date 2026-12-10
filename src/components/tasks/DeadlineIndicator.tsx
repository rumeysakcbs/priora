
import { CalendarDays } from 'lucide-react'

import {
  formatDeadline,
  getDeadlineStatus,
} from '../../utils/dateUtils'

interface DeadlineIndicatorProps {
  deadline?: string
}

export function DeadlineIndicator({
  deadline,
}: DeadlineIndicatorProps) {
  if (!deadline) {
    return null
  }

  const status = getDeadlineStatus(deadline)

  if (status === 'none') {
    return null
  }

  const color =
    status === 'overdue'
      ? 'var(--color-danger)'
      : status === 'due-soon' ||
          status === 'due-today'
        ? 'var(--color-warning)'
        : 'var(--color-text-secondary)'

  const statusText =
    status === 'overdue'
      ? 'Overdue'
      : status === 'due-today'
        ? 'Due today'
        : status === 'due-soon'
          ? 'Due soon'
          : null

  return (
    <div
      className="flex flex-wrap
                 items-center gap-1 text-xs"
      style={{ color }}
    >
      <CalendarDays
        size={14}
        aria-hidden="true"
      />

      <time dateTime={deadline}>
        {formatDeadline(deadline)}
      </time>

      {statusText && (
        <span>· {statusText}</span>
      )}
    </div>
  )
}
