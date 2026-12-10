
import { DraggableTaskCard } from '../dnd/DraggableTaskCard'

import type { Task } from '../../interfaces/task'
import { useDroppable } from '@dnd-kit/react'
import type {
  QuadrantConfig,
} from '../../constants/quadrants'

interface QuadrantProps {
  config: QuadrantConfig
  tasks: Task[]
  onEditTask: (task: Task) => void
  onDeleteTask: (id: string) => void
  onCompleteTask: (id: string) => void
  onToggleImportant: (id: string) => void
  onToggleUrgent: (id: string) => void
}

export function Quadrant({
  config,
  tasks,
  onEditTask,
  onDeleteTask,
  onCompleteTask,
  onToggleImportant,
  onToggleUrgent,
}: QuadrantProps) {
    const { ref, isDropTarget } = useDroppable({
  id: config.id,
})
  return (
    <section
      ref={ref}
      data-drop-target={isDropTarget}
      aria-label={config.title}
      className="flex h-auto min-h-56 min-w-0 flex-col 
                rounded-2xl p-4 transition-colors 
                duration-150 lg:h-[clamp(260px,35dvh,380px)]"
      style={{
        backgroundColor: config.color,
        outline: isDropTarget
            ? '2px solid var(--color-accent)'
            : 'none',
    outlineOffset: '2px',
      }}
    >
      <div className="flex items-center justify-between">
        <span
          className="text-xs font-medium"
          style={{
            color: 'var(--color-text-secondary)',
          }}
        >
          0{config.id.slice(1)}
        </span>

        <span
          className="text-xs"
          style={{
            color: 'var(--color-text-secondary)',
          }}
        >
          {tasks.length}{' '}
          {tasks.length === 1 ? 'task' : 'tasks'}
        </span>
      </div>

      <h3 className="mt-3 text-lg font-semibold">
        {config.title}
      </h3>

      <p
        className="mt-1 text-xs"
        style={{
          color: 'var(--color-text-secondary)',
        }}
      >
        {config.description}
      </p>

      {tasks.length === 0 ? (
        <div
          className="mt-5 flex min-h-32 flex-1
                     items-center justify-center
                     rounded-xl border
                     border-dashed p-4"
          style={{
            borderColor:
              'var(--color-text-secondary)',
            color:
              'var(--color-text-secondary)',
          }}
        >
          <p className="text-center text-sm">
            {isDropTarget
                ? 'Drop task here.'
                : 'No tasks yet.'}
          </p>
        </div>
      ) : (
        <div className="mt-5 flex min-h-0 flex-1 flex-col
                  gap-3 lg:overflow-y-auto lg:pr-1
                  custom-scrollbar">
          {tasks.map((task) => (
            <DraggableTaskCard
              key={task.id}
              task={task}
              onEdit={onEditTask}
              onDelete={onDeleteTask}
              onComplete={onCompleteTask}
              onToggleImportant={onToggleImportant}
              onToggleUrgent={onToggleUrgent}
              
            />
          ))}
        </div>
      )}
    </section>
  )
}
