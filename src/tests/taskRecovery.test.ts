
import { describe, it, expect } from 'vitest'

import { recoverTasks } from '../utils/taskRecovery'

import type { Task } from '../interfaces/task'

const timestamp =
  '2026-12-10T10:00:00.000Z'

const sampleTask: Task = {
  id: 'task-001',
  title: 'Prepare report',
  isImportant: true,
  isUrgent: false,
  position: 'q2',
  isCompleted: false,
  createdAt: timestamp,
  updatedAt: timestamp,
}

describe('Task Recovery', () => {
  it('accepts an empty task array', () => {
    expect(recoverTasks([])).toEqual({
      tasks: [],
      rejectedCount: 0,
      hasCorruptedData: false,
    })
  })

  it('preserves valid tasks', () => {
    expect(
      recoverTasks([sampleTask])
    ).toEqual({
      tasks: [sampleTask],
      rejectedCount: 0,
      hasCorruptedData: false,
    })
  })

  it('rejects non-array data', () => {
    expect(recoverTasks(null)).toEqual({
      tasks: [],
      rejectedCount: 0,
      hasCorruptedData: true,
    })
  })

  it('recovers valid tasks from mixed data', () => {
    const result = recoverTasks([
      sampleTask,
      { id: 'invalid-task' },
      {
        ...sampleTask,
        id: 'task-002',
      },
    ])

    expect(result.tasks).toHaveLength(2)
    expect(result.rejectedCount).toBe(1)
    expect(result.hasCorruptedData).toBe(true)
  })

  it('rejects duplicate identifiers', () => {
    const result = recoverTasks([
      sampleTask,
      {
        ...sampleTask,
        title: 'Duplicate task',
      },
    ])

    expect(result.tasks).toEqual([
      sampleTask,
    ])

    expect(result.rejectedCount).toBe(1)
  })

  it('preserves task positions and labels', () => {
    const result = recoverTasks([
      sampleTask,
      null,
    ])

    expect(result.tasks[0]).toEqual(
      sampleTask
    )
  })

  it('preserves completed tasks', () => {
    const completedTask: Task = {
      ...sampleTask,
      isCompleted: true,
      completedAt: timestamp,
    }

    const result = recoverTasks([
      completedTask,
      'invalid-task',
    ])

    expect(result.tasks).toEqual([
      completedTask,
    ])
  })

  it('handles arrays containing only invalid tasks', () => {
    const result = recoverTasks([
      null,
      {},
      123,
    ])

    expect(result.tasks).toEqual([])
    expect(result.rejectedCount).toBe(3)
    expect(result.hasCorruptedData).toBe(true)
  })

  it('does not modify the original data', () => {
    const original = [
      sampleTask,
      null,
    ]

    recoverTasks(original)

    expect(original).toEqual([
      sampleTask,
      null,
    ])
  })
})
