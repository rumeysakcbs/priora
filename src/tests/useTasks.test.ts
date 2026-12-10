
import { describe, it, expect } from 'vitest'
import { renderHook, act } from '@testing-library/react'

import { useTasks } from '../hooks/useTasks'

import type { CreateTaskInput } from '../interfaces/task'
import {
  saveTasks,
} from '../services/taskStorage'

import type { Task } from '../interfaces/task'
const validInput: CreateTaskInput = {
  title: 'Prepare project report',
  description: 'Complete documentation.',
  deadline: '2026-12-15',
  isImportant: true,
  isUrgent: true,
}

describe('useTasks Hook', () => {
  it('starts with an empty task list', () => {
    const { result } = renderHook(() => useTasks())

    expect(result.current.tasks).toHaveLength(0)
  })

  it('creates a task in Inbox regardless of labels', () => {
    const { result } = renderHook(() => useTasks())

    act(() => {
      result.current.addTask(validInput)
    })

    const task = result.current.tasks[0]

    expect(task?.position).toBe('inbox')
    expect(task?.isImportant).toBe(true)
    expect(task?.isUrgent).toBe(true)
    expect(task?.isCompleted).toBe(false)
    expect(task?.id).toBeDefined()
  })

  it('rejects invalid task input', () => {
    const { result } = renderHook(() => useTasks())

    act(() => {
      const validation = result.current.addTask({
        ...validInput,
        title: '   ',
      })

      expect(validation.isValid).toBe(false)
    })

    expect(result.current.tasks).toHaveLength(0)
  })

  it('trims unnecessary whitespace', () => {
    const { result } = renderHook(() => useTasks())

    act(() => {
      result.current.addTask({
        ...validInput,
        title: '  Read a book  ',
      })
    })

    expect(
      result.current.tasks[0]?.title
    ).toBe('Read a book')
  })

  it('generates unique task IDs', () => {
    const { result } = renderHook(() => useTasks())

    act(() => {
      result.current.addTask(validInput)
      result.current.addTask(validInput)
    })

    expect(result.current.tasks).toHaveLength(2)

    expect(
      result.current.tasks[0]?.id
    ).not.toBe(result.current.tasks[1]?.id)
  })

  it('updates task information', () => {
    const { result } = renderHook(() => useTasks())

    act(() => {
      result.current.addTask(validInput)
    })

    const id = result.current.tasks[0]!.id

    act(() => {
      result.current.updateTask(id, {
        ...validInput,
        title: 'Updated project report',
      })
    })

    expect(result.current.tasks[0]?.title)
      .toBe('Updated project report')
  })

  it('moves a task without changing its labels', () => {
    const { result } = renderHook(() => useTasks())

    act(() => {
      result.current.addTask(validInput)
    })

    const id = result.current.tasks[0]!.id

    act(() => {
      result.current.moveTask(id, 'q4')
    })

    expect(result.current.tasks[0]?.position).toBe('q4')
    expect(result.current.tasks[0]?.isImportant).toBe(true)
    expect(result.current.tasks[0]?.isUrgent).toBe(true)
  })

  it('filters tasks by position', () => {
    const { result } = renderHook(() => useTasks())

    act(() => {
      result.current.addTask(validInput)
    })

    const id = result.current.tasks[0]!.id

    act(() => {
      result.current.moveTask(id, 'q2')
    })

    expect(
      result.current.getTasksByPosition('q2')
    ).toHaveLength(1)

    expect(
      result.current.getTasksByPosition('inbox')
    ).toHaveLength(0)
  })

  it('deletes and restores a task using Undo', () => {
    const { result } = renderHook(() => useTasks())

    act(() => {
      result.current.addTask(validInput)
    })

    const id = result.current.tasks[0]!.id

    act(() => {
      result.current.deleteTask(id)
    })

    expect(result.current.tasks).toHaveLength(0)

    act(() => {
      result.current.undoDelete()
    })

    expect(result.current.tasks).toHaveLength(1)
    expect(result.current.tasks[0]?.id).toBe(id)
  })

  it('separates completed tasks from active tasks', () => {
    const { result } = renderHook(() => useTasks())

    act(() => {
      result.current.addTask(validInput)
    })

    const id = result.current.tasks[0]!.id

    act(() => {
      result.current.completeTask(id)
    })

    expect(result.current.activeTasks).toHaveLength(0)
    expect(result.current.completedTasks).toHaveLength(1)

    expect(
      result.current.getTasksByPosition('inbox')
    ).toHaveLength(0)
  })

  it('restores a completed task to Inbox', () => {
    const { result } = renderHook(() => useTasks())

    act(() => {
      result.current.addTask(validInput)
    })

    const id = result.current.tasks[0]!.id

    act(() => {
      result.current.moveTask(id, 'q1')
      result.current.completeTask(id)
    })

    act(() => {
      result.current.restoreTask(id)
    })

    expect(result.current.activeTasks).toHaveLength(1)
    expect(result.current.completedTasks).toHaveLength(0)
    expect(result.current.tasks[0]?.position).toBe('inbox')
  })
})


describe('useTasks Hydration', () => {
  it('loads stored tasks when initialized', () => {
    const timestamp =
      '2026-12-10T10:00:00.000Z'

    const storedTask: Task = {
      id: 'stored-task-001',
      title: 'Stored task',
      isImportant: true,
      isUrgent: false,
      position: 'q3',
      isCompleted: false,
      createdAt: timestamp,
      updatedAt: timestamp,
    }

    saveTasks([storedTask])

    const { result } = renderHook(
      () => useTasks()
    )

    expect(result.current.tasks).toEqual([
      storedTask,
    ])

    expect(
      result.current.getTasksByPosition('q3')
    ).toEqual([storedTask])
  })
})
