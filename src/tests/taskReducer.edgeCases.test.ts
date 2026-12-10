
import {
  describe,
  it,
  expect,
} from 'vitest'

import {
  taskReducer,
  initialTaskState,
} from '../reducers/taskReducer'

import type {
  TaskState,
} from '../reducers/taskReducer'

import type {
  Task,
} from '../interfaces/task'

const timestamp =
  '2026-12-10T10:00:00.000Z'

const newTimestamp =
  '2026-12-10T11:00:00.000Z'

const sampleTask: Task = {
  id: 'task-001',
  title: 'Prepare report',
  description: 'Complete documentation.',
  deadline: '2027-01-15',
  position: 'q2',
  isImportant: true,
  isUrgent: false,
  isCompleted: false,
  createdAt: timestamp,
  updatedAt: timestamp,
}

function createState(
  tasks: Task[] = [sampleTask]
): TaskState {
  return {
    tasks,
    lastDeletedTask: null,
  }
}

describe('Task Reducer Edge Cases', () => {
  it('ignores deletion of an unknown task', () => {
    const state = createState()

    const result = taskReducer(state, {
      type: 'DELETE_TASK',
      payload: 'unknown-task',
    })

    expect(result).toEqual(state)
  })

  it('ignores Undo when no deleted task exists', () => {
    const result = taskReducer(
      initialTaskState,
      {
        type: 'UNDO_DELETE',
      }
    )

    expect(result).toEqual(
      initialTaskState
    )
  })

  it('ignores updates to an unknown task', () => {
    const state = createState()

    const result = taskReducer(state, {
      type: 'UPDATE_TASK',
      payload: {
        id: 'unknown-task',
        data: {
          title: 'Updated title',
          isImportant: false,
          isUrgent: false,
        },
        timestamp: newTimestamp,
      },
    })

    expect(result.tasks).toEqual(
      state.tasks
    )
  })

  it('ignores movement of an unknown task', () => {
    const state = createState()

    const result = taskReducer(state, {
      type: 'MOVE_TASK',
      payload: {
        id: 'unknown-task',
        position: 'q4',
        timestamp: newTimestamp,
      },
    })

    expect(result.tasks).toEqual(
      state.tasks
    )
  })

  it('prevents movement of a completed task', () => {
    const completedTask: Task = {
      ...sampleTask,
      isCompleted: true,
      completedAt: timestamp,
    }

    const state = createState([
      completedTask,
    ])

    const result = taskReducer(state, {
      type: 'MOVE_TASK',
      payload: {
        id: completedTask.id,
        position: 'q4',
        timestamp: newTimestamp,
      },
    })

    expect(result.tasks).toEqual([
      completedTask,
    ])
  })

  it('ignores completion of an already completed task', () => {
    const completedTask: Task = {
      ...sampleTask,
      isCompleted: true,
      completedAt: timestamp,
    }

    const state = createState([
      completedTask,
    ])

    const result = taskReducer(state, {
      type: 'COMPLETE_TASK',
      payload: {
        id: completedTask.id,
        timestamp: newTimestamp,
      },
    })

    expect(result.tasks).toEqual([
      completedTask,
    ])
  })

  it('ignores restoration of an active task', () => {
    const state = createState()

    const result = taskReducer(state, {
      type: 'RESTORE_TASK',
      payload: {
        id: sampleTask.id,
        timestamp: newTimestamp,
      },
    })

    expect(result.tasks).toEqual([
      sampleTask,
    ])
  })

  it('does not modify unrelated tasks', () => {
    const secondTask: Task = {
      ...sampleTask,
      id: 'task-002',
      title: 'Study English',
    }

    const state = createState([
      sampleTask,
      secondTask,
    ])

    const result = taskReducer(state, {
      type: 'MOVE_TASK',
      payload: {
        id: sampleTask.id,
        position: 'q1',
        timestamp: newTimestamp,
      },
    })

    expect(
      result.tasks[0]!.position
    ).toBe('q1')

    expect(result.tasks[1]).toBe(
      secondTask
    )
  })

  it('preserves the original state during updates', () => {
    const state = createState()

    const result = taskReducer(state, {
      type: 'TOGGLE_URGENT',
      payload: {
        id: sampleTask.id,
        timestamp: newTimestamp,
      },
    })

    expect(
      result.tasks[0]!.isUrgent
    ).toBe(true)

    expect(
      state.tasks[0]!.isUrgent
    ).toBe(false)

    expect(result).not.toBe(state)

    expect(result.tasks).not.toBe(
      state.tasks
    )
  })

  it('clears Undo without changing active tasks', () => {
    const state: TaskState = {
      tasks: [],
      lastDeletedTask: sampleTask,
    }

    const result = taskReducer(state, {
      type: 'CLEAR_DELETED_TASK',
    })

    expect(
      result.lastDeletedTask
    ).toBeNull()

    expect(result.tasks).toEqual([])
  })

  it('keeps only the most recently deleted task for Undo', () => {
    const secondTask: Task = {
      ...sampleTask,
      id: 'task-002',
      title: 'Second task',
    }

    const state = createState([
      sampleTask,
      secondTask,
    ])

    const firstDeletion = taskReducer(
      state,
      {
        type: 'DELETE_TASK',
        payload: sampleTask.id,
      }
    )

    const secondDeletion = taskReducer(
      firstDeletion,
      {
        type: 'DELETE_TASK',
        payload: secondTask.id,
      }
    )

    expect(
      secondDeletion.lastDeletedTask
    ).toEqual(secondTask)

    const restored = taskReducer(
      secondDeletion,
      {
        type: 'UNDO_DELETE',
      }
    )

    expect(restored.tasks).toEqual([
      secondTask,
    ])
  })
})
