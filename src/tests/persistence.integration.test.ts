
import {
  describe,
  it,
  expect,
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
  TASK_STORAGE_KEY,
  TASK_BACKUP_KEY,
  loadStoredTasks,
} from '../services/taskStorage'

import {
  isValidTaskArray,
} from '../utils/taskSchema'

import type {
  Task,
  TaskPosition,
} from '../interfaces/task'

const taskInput = {
  title: 'Prepare project report',
  description: 'Complete documentation.',
  deadline: '2027-01-15',
  isImportant: true,
  isUrgent: false,
}

function createTask() {
  const hook = renderHook(() => useTasks())

  act(() => {
    hook.result.current.addTask(taskInput)
  })

  return {
    ...hook,
    taskId: hook.result.current.tasks[0]!.id,
  }
}

describe('Persistence Lifecycle Integration', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  afterEach(() => {
    cleanup()
    localStorage.clear()
  })

  it('preserves the complete task object after remount', () => {
    const { result, taskId, unmount } =
      createTask()

    act(() => {
      result.current.moveTask(taskId, 'q2')
      result.current.toggleUrgent(taskId)
    })

    const originalTask =
      result.current.tasks[0]!

    unmount()

    const remounted = renderHook(
      () => useTasks()
    )

    expect(
      remounted.result.current.tasks[0]
    ).toEqual(originalTask)
  })

  it('preserves edited task information after remount', () => {
    const { result, taskId, unmount } =
      createTask()

    act(() => {
      result.current.updateTask(taskId, {
        ...taskInput,
        title: 'Updated project report',
        description: 'Updated documentation.',
        deadline: '2027-02-15',
      })
    })

    unmount()

    const remounted = renderHook(
      () => useTasks()
    )

    const task =
      remounted.result.current.tasks[0]!

    expect(task.title).toBe(
      'Updated project report'
    )

    expect(task.description).toBe(
      'Updated documentation.'
    )

    expect(task.deadline).toBe(
      '2027-02-15'
    )
  })

  it('preserves multiple tasks in all positions', () => {
    const { result, unmount } =
      renderHook(() => useTasks())

    const positions: TaskPosition[] = [
      'inbox',
      'q1',
      'q2',
      'q3',
      'q4',
    ]

    positions.forEach((position, index) => {
      act(() => {
        result.current.addTask({
          ...taskInput,
          title: `Task ${index + 1}`,
        })
      })

      const taskId =
        result.current.tasks[index]!.id

      act(() => {
        result.current.moveTask(
          taskId,
          position
        )
      })
    })

    unmount()

    const remounted = renderHook(
      () => useTasks()
    )

    positions.forEach((position) => {
      expect(
        remounted.result.current
          .getTasksByPosition(position)
      ).toHaveLength(1)
    })

    expect(
      remounted.result.current.tasks
    ).toHaveLength(5)
  })

  it('preserves completed tasks after remount', () => {
    const { result, taskId, unmount } =
      createTask()

    act(() => {
      result.current.moveTask(taskId, 'q1')
      result.current.completeTask(taskId)
    })

    const completedTask =
      result.current.tasks[0]!

    unmount()

    const remounted = renderHook(
      () => useTasks()
    )

    expect(
      remounted.result.current.completedTasks
    ).toEqual([completedTask])

    expect(
      remounted.result.current.activeTasks
    ).toHaveLength(0)
  })

  it('restores persisted completed tasks to Inbox', () => {
    const { result, taskId, unmount } =
      createTask()

    act(() => {
      result.current.moveTask(taskId, 'q4')
      result.current.completeTask(taskId)
    })

    unmount()

    const remounted = renderHook(
      () => useTasks()
    )

    act(() => {
      remounted.result.current.restoreTask(
        taskId
      )
    })

    const task =
      remounted.result.current.tasks[0]!

    expect(task.position).toBe('inbox')
    expect(task.isCompleted).toBe(false)
    expect(task.completedAt).toBeUndefined()

    expect(loadStoredTasks()).toEqual(
      remounted.result.current.tasks
    )
  })

  it('does not restore deleted tasks after remount', () => {
    const { result, taskId, unmount } =
      createTask()

    act(() => {
      result.current.deleteTask(taskId)
    })

    unmount()

    const remounted = renderHook(
      () => useTasks()
    )

    expect(
      remounted.result.current.tasks
    ).toHaveLength(0)

    expect(
      remounted.result.current.lastDeletedTask
    ).toBeNull()
  })

  it('persists tasks restored through Undo', () => {
    const { result, taskId, unmount } =
      createTask()

    act(() => {
      result.current.moveTask(taskId, 'q3')
    })

    const originalTask =
      result.current.tasks[0]!

    act(() => {
      result.current.deleteTask(taskId)
    })

    act(() => {
      result.current.undoDelete()
    })

    unmount()

    const remounted = renderHook(
      () => useTasks()
    )

    expect(
      remounted.result.current.tasks
    ).toEqual([originalTask])
  })

  it('preserves recovered tasks and backs up corrupted data', () => {
    const timestamp =
      '2026-12-10T10:00:00.000Z'

    const validTask: Task = {
      ...taskInput,
      id: 'recovered-task-001',
      position: 'q2',
      isCompleted: false,
      createdAt: timestamp,
      updatedAt: timestamp,
    }

    const corruptedData = JSON.stringify([
      validTask,
      { id: 'invalid-task' },
    ])

    localStorage.setItem(
      TASK_STORAGE_KEY,
      corruptedData
    )

    const { result, unmount } =
      renderHook(() => useTasks())

    expect(result.current.tasks).toEqual([
      validTask,
    ])

    act(() => {
      result.current.addTask({
        ...taskInput,
        title: 'New task',
      })
    })

    expect(
      localStorage.getItem(TASK_BACKUP_KEY)
    ).toBe(corruptedData)

    expect(
      isValidTaskArray(loadStoredTasks())
    ).toBe(true)

    unmount()

    const remounted = renderHook(
      () => useTasks()
    )

    expect(
      remounted.result.current.tasks
    ).toHaveLength(2)
  })

  it('maintains a valid schema throughout the task lifecycle', () => {
    const { result, taskId } = createTask()

    expect(
      isValidTaskArray(loadStoredTasks())
    ).toBe(true)

    act(() => {
      result.current.moveTask(taskId, 'q4')
      result.current.toggleImportant(taskId)
      result.current.toggleUrgent(taskId)
    })

    expect(
      isValidTaskArray(loadStoredTasks())
    ).toBe(true)

    act(() => {
      result.current.completeTask(taskId)
    })

    expect(
      isValidTaskArray(loadStoredTasks())
    ).toBe(true)

    act(() => {
      result.current.restoreTask(taskId)
    })

    expect(
      isValidTaskArray(loadStoredTasks())
    ).toBe(true)

    act(() => {
      result.current.deleteTask(taskId)
    })

    expect(
      isValidTaskArray(loadStoredTasks())
    ).toBe(true)

    act(() => {
      result.current.undoDelete()
    })

    expect(
      isValidTaskArray(loadStoredTasks())
    ).toBe(true)
  })
})
