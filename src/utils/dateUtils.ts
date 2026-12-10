
export type DeadlineStatus =
  | 'none'
  | 'normal'
  | 'due-soon'
  | 'due-today'
  | 'overdue'

const MS_PER_DAY = 24 * 60 * 60 * 1000

export const DEADLINE_WARNING_DAYS = 3

export function getDaysUntilDeadline(
  deadline: string,
  now: Date = new Date()
): number {
  const today = Date.UTC(
    now.getFullYear(),
    now.getMonth(),
    now.getDate()
  )

  const deadlineDate = new Date(
    `${deadline}T00:00:00Z`
  ).getTime()

  return (deadlineDate - today) / MS_PER_DAY
}

export function getDeadlineStatus(
  deadline?: string,
  now: Date = new Date()
): DeadlineStatus {
  if (!deadline) {
    return 'none'
  }

  const days = getDaysUntilDeadline(deadline, now)

  if (!Number.isFinite(days)) {
    return 'none'
  }

  if (days < 0) {
    return 'overdue'
  }

  if (days === 0) {
    return 'due-today'
  }

  if (days <= DEADLINE_WARNING_DAYS) {
    return 'due-soon'
  }

  return 'normal'
}

export function formatDeadline(
  deadline: string
): string {
  const date = new Date(`${deadline}T00:00:00Z`)

  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date)
}
