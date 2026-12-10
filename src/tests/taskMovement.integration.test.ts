
import { describe, it, expect } from 'vitest'

import {
  renderHook,
  act,
} from '@testing-library/react'

import { useTasks } from '../hooks/useTasks'

import {
  resolveTaskMovement,
} from '../utils/dragUtils'

import type {
  TaskPosition,
} from '../interfaces/task'

const taskInput = {
  title: 'Prepare project report',
  description: 'Complete documentation.',
  deadline: '2027-01-15',
  isImportant: false,
  isUrgent: false,
}

function setupTask() {
  const { result } = renderHook(
    () => useTasks()
  )

  act(() => {
    result.current.addTask(taskInput)
  })

  const taskId = result.current.tasks[0]!.id

  function moveTo(position: TaskPosition) {
    const movement = resolveTaskMovement(
      {
        sourceId: taskId,
        targetId: position,
        canceled: false,
      },
      result.current.tasks
    )

    if (movement) {
      act(() => {
        result.current.moveTask(
          movement.taskId,
          movement.position
        )
      })
    }

    return movement
  }

  return {
    result,
    taskId,
    moveTo,
  }
}

describe('Task Movement Integration', () => {
  it('moves a task from Inbox to Do First', () => {
    const { result, moveTo } = setupTask()

    moveTo('q1')

    expect(
      result.current.getTasksByPosition('inbox')
    ).toHaveLength(0)

    expect(
      result.current.getTasksByPosition('q1')
    ).toHaveLength(1)
  })

  it('supports movement across all positions', () => {
    const { result, moveTo } = setupTask()

    const positions: TaskPosition[] = [
      'q1',
      'q2',
      'q3',
      'q4',
      'inbox',
    ]

    positions.forEach((position) => {
      moveTo(position)

      expect(
        result.current.tasks[0]!.position
      ).toBe(position)

      expect(
        result.current.tasks
      ).toHaveLength(1)
    })
  })

  it('preserves task information during movement', () => {
    const { result, moveTo } = setupTask()

    const original = result.current.tasks[0]!

    moveTo('q2')

    const moved = result.current.tasks[0]!

    expect(moved.id).toBe(original.id)
    expect(moved.title).toBe(original.title)
    expect(moved.description).toBe(
      original.description
    )
    expect(moved.deadline).toBe(
      original.deadline
    )
    expect(moved.createdAt).toBe(
      original.createdAt
    )
  })

  it('does not change labels during movement', () => {
    const { result, moveTo } = setupTask()

    moveTo('q1')

    expect(
      result.current.tasks[0]!.isImportant
    ).toBe(false)

    expect(
      result.current.tasks[0]!.isUrgent
    ).toBe(false)
  })

  it('does not change position when labels change', () => {
    const {
      result,
      taskId,
      moveTo,
    } = setupTask()

    moveTo('q4')

    act(() => {
      result.current.toggleImportant(taskId)
      result.current.toggleUrgent(taskId)
    })

    const task = result.current.tasks[0]!

    expect(task.position).toBe('q4')
    expect(task.isImportant).toBe(true)
    expect(task.isUrgent).toBe(true)
  })

  it('preserves position when a task is edited', () => {
    const {
      result,
      taskId,
      moveTo,
    } = setupTask()

    moveTo('q2')

    act(() => {
      result.current.updateTask(taskId, {
        ...taskInput,
        title: 'Updated report',
      })
    })

    const task = result.current.tasks[0]!

    expect(task.title).toBe('Updated report')
    expect(task.position).toBe('q2')
  })

  it('restores a deleted task to its previous position', () => {
    const {
      result,
      taskId,
      moveTo,
    } = setupTask()

    moveTo('q3')

    act(() => {
      result.current.deleteTask(taskId)
    })

    expect(
      result.current.tasks
    ).toHaveLength(0)

    act(() => {
      result.current.undoDelete()
    })

    expect(
      result.current.getTasksByPosition('q3')
    ).toHaveLength(1)

    expect(
      result.current.tasks[0]!.id
    ).toBe(taskId)
  })

  it('removes completed tasks from active quadrants', () => {
    const {
      result,
      taskId,
      moveTo,
    } = setupTask()

    moveTo('q1')

    act(() => {
      result.current.completeTask(taskId)
    })

    expect(
      result.current.getTasksByPosition('q1')
    ).toHaveLength(0)

    expect(
      result.current.completedTasks
    ).toHaveLength(1)
  })

  it('restores completed tasks to Inbox', () => {
    const {
      result,
      taskId,
      moveTo,
    } = setupTask()

    moveTo('q4')

    act(() => {
      result.current.completeTask(taskId)
    })

    act(() => {
      result.current.restoreTask(taskId)
    })

    expect(
      result.current.getTasksByPosition('inbox')
    ).toHaveLength(1)

    expect(
      result.current.completedTasks
    ).toHaveLength(0)
  })

  it('rejects movement of completed tasks', () => {
    const {
      result,
      taskId,
      moveTo,
    } = setupTask()

    act(() => {
      result.current.completeTask(taskId)
    })

    expect(moveTo('q1')).toBeNull()

    expect(
      result.current.completedTasks
    ).toHaveLength(1)
  })

  it('ignores canceled drag operations', () => {
    const {
      result,
      taskId,
    } = setupTask()

    const movement = resolveTaskMovement(
      {
        sourceId: taskId,
        targetId: 'q2',
        canceled: true,
      },
      result.current.tasks
    )

    expect(movement).toBeNull()

    expect(
      result.current.tasks[0]!.position
    ).toBe('inbox')
  })

  it('ignores movement to the current position', () => {
    const {
      result,
      moveTo,
    } = setupTask()

    moveTo('q2')

    const previous = result.current.tasks[0]

    expect(moveTo('q2')).toBeNull()

    expect(
      result.current.tasks[0]
    ).toBe(previous)

    expect(
      result.current.tasks
    ).toHaveLength(1)
  })
})
