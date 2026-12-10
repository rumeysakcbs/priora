
import { describe, it, expect } from 'vitest'

import {
  taskReducer,
  initialTaskState,
} from '../reducers/taskReducer'

import type { Task } from '../interfaces/task'

import type {
  TaskState,
} from '../reducers/taskReducer'

const timestamp = '2026-12-10T10:00:00Z'

const sampleTask: Task = {
  id: 'task-001',
  title: 'Prepare project report',
  isImportant: false,
  isUrgent: false,
  position: 'inbox',
  isCompleted: false,
  createdAt: timestamp,
  updatedAt: timestamp,
}

const stateWithTask: TaskState = {
  tasks: [sampleTask],
  lastDeletedTask: null,
}

describe('Task Reducer', () => {
  it('adds a new task', () => {
    const state = taskReducer(initialTaskState, {
      type: 'ADD_TASK',
      payload: sampleTask,
    })

    expect(state.tasks).toHaveLength(1)
    expect(state.tasks[0]).toEqual(sampleTask)
  })

  it('updates task information', () => {
    const state = taskReducer(stateWithTask, {
      type: 'UPDATE_TASK',
      payload: {
        id: sampleTask.id,
        data: {
          title: 'Updated report',
          isImportant: true,
          isUrgent: false,
        },
        timestamp,
      },
    })

    expect(state.tasks[0]?.title).toBe('Updated report')
    expect(state.tasks[0]?.isImportant).toBe(true)
    expect(state.tasks[0]?.position).toBe('inbox')
  })

  it('deletes a task', () => {
    const state = taskReducer(stateWithTask, {
      type: 'DELETE_TASK',
      payload: sampleTask.id,
    })

    expect(state.tasks).toHaveLength(0)
    expect(state.lastDeletedTask).toEqual(sampleTask)
  })

  it('restores a deleted task using Undo', () => {
    const deletedState = taskReducer(stateWithTask, {
      type: 'DELETE_TASK',
      payload: sampleTask.id,
    })

    const state = taskReducer(deletedState, {
      type: 'UNDO_DELETE',
    })

    expect(state.tasks).toHaveLength(1)
    expect(state.tasks[0]).toEqual(sampleTask)
    expect(state.lastDeletedTask).toBeNull()
  })

  it('clears the deleted task history', () => {
    const deletedState = taskReducer(stateWithTask, {
      type: 'DELETE_TASK',
      payload: sampleTask.id,
    })

    const state = taskReducer(deletedState, {
      type: 'CLEAR_DELETED_TASK',
    })

    expect(state.lastDeletedTask).toBeNull()
  })

  it('moves a task without changing its labels', () => {
    const state = taskReducer(stateWithTask, {
      type: 'MOVE_TASK',
      payload: {
        id: sampleTask.id,
        position: 'q1',
        timestamp,
      },
    })

    expect(state.tasks[0]?.position).toBe('q1')
    expect(state.tasks[0]?.isImportant).toBe(false)
    expect(state.tasks[0]?.isUrgent).toBe(false)
  })

  it('toggles importance without changing position', () => {
    const state = taskReducer(stateWithTask, {
      type: 'TOGGLE_IMPORTANT',
      payload: {
        id: sampleTask.id,
        timestamp,
      },
    })

    expect(state.tasks[0]?.isImportant).toBe(true)
    expect(state.tasks[0]?.isUrgent).toBe(false)
    expect(state.tasks[0]?.position).toBe('inbox')
  })

  it('toggles urgency without changing position', () => {
    const state = taskReducer(stateWithTask, {
      type: 'TOGGLE_URGENT',
      payload: {
        id: sampleTask.id,
        timestamp,
      },
    })

    expect(state.tasks[0]?.isUrgent).toBe(true)
    expect(state.tasks[0]?.isImportant).toBe(false)
    expect(state.tasks[0]?.position).toBe('inbox')
  })

  it('completes a task', () => {
    const state = taskReducer(stateWithTask, {
      type: 'COMPLETE_TASK',
      payload: {
        id: sampleTask.id,
        timestamp,
      },
    })

    expect(state.tasks[0]?.isCompleted).toBe(true)
    expect(state.tasks[0]?.completedAt).toBe(timestamp)
  })

  it('restores a completed task to Inbox', () => {
    const completedState: TaskState = {
      tasks: [
        {
          ...sampleTask,
          position: 'q2',
          isCompleted: true,
          completedAt: timestamp,
        },
      ],
      lastDeletedTask: null,
    }

    const state = taskReducer(completedState, {
      type: 'RESTORE_TASK',
      payload: {
        id: sampleTask.id,
        timestamp,
      },
    })

    expect(state.tasks[0]?.isCompleted).toBe(false)
    expect(state.tasks[0]?.position).toBe('inbox')
    expect(state.tasks[0]?.completedAt).toBeUndefined()
  })

  it('does not mutate the previous state', () => {
    taskReducer(stateWithTask, {
      type: 'TOGGLE_IMPORTANT',
      payload: {
        id: sampleTask.id,
        timestamp,
      },
    })

    expect(stateWithTask.tasks[0]?.isImportant).toBe(false)
  })

  it('does not move completed tasks', () => {
    const completedState: TaskState = {
      tasks: [
        {
          ...sampleTask,
          isCompleted: true,
          completedAt: timestamp,
        },
      ],
      lastDeletedTask: null,
    }

    const state = taskReducer(completedState, {
      type: 'MOVE_TASK',
      payload: {
        id: sampleTask.id,
        position: 'q1',
        timestamp,
      },
    })

    expect(state.tasks[0]?.position).toBe('inbox')
  })
})
