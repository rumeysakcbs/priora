
import { describe, it, expect } from 'vitest'

import {
  isValidTaskPosition,
  resolveTaskMovement,
} from '../utils/dragUtils'

import type { Task } from '../interfaces/task'

const timestamp = '2026-12-10T10:00:00Z'

const sampleTask: Task = {
  id: 'task-001',
  title: 'Prepare report',
  isImportant: false,
  isUrgent: false,
  position: 'inbox',
  isCompleted: false,
  createdAt: timestamp,
  updatedAt: timestamp,
}

describe('Task Position Validation', () => {
  it('accepts valid task positions', () => {
    const positions = [
      'inbox',
      'q1',
      'q2',
      'q3',
      'q4',
    ]

    positions.forEach((position) => {
      expect(
        isValidTaskPosition(position)
      ).toBe(true)
    })
  })

  it('rejects invalid task positions', () => {
    expect(isValidTaskPosition('q5')).toBe(false)
    expect(isValidTaskPosition('completed')).toBe(false)
    expect(isValidTaskPosition(null)).toBe(false)
    expect(isValidTaskPosition(undefined)).toBe(false)
    expect(isValidTaskPosition(1)).toBe(false)
  })
})

describe('Task Movement Resolution', () => {
  it('resolves a valid movement', () => {
    expect(
      resolveTaskMovement(
        {
          sourceId: sampleTask.id,
          targetId: 'q1',
          canceled: false,
        },
        [sampleTask]
      )
    ).toEqual({
      taskId: sampleTask.id,
      position: 'q1',
    })
  })

  it('rejects canceled movements', () => {
    expect(
      resolveTaskMovement(
        {
          sourceId: sampleTask.id,
          targetId: 'q1',
          canceled: true,
        },
        [sampleTask]
      )
    ).toBeNull()
  })

  it('rejects missing targets', () => {
    expect(
      resolveTaskMovement(
        {
          sourceId: sampleTask.id,
          targetId: undefined,
          canceled: false,
        },
        [sampleTask]
      )
    ).toBeNull()
  })

  it('rejects invalid targets', () => {
    expect(
      resolveTaskMovement(
        {
          sourceId: sampleTask.id,
          targetId: 'q5',
          canceled: false,
        },
        [sampleTask]
      )
    ).toBeNull()
  })

  it('rejects invalid source identifiers', () => {
    expect(
      resolveTaskMovement(
        {
          sourceId: null,
          targetId: 'q1',
          canceled: false,
        },
        [sampleTask]
      )
    ).toBeNull()
  })

  it('rejects unknown tasks', () => {
    expect(
      resolveTaskMovement(
        {
          sourceId: 'unknown-task',
          targetId: 'q1',
          canceled: false,
        },
        [sampleTask]
      )
    ).toBeNull()
  })

  it('rejects completed tasks', () => {
    const completedTask = {
      ...sampleTask,
      isCompleted: true,
      completedAt: timestamp,
    }

    expect(
      resolveTaskMovement(
        {
          sourceId: completedTask.id,
          targetId: 'q1',
          canceled: false,
        },
        [completedTask]
      )
    ).toBeNull()
  })

  it('rejects movement to the current position', () => {
    expect(
      resolveTaskMovement(
        {
          sourceId: sampleTask.id,
          targetId: 'inbox',
          canceled: false,
        },
        [sampleTask]
      )
    ).toBeNull()
  })

  it('allows movement between quadrants', () => {
    const task: Task = {
      ...sampleTask,
      position: 'q1',
    }

    expect(
      resolveTaskMovement(
        {
          sourceId: task.id,
          targetId: 'q4',
          canceled: false,
        },
        [task]
      )
    ).toEqual({
      taskId: task.id,
      position: 'q4',
    })
  })

  it('allows returning a task to Inbox', () => {
    const task: Task = {
      ...sampleTask,
      position: 'q2',
    }

    expect(
      resolveTaskMovement(
        {
          sourceId: task.id,
          targetId: 'inbox',
          canceled: false,
        },
        [task]
      )
    ).toEqual({
      taskId: task.id,
      position: 'inbox',
    })
  })
})
