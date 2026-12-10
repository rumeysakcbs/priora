
import type {
  TaskState,
} from '../reducers/taskReducer'

import {
  loadStoredTasks,
} from '../services/taskStorage'

import {
  recoverTasks,
} from './taskRecovery'

export function initializeTaskState(): TaskState {
  const storedData = loadStoredTasks()

  const recovery = recoverTasks(storedData)

  return {
    tasks: recovery.tasks,
    lastDeletedTask: null,
  }
}
