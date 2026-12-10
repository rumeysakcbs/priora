
import {
  describe,
  it,
  expect,
  vi,
  beforeEach,
  afterEach,
} from 'vitest'

import {
  render,
  screen,
  cleanup,
} from '@testing-library/react'

import {
  DeadlineIndicator,
} from '../components/tasks/DeadlineIndicator'

describe('DeadlineIndicator', () => {
  beforeEach(() => {
    vi.useFakeTimers()

    vi.setSystemTime(
      new Date(2026, 11, 10, 12, 0, 0)
    )
  })

  afterEach(() => {
    cleanup()
    vi.useRealTimers()
  })

  it('renders nothing without a deadline', () => {
    const { container } = render(
      <DeadlineIndicator />
    )

    expect(container).toBeEmptyDOMElement()
  })

  it('renders a normal future deadline', () => {
    render(
      <DeadlineIndicator
        deadline="2026-12-20"
      />
    )

    expect(
      screen.getByText(/Dec 20, 2026/)
    ).toBeInTheDocument()

    expect(
      screen.queryByText(/Due soon/)
    ).not.toBeInTheDocument()

    expect(
      screen.queryByText(/Overdue/)
    ).not.toBeInTheDocument()
  })

  it('displays a due soon warning', () => {
    render(
      <DeadlineIndicator
        deadline="2026-12-12"
      />
    )

    expect(
      screen.getByText(/Due soon/)
    ).toBeInTheDocument()
  })

  it('displays a warning exactly three days before the deadline', () => {
    render(
      <DeadlineIndicator
        deadline="2026-12-13"
      />
    )

    expect(
      screen.getByText(/Due soon/)
    ).toBeInTheDocument()
  })

  it('does not display a warning four days before the deadline', () => {
    render(
      <DeadlineIndicator
        deadline="2026-12-14"
      />
    )

    expect(
      screen.queryByText(/Due soon/)
    ).not.toBeInTheDocument()
  })

  it('displays a due today warning', () => {
    render(
      <DeadlineIndicator
        deadline="2026-12-10"
      />
    )

    expect(
      screen.getByText(/Due today/)
    ).toBeInTheDocument()
  })

  it('displays an overdue warning', () => {
    render(
      <DeadlineIndicator
        deadline="2026-12-09"
      />
    )

    expect(
      screen.getByText(/Overdue/)
    ).toBeInTheDocument()
  })

  it('handles invalid deadline values safely', () => {
    const { container } = render(
      <DeadlineIndicator
        deadline="invalid-date"
      />
    )

    expect(container).toBeEmptyDOMElement()
  })
})
