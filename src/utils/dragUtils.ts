
import type {
  Task,
  TaskPosition,
} from '../interfaces/task'

const VALID_POSITIONS: readonly TaskPosition[] = [
  'inbox',
  'q1',
  'q2',
  'q3',
  'q4',
]

export function isValidTaskPosition(
  value: unknown
): value is TaskPosition {
  return VALID_POSITIONS.some(
    (position) => position === value
  )
}

interface DragOperationInput {
  sourceId: unknown
  targetId: unknown
  canceled: boolean
}

interface TaskMovement {
  taskId: string
  position: TaskPosition
}

export function resolveTaskMovement(
  input: DragOperationInput,
  tasks: Task[]
): TaskMovement | null {
  if (input.canceled) {
    return null
  }

  if (typeof input.sourceId !== 'string') {
    return null
  }

  if (!isValidTaskPosition(input.targetId)) {
    return null
  }

  const task = tasks.find(
    (item) => item.id === input.sourceId
  )

  if (!task || task.isCompleted) {
    return null
  }

  if (task.position === input.targetId) {
    return null
  }

  return {
    taskId: task.id,
    position: input.targetId,
  }
}
