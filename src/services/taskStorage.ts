
import type { Task } from '../interfaces/task'

export const TASK_STORAGE_KEY = 'priora.tasks.v1'

export function saveTasks(tasks: Task[]): boolean {
  try {
    const serializedTasks = JSON.stringify(tasks)

    localStorage.setItem(
      TASK_STORAGE_KEY,
      serializedTasks
    )

    return true
  } catch {
    return false
  }
}

export function loadStoredTasks(): unknown {
  try {
    const storedTasks = localStorage.getItem(
      TASK_STORAGE_KEY
    )

    if (storedTasks === null) {
      return []
    }

    return JSON.parse(storedTasks)
  } catch {
    return null
  }
}

export const TASK_BACKUP_KEY =
  'priora.tasks.backup.v1'

export function backupCorruptedTasks(): boolean {
  try {
    const rawData = localStorage.getItem(
      TASK_STORAGE_KEY
    )

    if (rawData === null) {
      return false
    }

    localStorage.setItem(
      TASK_BACKUP_KEY,
      rawData
    )

    return true
  } catch {
    return false
  }
}