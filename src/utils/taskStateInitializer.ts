
import type { TaskState } from '../reducers/taskReducer'

import { loadStoredTasks } from '../services/taskStorage'

import { isValidTaskArray } from './taskSchema'

export function initializeTaskState(): TaskState {
  const storedData = loadStoredTasks()

  if (!isValidTaskArray(storedData)) {
    return {
      tasks: [],
      lastDeletedTask: null,
    }
  }

  return {
    tasks: storedData,
    lastDeletedTask: null,
  }
}
