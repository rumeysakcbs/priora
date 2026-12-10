
import type { Task } from '../interfaces/task'

import { isValidTask } from './taskSchema'

export interface TaskRecoveryResult {
  tasks: Task[]
  rejectedCount: number
  hasCorruptedData: boolean
}

export function recoverTasks(
  value: unknown
): TaskRecoveryResult {
  if (!Array.isArray(value)) {
    return {
      tasks: [],
      rejectedCount: 0,
      hasCorruptedData: true,
    }
  }

  const tasks: Task[] = []
  const ids = new Set<string>()

  let rejectedCount = 0

  for (const item of value) {
    if (!isValidTask(item)) {
      rejectedCount++
      continue
    }

    if (ids.has(item.id)) {
      rejectedCount++
      continue
    }

    ids.add(item.id)
    tasks.push(item)
  }

  return {
    tasks,
    rejectedCount,
    hasCorruptedData: rejectedCount > 0,
  }
}
