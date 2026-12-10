
import {
  describe,
  it,
  expect,
  vi,
  afterEach,
} from 'vitest'

import {
  renderHook,
  act,
} from '@testing-library/react'

import { useTasks } from '../hooks/useTasks'

import {
  TASK_STORAGE_KEY,
  TASK_BACKUP_KEY,
} from '../services/taskStorage'

const taskInput = {
  title: 'Storage Error Test',
  description: 'Testing persistence failure.',
  isImportant: true,
  isUrgent: false,
}

function simulateSaveFailure() {
  const originalSetItem = Storage.prototype.setItem

  return vi
    .spyOn(Storage.prototype, 'setItem')
    .mockImplementation(function (
      this: Storage,
      key: string,
      value: string
    ) {
      if (key === TASK_STORAGE_KEY) {
        throw new DOMException(
          'Storage quota exceeded',
          'QuotaExceededError'
        )
      }

      originalSetItem.call(this, key, value)
    })
}

afterEach(() => {
  vi.restoreAllMocks()
  localStorage.clear()
})

describe('Storage Error Integration', () => {
  it('starts without a storage error', () => {
    const { result } = renderHook(() => useTasks())

    expect(result.current.storageError).toBeNull()
  })

  it('reports a storage save failure', () => {
    const { result } = renderHook(() => useTasks())

    simulateSaveFailure()

    act(() => {
      result.current.addTask(taskInput)
    })

    expect(result.current.storageError).toBe(
      'save_failed'
    )
  })

  it('preserves tasks in memory when saving fails', () => {
    const { result } = renderHook(() => useTasks())

    simulateSaveFailure()

    act(() => {
      result.current.addTask(taskInput)
    })

    expect(result.current.tasks).toHaveLength(1)

    expect(result.current.tasks[0].title).toBe(
      taskInput.title
    )
  })

  it('preserves the error when retry fails', () => {
    const { result } = renderHook(() => useTasks())

    simulateSaveFailure()

    act(() => {
      result.current.addTask(taskInput)
    })

    act(() => {
      expect(result.current.retrySave()).toBe(false)
    })

    expect(result.current.storageError).toBe(
      'save_failed'
    )

    expect(result.current.tasks).toHaveLength(1)
  })

  it('clears the error after a successful retry', () => {
    const { result } = renderHook(() => useTasks())

    const saveFailure = simulateSaveFailure()

    act(() => {
      result.current.addTask(taskInput)
    })

    saveFailure.mockRestore()

    act(() => {
      expect(result.current.retrySave()).toBe(true)
    })

    expect(result.current.storageError).toBeNull()
  })

  it('persists tasks after a successful retry', () => {
    const { result, unmount } = renderHook(
      () => useTasks()
    )

    const saveFailure = simulateSaveFailure()

    act(() => {
      result.current.addTask(taskInput)
    })

    saveFailure.mockRestore()

    act(() => {
      result.current.retrySave()
    })

    unmount()

    const restored = renderHook(() => useTasks())

    expect(restored.result.current.tasks).toHaveLength(1)

    expect(
      restored.result.current.tasks[0].title
    ).toBe(taskInput.title)
  })

  it('recovers automatically after a later successful save', () => {
    const { result } = renderHook(() => useTasks())

    const saveFailure = simulateSaveFailure()

    act(() => {
      result.current.addTask(taskInput)
    })

    saveFailure.mockRestore()

    act(() => {
      result.current.addTask({
        ...taskInput,
        title: 'Second task',
      })
    })

    expect(result.current.storageError).toBeNull()
    expect(result.current.tasks).toHaveLength(2)

    const stored = JSON.parse(
      localStorage.getItem(TASK_STORAGE_KEY) ?? '[]'
    )

    expect(stored).toHaveLength(2)
  })

  it('protects corrupted data when backup fails', () => {
    const corruptedData = '{invalid-json'

    localStorage.setItem(
      TASK_STORAGE_KEY,
      corruptedData
    )

    const { result } = renderHook(() => useTasks())

    const originalSetItem = Storage.prototype.setItem

    vi.spyOn(
      Storage.prototype,
      'setItem'
    ).mockImplementation(function (
      this: Storage,
      key: string,
      value: string
    ) {
      if (key === TASK_BACKUP_KEY) {
        throw new Error('Backup failed')
      }

      originalSetItem.call(this, key, value)
    })

    act(() => {
      result.current.addTask(taskInput)
    })

    expect(result.current.storageError).toBe(
      'backup_failed'
    )

    expect(
      localStorage.getItem(TASK_STORAGE_KEY)
    ).toBe(corruptedData)

    expect(result.current.tasks).toHaveLength(1)
  })
})
