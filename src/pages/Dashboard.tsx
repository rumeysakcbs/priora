
import { TaskInbox } from '../components/tasks/TaskInbox'
import { CompletedTasks } from '../components/tasks/CompletedTasks'

import type { Task } from '../interfaces/task'

interface DashboardProps {
  tasks: Task[]
  completedTasks: Task[]
  onEditTask: (task: Task) => void
  onDeleteTask: (id: string) => void
  onCompleteTask: (id: string) => void
  onRestoreTask: (id: string) => void
  onToggleImportant: (id: string) => void
  onToggleUrgent: (id: string) => void
}

export function Dashboard({
  tasks,
  completedTasks,
  onEditTask,
  onDeleteTask,
  onCompleteTask,
  onRestoreTask,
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

      <div className="mt-8">
        <CompletedTasks
          tasks={completedTasks}
          onRestoreTask={onRestoreTask}
          onDeleteTask={onDeleteTask}
        />
      </div>
    </main>
  )
}
