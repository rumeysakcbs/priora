
import {
  describe,
  it,
  expect,
  vi,
  beforeEach,
  afterEach,
} from 'vitest'

import {
  TASK_STORAGE_KEY,
  saveTasks,
  loadStoredTasks,
  TASK_BACKUP_KEY,
  backupCorruptedTasks,
} from '../services/taskStorage'

import type { Task } from '../interfaces/task'

const timestamp = '2026-12-10T10:00:00Z'

const sampleTask: Task = {
  id: 'task-001',
  title: 'Prepare report',
  description: 'Complete documentation.',
  deadline: '2027-01-15',
  isImportant: true,
  isUrgent: false,
  position: 'q2',
  isCompleted: false,
  createdAt: timestamp,
  updatedAt: timestamp,
}

describe('Task Storage Service', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  afterEach(() => {
    vi.restoreAllMocks()
    localStorage.clear()
  })

  it('returns an empty array when no data exists', () => {
    expect(loadStoredTasks()).toEqual([])
  })

  it('saves tasks to LocalStorage', () => {
    expect(saveTasks([sampleTask])).toBe(true)

    expect(
      localStorage.getItem(TASK_STORAGE_KEY)
    ).toBe(JSON.stringify([sampleTask]))
  })

  it('loads previously saved tasks', () => {
    saveTasks([sampleTask])

    expect(loadStoredTasks()).toEqual([
      sampleTask,
    ])
  })

  it('preserves all task properties', () => {
    saveTasks([sampleTask])

    expect(loadStoredTasks()).toEqual([
      sampleTask,
    ])
  })

  it('supports saving an empty task array', () => {
    saveTasks([sampleTask])
    saveTasks([])

    expect(loadStoredTasks()).toEqual([])
  })

  it('replaces previously stored tasks', () => {
    saveTasks([sampleTask])

    const updatedTask: Task = {
      ...sampleTask,
      position: 'q4',
      title: 'Updated report',
    }

    saveTasks([updatedTask])

    expect(loadStoredTasks()).toEqual([
      updatedTask,
    ])
  })

  it('handles corrupted JSON', () => {
    localStorage.setItem(
      TASK_STORAGE_KEY,
      'invalid-json'
    )

    expect(loadStoredTasks()).toBeNull()
  })

  it('returns unvalidated parsed data', () => {
    localStorage.setItem(
      TASK_STORAGE_KEY,
      JSON.stringify({ invalid: true })
    )

    expect(loadStoredTasks()).toEqual({
      invalid: true,
    })
  })

  it('handles storage write failures', () => {
    vi.spyOn(
      Storage.prototype,
      'setItem'
    ).mockImplementation(() => {
      throw new Error('Storage unavailable')
    })

    expect(saveTasks([sampleTask])).toBe(false)
  })

  it('handles storage read failures', () => {
    vi.spyOn(
      Storage.prototype,
      'getItem'
    ).mockImplementation(() => {
      throw new Error('Storage unavailable')
    })

    expect(loadStoredTasks()).toBeNull()
  })
})


describe('Corrupted Task Backup', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  afterEach(() => {
    vi.restoreAllMocks()
    localStorage.clear()
  })

  it('backs up corrupted raw data', () => {
    localStorage.setItem(
      TASK_STORAGE_KEY,
      'invalid-json'
    )

    expect(
      backupCorruptedTasks()
    ).toBe(true)

    expect(
      localStorage.getItem(TASK_BACKUP_KEY)
    ).toBe('invalid-json')
  })

  it('preserves the original storage entry', () => {
    localStorage.setItem(
      TASK_STORAGE_KEY,
      'invalid-json'
    )

    backupCorruptedTasks()

    expect(
      localStorage.getItem(TASK_STORAGE_KEY)
    ).toBe('invalid-json')
  })

  it('returns false when there is no data', () => {
    expect(
      backupCorruptedTasks()
    ).toBe(false)
  })

  it('handles backup write failures', () => {
    localStorage.setItem(
      TASK_STORAGE_KEY,
      'invalid-json'
    )

    vi.spyOn(
      Storage.prototype,
      'setItem'
    ).mockImplementation(() => {
      throw new Error('Backup failed')
    })

    expect(
      backupCorruptedTasks()
    ).toBe(false)
  })
})
