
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

import { useTasks } from '../hooks/useTasks'

import {
  loadStoredTasks,
} from '../services/taskStorage'

import {
  UNDO_TIMEOUT_MS,
} from '../constants/timing'

const taskInput = {
  title: 'Prepare report',
  isImportant: false,
  isUrgent: false,
}

function setupTask() {
  const hook = renderHook(() => useTasks())

  act(() => {
    hook.result.current.addTask(taskInput)
  })

  return {
    ...hook,
    taskId: hook.result.current.tasks[0]!.id,
  }
}

describe('Undo Timeout Integration', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    localStorage.clear()
  })

  afterEach(() => {
    cleanup()
    vi.clearAllTimers()
    vi.useRealTimers()
    localStorage.clear()
  })

  it('clears deleted task state after timeout', () => {
    const { result, taskId } = setupTask()

    act(() => {
      result.current.deleteTask(taskId)
    })

    expect(
      result.current.lastDeletedTask
    ).not.toBeNull()

    act(() => {
      vi.advanceTimersByTime(
        UNDO_TIMEOUT_MS
      )
    })

    expect(
      result.current.lastDeletedTask
    ).toBeNull()
  })

  it('restores a task before timeout', () => {
    const { result, taskId } = setupTask()

    act(() => {
      result.current.deleteTask(taskId)
    })

    act(() => {
      vi.advanceTimersByTime(4000)
    })

    act(() => {
      result.current.undoDelete()
    })

    expect(result.current.tasks).toHaveLength(1)

    expect(
      result.current.lastDeletedTask
    ).toBeNull()
  })

  it('cannot restore a task after timeout', () => {
    const { result, taskId } = setupTask()

    act(() => {
      result.current.deleteTask(taskId)
    })

    act(() => {
      vi.advanceTimersByTime(
        UNDO_TIMEOUT_MS
      )
    })

    act(() => {
      result.current.undoDelete()
    })

    expect(result.current.tasks).toEqual([])
  })

  it('keeps expired deletions removed from storage', () => {
    const { result, taskId } = setupTask()

    act(() => {
      result.current.deleteTask(taskId)
    })

    act(() => {
      vi.advanceTimersByTime(
        UNDO_TIMEOUT_MS
      )
    })

    expect(loadStoredTasks()).toEqual([])
  })

  it('does not reset the timer after an unrelated task change', () => {
    const { result, taskId } = setupTask()

    act(() => {
      result.current.deleteTask(taskId)
    })

    act(() => {
      vi.advanceTimersByTime(4000)
    })

    act(() => {
      result.current.addTask({
        ...taskInput,
        title: 'Another task',
      })
    })

    act(() => {
      vi.advanceTimersByTime(4000)
    })

    expect(
      result.current.lastDeletedTask
    ).toBeNull()

    expect(result.current.tasks).toHaveLength(1)
  })

  it('restarts the timeout after a second deletion', () => {
    const { result, taskId } = setupTask()

    act(() => {
      result.current.addTask({
        ...taskInput,
        title: 'Second task',
      })
    })

    const secondId =
      result.current.tasks[1]!.id

    act(() => {
      result.current.deleteTask(taskId)
    })

    act(() => {
      vi.advanceTimersByTime(4000)
    })

    act(() => {
      result.current.deleteTask(secondId)
    })

    act(() => {
      vi.advanceTimersByTime(4000)
    })

    expect(
      result.current.lastDeletedTask?.id
    ).toBe(secondId)

    act(() => {
      vi.advanceTimersByTime(4000)
    })

    expect(
      result.current.lastDeletedTask
    ).toBeNull()
  })
})
