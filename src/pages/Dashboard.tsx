
import { TaskInbox } from '../components/tasks/TaskInbox'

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

      <div className="mt-8 max-w-md">
        <TaskInbox
          tasks={tasks}
          onEditTask={onEditTask}
          onDeleteTask={onDeleteTask}
          onCompleteTask={onCompleteTask}
          onToggleImportant={onToggleImportant}
          onToggleUrgent={onToggleUrgent}
        />
      </div>
    </main>
  )
}
