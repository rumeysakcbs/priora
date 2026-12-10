
import { describe, it, expect } from 'vitest'

import {
  isValidTask,
  isValidTaskArray,
} from '../utils/taskSchema'

import type { Task } from '../interfaces/task'

const timestamp = '2026-12-10T10:00:00.000Z'

const sampleTask: Task = {
  id: 'task-001',
  title: 'Prepare report',
  description: 'Complete documentation.',
  deadline: '2027-01-15',
  isImportant: false,
  isUrgent: false,
  position: 'inbox',
  isCompleted: false,
  createdAt: timestamp,
  updatedAt: timestamp,
}

describe('Task Schema Validation', () => {
  it('accepts a valid task', () => {
    expect(isValidTask(sampleTask)).toBe(true)
  })

  it('accepts a task without optional fields', () => {
    expect(
      isValidTask({
        ...sampleTask,
        description: undefined,
        deadline: undefined,
      })
    ).toBe(true)
  })

  it('rejects non-object values', () => {
    expect(isValidTask(null)).toBe(false)
    expect(isValidTask(undefined)).toBe(false)
    expect(isValidTask('task')).toBe(false)
    expect(isValidTask(42)).toBe(false)
    expect(isValidTask([])).toBe(false)
  })

  it('rejects invalid task identifiers', () => {
    expect(
      isValidTask({
        ...sampleTask,
        id: '',
      })
    ).toBe(false)

    expect(
      isValidTask({
        ...sampleTask,
        id: 123,
      })
    ).toBe(false)
  })

  it('rejects missing or empty titles', () => {
    expect(
      isValidTask({
        ...sampleTask,
        title: undefined,
      })
    ).toBe(false)

    expect(
      isValidTask({
        ...sampleTask,
        title: '   ',
      })
    ).toBe(false)
  })

  it('rejects titles exceeding the limit', () => {
    expect(
      isValidTask({
        ...sampleTask,
        title: 'a'.repeat(101),
      })
    ).toBe(false)
  })

  it('rejects invalid descriptions', () => {
    expect(
      isValidTask({
        ...sampleTask,
        description: 123,
      })
    ).toBe(false)

    expect(
      isValidTask({
        ...sampleTask,
        description: 'a'.repeat(501),
      })
    ).toBe(false)
  })

  it('rejects invalid deadlines', () => {
    expect(
      isValidTask({
        ...sampleTask,
        deadline: '2027-02-30',
      })
    ).toBe(false)
  })

  it('rejects invalid task positions', () => {
    expect(
      isValidTask({
        ...sampleTask,
        position: 'q9',
      })
    ).toBe(false)
  })

  it('rejects non-boolean task properties', () => {
    expect(
      isValidTask({
        ...sampleTask,
        isImportant: 'true',
      })
    ).toBe(false)

    expect(
      isValidTask({
        ...sampleTask,
        isUrgent: 1,
      })
    ).toBe(false)

    expect(
      isValidTask({
        ...sampleTask,
        isCompleted: 'false',
      })
    ).toBe(false)
  })

  it('rejects invalid timestamps', () => {
    expect(
      isValidTask({
        ...sampleTask,
        createdAt: 'invalid-date',
      })
    ).toBe(false)

    expect(
      isValidTask({
        ...sampleTask,
        updatedAt: 'invalid-date',
      })
    ).toBe(false)
  })

  it('accepts a valid completed task', () => {
    expect(
      isValidTask({
        ...sampleTask,
        isCompleted: true,
        completedAt: timestamp,
      })
    ).toBe(true)
  })

  it('rejects completed tasks without a completion timestamp', () => {
    expect(
      isValidTask({
        ...sampleTask,
        isCompleted: true,
      })
    ).toBe(false)
  })

  it('rejects active tasks with a completion timestamp', () => {
    expect(
      isValidTask({
        ...sampleTask,
        completedAt: timestamp,
      })
    ).toBe(false)
  })
})

describe('Task Array Schema Validation', () => {
  it('accepts an empty task array', () => {
    expect(isValidTaskArray([])).toBe(true)
  })

  it('accepts an array of valid tasks', () => {
    expect(
      isValidTaskArray([
        sampleTask,
        {
          ...sampleTask,
          id: 'task-002',
        },
      ])
    ).toBe(true)
  })

  it('rejects non-array values', () => {
    expect(isValidTaskArray(null)).toBe(false)
    expect(isValidTaskArray({})).toBe(false)
  })

  it('rejects arrays containing invalid tasks', () => {
    expect(
      isValidTaskArray([
        sampleTask,
        {
          id: 'invalid-task',
        },
      ])
    ).toBe(false)
  })

  it('rejects duplicate task identifiers', () => {
    expect(
      isValidTaskArray([
        sampleTask,
        {
          ...sampleTask,
          title: 'Another task',
        },
      ])
    ).toBe(false)
  })
})
