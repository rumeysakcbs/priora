
import { DragDropProvider } from '@dnd-kit/react'

import type { ReactNode } from 'react'

import type {
  Task,
  TaskPosition,
} from '../../interfaces/task'

import {
  resolveTaskMovement,
} from '../../utils/dragUtils'

interface TaskDragProviderProps {
  children: ReactNode
  tasks: Task[]
  onMoveTask: (
    id: string,
    position: TaskPosition
  ) => void
}

export function TaskDragProvider({
  children,
  tasks,
  onMoveTask,
}: TaskDragProviderProps) {
  return (
    <DragDropProvider
      onDragEnd={(event) => {
        const { source, target } = event.operation

        const movement = resolveTaskMovement(
          {
            sourceId: source?.id,
            targetId: target?.id,
            canceled: event.canceled,
          },
          tasks
        )

        if (!movement) {
          return
        }

        onMoveTask(
          movement.taskId,
          movement.position
        )
      }}
    >
      {children}
    </DragDropProvider>
  )
}
