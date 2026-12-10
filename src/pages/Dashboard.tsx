
import { Inbox } from 'lucide-react'

import { TaskCard } from '../components/tasks/TaskCard'

import type { Task } from '../interfaces/task'

interface DashboardProps {
  tasks: Task[]
  onEditTask: (task: Task) => void
  onDeleteTask: (id: string) => void
  onCompleteTask: (id: string) => void
  onToggleImportant: (id: string) => void
  onToggleUrgent: (id: string) => void
}

export function Dashboard({
  tasks,
  onEditTask,
  onDeleteTask,
  onCompleteTask,
  onToggleImportant,
  onToggleUrgent,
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
          backgroundColor: 'var(--color-background)',
          borderColor: 'var(--color-border)',
        }}
      >
        <div className="mb-4 flex items-center
                        justify-between">
          <div className="flex items-center gap-2">
            <Inbox size={20} aria-hidden="true" />

            <h3 className="font-semibold">Inbox</h3>
          </div>

          <span
            className="text-sm"
            style={{
              color: 'var(--color-text-secondary)',
            }}
          >
            {tasks.length}{' '}
            {tasks.length === 1 ? 'task' : 'tasks'}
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
            <TaskCard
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
      </section>
    </main>
  )
}
