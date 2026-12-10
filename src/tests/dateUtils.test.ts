
import { describe, it, expect } from 'vitest'

import {
  getDaysUntilDeadline,
  getDeadlineStatus,
  formatDeadline,
} from '../utils/dateUtils'

const today = new Date(2026, 11, 10, 12)

describe('Deadline Utilities', () => {
  it('returns none when no deadline exists', () => {
    expect(
      getDeadlineStatus(undefined, today)
    ).toBe('none')
  })

  it('returns normal when more than 3 days remain', () => {
    expect(
      getDeadlineStatus('2026-12-14', today)
    ).toBe('normal')
  })

  it('returns due-soon exactly 3 days before deadline', () => {
    expect(
      getDeadlineStatus('2026-12-13', today)
    ).toBe('due-soon')
  })

  it('returns due-today on the deadline date', () => {
    expect(
      getDeadlineStatus('2026-12-10', today)
    ).toBe('due-today')
  })

  it('returns overdue for a past deadline', () => {
    expect(
      getDeadlineStatus('2026-12-09', today)
    ).toBe('overdue')
  })

  it('calculates the remaining calendar days', () => {
    expect(
      getDaysUntilDeadline('2026-12-15', today)
    ).toBe(5)
  })

  it('formats a deadline in English', () => {
    expect(
      formatDeadline('2026-12-15')
    ).toBe('Dec 15, 2026')
  })
})
