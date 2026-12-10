
import { Quadrant } from './Quadrant'

import { QUADRANTS } from '../../constants/quadrants'

import type {
  Task,
  TaskPosition,
} from '../../interfaces/task'

interface PriorityMatrixProps {
  getTasksByPosition: (
    position: TaskPosition
  ) => Task[]

  onEditTask: (task: Task) => void
  onDeleteTask: (id: string) => void
  onCompleteTask: (id: string) => void
  onToggleImportant: (id: string) => void
  onToggleUrgent: (id: string) => void
}

export function PriorityMatrix({
  getTasksByPosition,
  onEditTask,
  onDeleteTask,
  onCompleteTask,
  onToggleImportant,
  onToggleUrgent,
}: PriorityMatrixProps) {
  return (
    <section
      aria-label="Priority Matrix"
      className="grid min-w-0 grid-cols-1
                 gap-4 md:grid-cols-2"
    >
      {QUADRANTS.map((quadrant) => (
        <Quadrant
          key={quadrant.id}
          config={quadrant}
          tasks={getTasksByPosition(quadrant.id)}
          onEditTask={onEditTask}
          onDeleteTask={onDeleteTask}
          onCompleteTask={onCompleteTask}
          onToggleImportant={onToggleImportant}
          onToggleUrgent={onToggleUrgent}
        />
      ))}
    </section>
  )
}
