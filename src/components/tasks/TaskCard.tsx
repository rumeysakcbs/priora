
import { Circle, CircleCheck } from 'lucide-react'
import { TaskLabels } from './TaskLabels'
import { TaskActions } from './TaskActions'
import { DeadlineIndicator } from './DeadlineIndicator'

import type { Task } from '../../interfaces/task'
import type { ReactNode } from 'react'

interface TaskCardProps {
  task: Task
  onEdit: (task: Task) => void
  onDelete: (id: string) => void
  onComplete: (id: string) => void
  onToggleImportant: (id: string) => void
  onToggleUrgent: (id: string) => void
  dragHandle?: ReactNode
}

export function TaskCard({
  task,
  onEdit,
  onDelete,
  onComplete,
  onToggleImportant,
  onToggleUrgent,
  dragHandle,
}: TaskCardProps) {
  return (
    <article
      className="min-w-0 space-y-2
                 rounded-xl border p-3 shadow-sm
                 transition-shadow hover:shadow-md"
      style={{
        backgroundColor: 'var(--color-surface)',
        borderColor: 'var(--color-border)',
      }}
    >
      <div className="flex items-start gap-2">

        <button
            type="button"
            aria-label={`Complete ${task.title}`}
            title="Mark as complete"
            onClick={() => onComplete(task.id)}
            className="group relative flex h-7 w-7 shrink-0
                        cursor-pointer items-center justify-center
                        rounded-full transition-colors"
            style={{
                color: 'var(--color-success)',
            }}
            >
            <Circle
                size={20}
                aria-hidden="true"
                className="transition-opacity
                        group-hover:opacity-0
                        group-focus-visible:opacity-0"
            />

            <CircleCheck
                size={20}
                aria-hidden="true"
                className="absolute opacity-0
                        transition-opacity
                        group-hover:opacity-100
                        group-focus-visible:opacity-100"
            />
            </button>

        <div className="min-w-0 flex-1">
          <h4
            className="break-words font-medium
                       leading-tight"
          >
            {task.title}
          </h4>

          {task.description && (
            <p
              className="mt-1 whitespace-pre-wrap
                         break-words text-sm
                         leading-snug"
              style={{
                color: 'var(--color-text-secondary)',
              }}
            >
              {task.description}
            </p>
          )}
        </div>

        {dragHandle}

      </div>

      <TaskLabels
        isImportant={task.isImportant}
        isUrgent={task.isUrgent}
        onToggleImportant={() =>
          onToggleImportant(task.id)
        }
        onToggleUrgent={() =>
          onToggleUrgent(task.id)
        }
      />

      <div
        className="flex flex-wrap items-center
                   justify-between gap-2 border-t pt-2"
        style={{
          borderColor: 'var(--color-border)',
        }}
      >
        <DeadlineIndicator
          deadline={task.deadline}
        />

        <div className="ml-auto">
          <TaskActions
            taskTitle={task.title}
            onEdit={() => onEdit(task)}
            onDelete={() => onDelete(task.id)}
          />
        </div>
      </div>
    </article>
  )
}
