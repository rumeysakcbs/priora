
import {
  describe,
  it,
  expect,
  vi,
  beforeEach,
  afterEach,
} from 'vitest'

import {
  renderHook,
  act,
  cleanup,
} from '@testing-library/react'

import { useToast } from '../hooks/useToast'

describe('useToast Hook', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    cleanup()
    vi.clearAllTimers()
    vi.useRealTimers()
  })

  it('starts without a notification', () => {
    const { result } = renderHook(
      () => useToast()
    )

    expect(result.current.message).toBeNull()
  })

  it('displays a notification', () => {
    const { result } = renderHook(
      () => useToast()
    )

    act(() => {
      result.current.showToast(
        'Task moved to Schedule.'
      )
    })

    expect(result.current.message).toBe(
      'Task moved to Schedule.'
    )
  })

  it('automatically dismisses after three seconds', () => {
    const { result } = renderHook(
      () => useToast()
    )

    act(() => {
      result.current.showToast('Task moved.')
    })

    act(() => {
      vi.advanceTimersByTime(3000)
    })

    expect(result.current.message).toBeNull()
  })

  it('keeps the message visible before timeout', () => {
    const { result } = renderHook(
      () => useToast()
    )

    act(() => {
      result.current.showToast('Task moved.')
    })

    act(() => {
      vi.advanceTimersByTime(2999)
    })

    expect(result.current.message).toBe(
      'Task moved.'
    )
  })

  it('allows manual dismissal', () => {
    const { result } = renderHook(
      () => useToast()
    )

    act(() => {
      result.current.showToast('Task moved.')
    })

    act(() => {
      result.current.dismissToast()
    })

    expect(result.current.message).toBeNull()
  })

  it('resets the timer for a new notification', () => {
    const { result } = renderHook(
      () => useToast()
    )

    act(() => {
      result.current.showToast('First message.')
    })

    act(() => {
      vi.advanceTimersByTime(2000)
    })

    act(() => {
      result.current.showToast('Second message.')
    })

    act(() => {
      vi.advanceTimersByTime(1000)
    })

    expect(result.current.message).toBe(
      'Second message.'
    )

    act(() => {
      vi.advanceTimersByTime(2000)
    })

    expect(result.current.message).toBeNull()
  })

  it('clears its timer when unmounted', () => {
    const { result, unmount } = renderHook(
      () => useToast()
    )

    act(() => {
      result.current.showToast('Task moved.')
    })

    unmount()

    expect(vi.getTimerCount()).toBe(0)
  })
})
