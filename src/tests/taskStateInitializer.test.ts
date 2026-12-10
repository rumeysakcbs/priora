
import {
  describe,
  it,
  expect,
  beforeEach,
} from 'vitest'

import {
  initializeTaskState,
} from '../utils/taskStateInitializer'

import {
  saveTasks,
  TASK_STORAGE_KEY,
} from '../services/taskStorage'

import type { Task } from '../interfaces/task'

const timestamp = '2026-12-10T10:00:00.000Z'

const sampleTask: Task = {
  id: 'task-001',
  title: 'Prepare project report',
  description: 'Complete documentation.',
  deadline: '2027-01-15',
  isImportant: true,
  isUrgent: false,
  position: 'q2',
  isCompleted: false,
  createdAt: timestamp,
  updatedAt: timestamp,
}

describe('Task State Initializer', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('initializes an empty state without stored data', () => {
    expect(initializeTaskState()).toEqual({
      tasks: [],
      lastDeletedTask: null,
    })
  })

  it('initializes state with stored tasks', () => {
    saveTasks([sampleTask])

    expect(initializeTaskState()).toEqual({
      tasks: [sampleTask],
      lastDeletedTask: null,
    })
  })

  it('preserves stored task positions', () => {
    saveTasks([sampleTask])

    const state = initializeTaskState()

    expect(
      state.tasks[0]!.position
    ).toBe('q2')
  })

  it('preserves completed tasks', () => {
    const completedTask: Task = {
      ...sampleTask,
      isCompleted: true,
      completedAt: timestamp,
    }

    saveTasks([completedTask])

    const state = initializeTaskState()

    expect(state.tasks).toEqual([
      completedTask,
    ])
  })

  it('initializes without pending deleted tasks', () => {
    saveTasks([sampleTask])

    expect(
      initializeTaskState().lastDeletedTask
    ).toBeNull()
  })

  it('returns an empty state for invalid task data', () => {
    localStorage.setItem(
      TASK_STORAGE_KEY,
      JSON.stringify([
        { id: 'invalid-task' },
      ])
    )

    expect(initializeTaskState()).toEqual({
      tasks: [],
      lastDeletedTask: null,
    })
  })

  it('returns an empty state for corrupted JSON', () => {
    localStorage.setItem(
      TASK_STORAGE_KEY,
      'invalid-json'
    )

    expect(initializeTaskState()).toEqual({
      tasks: [],
      lastDeletedTask: null,
    })
  })

  it('does not overwrite corrupted stored data', () => {
    localStorage.setItem(
      TASK_STORAGE_KEY,
      'invalid-json'
    )

    initializeTaskState()

    expect(
      localStorage.getItem(TASK_STORAGE_KEY)
    ).toBe('invalid-json')
  })
})
