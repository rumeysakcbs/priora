
import { useState, useId } from 'react'

import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Undo2,
  Trash2,
} from 'lucide-react'

import type { Task } from '../../interfaces/task'

interface CompletedTasksProps {
  tasks: Task[]
  onRestoreTask: (id: string) => void
  onDeleteTask: (id: string) => void
}

export function CompletedTasks({
  tasks,
  onRestoreTask,
  onDeleteTask,
}: CompletedTasksProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  const contentId = useId()

  return (
    <section
      aria-label="Completed Tasks"
      className="rounded-2xl border p-5"
      style={{
        backgroundColor: 'var(--color-surface)',
        borderColor: 'var(--color-border)',
      }}
    >
      <h3>
        <button
          type="button"
          aria-expanded={isExpanded}
          aria-label={`Completed Tasks ${tasks.length}`}
          aria-controls={contentId}
          onClick={() =>
            setIsExpanded((previous) => !previous)
          }
          className="flex w-full items-center
                     justify-between gap-3 text-left"
        >
          <span className="flex items-center gap-3">
            <CheckCircle2
              size={20}
              aria-hidden="true"
              style={{
                color: 'var(--color-success)',
              }}
            />

            <span className="text-lg font-semibold">
              Completed Tasks
            </span>

            <span
              className="rounded-full px-3 py-1 text-xs"
              style={{
                backgroundColor: 'var(--color-border)',
              }}
            >
              {tasks.length}
            </span>
          </span>

          {isExpanded ? (
            <ChevronUp size={20} aria-hidden="true" />
          ) : (
            <ChevronDown size={20} aria-hidden="true" />
          )}
        </button>
      </h3>

      <div
        id={contentId}
        hidden={!isExpanded}
      >
        {tasks.length === 0 ? (
          <p
            className="py-8 text-center text-sm"
            style={{
              color: 'var(--color-text-secondary)',
            }}
          >
            No completed tasks yet.
          </p>
        ) : (
          <div className="space-y-3 max-h-72 overflow-y-auto pr-1 custom-scrollbar">
            {tasks.map((task) => (
              <article
                key={task.id}
                className="flex items-start gap-3
                           rounded-xl border p-4"
                style={{
                  backgroundColor:
                    'var(--color-background)',
                  borderColor: 'var(--color-border)',
                }}
              >
                <CheckCircle2
                  size={18}
                  aria-hidden="true"
                  className="mt-1 shrink-0"
                  style={{
                    color: 'var(--color-success)',
                  }}
                />

                <div className="min-w-0 flex-1">
                  <h4
                    className="break-words
                               font-medium line-through"
                    style={{
                      color: 'var(--color-text-secondary)',
                    }}
                  >
                    {task.title}
                  </h4>

                  {task.completedAt && (
                    <p
                      className="mt-1 text-xs"
                      style={{
                        color:
                          'var(--color-text-secondary)',
                      }}
                    >
                      Completed on{' '}
                      <time dateTime={task.completedAt}>
                        {new Date(
                          task.completedAt
                        ).toLocaleDateString('en-US', {
                          month: 'short',
                          day: 'numeric',
                          year: 'numeric',
                        })}
                      </time>
                    </p>
                  )}
                </div>

                <div className="flex shrink-0 gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      onRestoreTask(task.id)
                    }
                    aria-label={`Restore ${task.title}`}
                    title="Restore to Inbox"
                    className="rounded-lg p-2
                               hover:opacity-70"
                    style={{
                      color: 'var(--color-text-secondary)',
                    }}
                  >
                    <Undo2
                      size={16}
                      aria-hidden="true"
                    />
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      onDeleteTask(task.id)
                    }
                    aria-label={`Delete ${task.title}`}
                    title="Delete task"
                    className="rounded-lg p-2
                               hover:opacity-70"
                    style={{
                      color: 'var(--color-danger)',
                    }}
                  >
                    <Trash2
                      size={16}
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
