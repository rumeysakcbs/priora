
import {
  describe,
  it,
  expect,
  beforeEach,
  afterEach,
  vi,
} from 'vitest'

import {
  renderHook,
  act,
  cleanup,
} from '@testing-library/react'

import { useTasks } from '../hooks/useTasks'

import {
  TASK_STORAGE_KEY,
  TASK_BACKUP_KEY,
  loadStoredTasks,
  saveTasks,
} from '../services/taskStorage'

import type { Task } from '../interfaces/task'

const taskInput = {
  title: 'Prepare report',
  description: 'Complete documentation.',
  deadline: '2027-01-15',
  isImportant: false,
  isUrgent: false,
}

function setupTask() {
  const hook = renderHook(() => useTasks())

  act(() => {
    hook.result.current.addTask(taskInput)
  })

  const taskId =
    hook.result.current.tasks[0]!.id

  return {
    ...hook,
    taskId,
  }
}

describe('Automatic Task Persistence', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  afterEach(() => {
    cleanup()
    vi.restoreAllMocks()
    localStorage.clear()
  })

  it('does not write an empty state on initial mount', () => {
    renderHook(() => useTasks())

    expect(
      localStorage.getItem(TASK_STORAGE_KEY)
    ).toBeNull()
  })

  it('automatically saves newly created tasks', () => {
    const { result } = setupTask()

    expect(loadStoredTasks()).toEqual(
      result.current.tasks
    )
  })

  it('automatically saves edited tasks', () => {
    const { result, taskId } = setupTask()

    act(() => {
      result.current.updateTask(taskId, {
        ...taskInput,
        title: 'Updated report',
      })
    })

    expect(loadStoredTasks()).toEqual(
      result.current.tasks
    )
  })

  it('automatically saves task movement', () => {
    const { result, taskId } = setupTask()

    act(() => {
      result.current.moveTask(taskId, 'q2')
    })

    expect(loadStoredTasks()).toEqual(
      result.current.tasks
    )

    expect(
      result.current.tasks[0]!.position
    ).toBe('q2')
  })

  it('automatically saves label changes', () => {
    const { result, taskId } = setupTask()

    act(() => {
      result.current.toggleImportant(taskId)
      result.current.toggleUrgent(taskId)
    })

    expect(loadStoredTasks()).toEqual(
      result.current.tasks
    )
  })

  it('automatically saves completed tasks', () => {
    const { result, taskId } = setupTask()

    act(() => {
      result.current.completeTask(taskId)
    })

    expect(loadStoredTasks()).toEqual(
      result.current.tasks
    )
  })

  it('automatically saves restored tasks', () => {
    const { result, taskId } = setupTask()

    act(() => {
      result.current.completeTask(taskId)
    })

    act(() => {
      result.current.restoreTask(taskId)
    })

    expect(loadStoredTasks()).toEqual(
      result.current.tasks
    )
  })

  it('automatically saves task deletion', () => {
    const { result, taskId } = setupTask()

    act(() => {
      result.current.deleteTask(taskId)
    })

    expect(loadStoredTasks()).toEqual([])
  })

  it('automatically saves an undone deletion', () => {
    const { result, taskId } = setupTask()

    act(() => {
      result.current.deleteTask(taskId)
    })

    act(() => {
      result.current.undoDelete()
    })

    expect(loadStoredTasks()).toEqual(
      result.current.tasks
    )

    expect(
      result.current.tasks
    ).toHaveLength(1)
  })

  it('restores persisted tasks after remounting', () => {
    const { result, taskId, unmount } =
      setupTask()

    act(() => {
      result.current.moveTask(taskId, 'q3')
    })

    const savedTasks = result.current.tasks

    unmount()

    const remounted = renderHook(
      () => useTasks()
    )

    expect(
      remounted.result.current.tasks
    ).toEqual(savedTasks)
  })

  it('does not overwrite corrupted data on mount', () => {
    localStorage.setItem(
      TASK_STORAGE_KEY,
      'invalid-json'
    )

    renderHook(() => useTasks())

    expect(
      localStorage.getItem(TASK_STORAGE_KEY)
    ).toBe('invalid-json')
  })

  it('does not rewrite unchanged stored tasks', () => {
    const timestamp =
      '2026-12-10T10:00:00.000Z'

    const storedTask: Task = {
      ...taskInput,
      id: 'stored-task-001',
      position: 'q2',
      isCompleted: false,
      createdAt: timestamp,
      updatedAt: timestamp,
    }

    saveTasks([storedTask])

    const writeSpy = vi.spyOn(
      Storage.prototype,
      'setItem'
    )

    renderHook(() => useTasks())

    expect(writeSpy).not.toHaveBeenCalled()
  })
})


describe('Task Recovery Integration', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  afterEach(() => {
    cleanup()
    vi.restoreAllMocks()
    localStorage.clear()
  })

  it('backs up corrupted data before saving new tasks', () => {
    localStorage.setItem(
      TASK_STORAGE_KEY,
      'invalid-json'
    )

    const { result } = renderHook(
      () => useTasks()
    )

    act(() => {
      result.current.addTask(taskInput)
    })

    expect(
      localStorage.getItem(TASK_BACKUP_KEY)
    ).toBe('invalid-json')

    expect(loadStoredTasks()).toEqual(
      result.current.tasks
    )
  })

  it('does not overwrite data when backup fails', () => {
    localStorage.setItem(
      TASK_STORAGE_KEY,
      'invalid-json'
    )

    vi.spyOn(
      Storage.prototype,
      'setItem'
    ).mockImplementation(() => {
      throw new Error('Storage write failed')
    })

    const { result } = renderHook(
      () => useTasks()
    )

    act(() => {
      result.current.addTask(taskInput)
    })

    expect(
      result.current.tasks
    ).toHaveLength(1)

    expect(
      localStorage.getItem(TASK_STORAGE_KEY)
    ).toBe('invalid-json')
  })

  it('recovers valid stored tasks from mixed data', () => {
    const timestamp =
      '2026-12-10T10:00:00.000Z'

    const validTask: Task = {
      ...taskInput,
      id: 'recovered-task',
      position: 'q2',
      isCompleted: false,
      createdAt: timestamp,
      updatedAt: timestamp,
    }

    localStorage.setItem(
      TASK_STORAGE_KEY,
      JSON.stringify([
        validTask,
        { id: 'invalid-task' },
      ])
    )

    const { result } = renderHook(
      () => useTasks()
    )

    expect(result.current.tasks).toEqual([
      validTask,
    ])
  })
})
