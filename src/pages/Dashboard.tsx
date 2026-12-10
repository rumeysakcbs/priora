
import { Inbox, Pencil } from 'lucide-react'

import type { Task } from '../interfaces/task'

interface DashboardProps {
  tasks: Task[]
  onEditTask: (task: Task) => void
}

export function Dashboard({
  tasks,
  onEditTask,
}: DashboardProps) {
  return (
    <main className="mx-auto max-w-7xl px-6 py-8">
      <h2 className="text-2xl font-semibold">
        Your priorities
      </h2>

      <p
        className="mt-2 text-sm"
        style={{
          color: 'var(--color-text-secondary)',
        }}
      >
        Organize your tasks and focus on what matters.
      </p>

      <section
        className="mt-8 max-w-md rounded-2xl border p-5"
        style={{
          backgroundColor: 'var(--color-surface)',
          borderColor: 'var(--color-border)',
        }}
      >
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Inbox size={20} aria-hidden="true" />

            <h3 className="font-semibold">Inbox</h3>
          </div>

          <span className="text-sm">
            {tasks.length} tasks
          </span>
        </div>

        {tasks.length === 0 && (
          <p
            className="py-6 text-center text-sm"
            style={{
              color: 'var(--color-text-secondary)',
            }}
          >
            Your inbox is empty.
          </p>
        )}

        <div className="space-y-3">
          {tasks.map((task) => (
            <article
              key={task.id}
              className="rounded-xl border p-4"
              style={{
                backgroundColor: 'var(--color-background)',
                borderColor: 'var(--color-border)',
              }}
            >
              <div className="flex items-start justify-between gap-3">
                <h4 className="min-w-0 break-words font-medium">
                  {task.title}
                </h4>

                <button
                  type="button"
                  aria-label={`Edit ${task.title}`}
                  onClick={() => onEditTask(task)}
                  className="shrink-0 rounded-lg p-1"
                >
                  <Pencil size={16} aria-hidden="true" />
                </button>
              </div>

              {task.description && (
                <p className="mt-2 break-words text-sm">
                  {task.description}
                </p>
              )}

              {task.deadline && (
                <p className="mt-2 text-xs">
                  Due: {task.deadline}
                </p>
              )}

              <div className="mt-2 flex gap-2 text-xs">
                {task.isImportant && <span>Important</span>}
                {task.isUrgent && <span>Urgent</span>}
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}
