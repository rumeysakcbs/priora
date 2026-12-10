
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

import {
  useUndoTimeout,
} from '../hooks/useUndoTimeout'

import {
  UNDO_TIMEOUT_MS,
} from '../constants/timing'

import type { Task } from '../interfaces/task'

const timestamp = '2026-12-10T10:00:00.000Z'

const sampleTask: Task = {
  id: 'task-001',
  title: 'Prepare report',
  position: 'q2',
  isImportant: true,
  isUrgent: false,
  isCompleted: false,
  createdAt: timestamp,
  updatedAt: timestamp,
}

describe('useUndoTimeout', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    cleanup()
    vi.clearAllTimers()
    vi.useRealTimers()
  })

  it('does not start a timer without a deleted task', () => {
    const onExpire = vi.fn()

    renderHook(() =>
      useUndoTimeout(null, onExpire)
    )

    act(() => {
      vi.advanceTimersByTime(
        UNDO_TIMEOUT_MS
      )
    })

    expect(onExpire).not.toHaveBeenCalled()
  })

  it('expires after the configured timeout', () => {
    const onExpire = vi.fn()

    renderHook(() =>
      useUndoTimeout(sampleTask, onExpire)
    )

    act(() => {
      vi.advanceTimersByTime(
        UNDO_TIMEOUT_MS
      )
    })

    expect(onExpire).toHaveBeenCalledTimes(1)
  })

  it('does not expire before the timeout', () => {
    const onExpire = vi.fn()

    renderHook(() =>
      useUndoTimeout(sampleTask, onExpire)
    )

    act(() => {
      vi.advanceTimersByTime(
        UNDO_TIMEOUT_MS - 1
      )
    })

    expect(onExpire).not.toHaveBeenCalled()
  })

  it('cancels the timer when deletion is undone', () => {
    const onExpire = vi.fn()

    const { rerender } = renderHook(
      ({ task }: { task: Task | null }) =>
        useUndoTimeout(task, onExpire),
      {
        initialProps: {
          task: sampleTask,
        } as { task: Task | null },
      }
    )

    act(() => {
      vi.advanceTimersByTime(3000)
    })

    rerender({ task: null })

    act(() => {
      vi.advanceTimersByTime(
        UNDO_TIMEOUT_MS
      )
    })

    expect(onExpire).not.toHaveBeenCalled()
  })

  it('restarts the timer for another deleted task', () => {
    const onExpire = vi.fn()

    const secondTask: Task = {
      ...sampleTask,
      id: 'task-002',
    }

    const { rerender } = renderHook(
      ({ task }) =>
        useUndoTimeout(task, onExpire),
      {
        initialProps: {
          task: sampleTask,
        },
      }
    )

    act(() => {
      vi.advanceTimersByTime(4000)
    })

    rerender({ task: secondTask })

    act(() => {
      vi.advanceTimersByTime(4000)
    })

    expect(onExpire).not.toHaveBeenCalled()

    act(() => {
      vi.advanceTimersByTime(4000)
    })

    expect(onExpire).toHaveBeenCalledTimes(1)
  })

  it('cleans up the timer when unmounted', () => {
    const onExpire = vi.fn()

    const { unmount } = renderHook(() =>
      useUndoTimeout(sampleTask, onExpire)
    )

    unmount()

    act(() => {
      vi.advanceTimersByTime(
        UNDO_TIMEOUT_MS
      )
    })

    expect(onExpire).not.toHaveBeenCalled()
    expect(vi.getTimerCount()).toBe(0)
  })
})
