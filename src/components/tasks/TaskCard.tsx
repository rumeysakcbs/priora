
import { Circle } from 'lucide-react'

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
      className="min-w-0 space-y-3
                 rounded-xl border p-4 shadow-sm
                 transition-shadow hover:shadow-md"
      style={{
        backgroundColor: 'var(--color-surface)',
        borderColor: 'var(--color-border)',
      }}
    >
      <div className="flex items-start gap-3">
        <button
          type="button"
          aria-label={`Complete ${task.title}`}
          title="Complete task"
          onClick={() => onComplete(task.id)}
          className="mt-0.5 shrink-0
                     transition-opacity hover:opacity-70"
          style={{
            color: 'var(--color-success)',
          }}
        >
          <Circle size={20} aria-hidden="true" />
        </button>

        <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-2">
                <h4 className="break-words font-medium">
                    {task.title}
            
                </h4>

                {dragHandle}
                </div>
                    


          {task.description && (
            <p
              className="mt-2 whitespace-pre-wrap
                         break-words text-sm"
              style={{
                color: 'var(--color-text-secondary)',
              }}
            >
              {task.description}
            </p>
          )}
        </div>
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
