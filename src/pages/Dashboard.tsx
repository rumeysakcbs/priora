
import { TaskInbox } from '../components/tasks/TaskInbox'
import { CompletedTasks } from '../components/tasks/CompletedTasks'
import { MatrixLayout } from '../components/matrix/MatrixLayout'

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
    <main className="mx-auto max-w-7xl
                     px-4 py-8 sm:px-6">

      <div className="mb-8">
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
      </div>

      <div
        className="grid grid-cols-1 items-start
                   gap-6 lg:grid-cols-[minmax(0,3fr)_minmax(0,7fr)]"
      >
        <TaskInbox
          tasks={tasks}
          onEditTask={onEditTask}
          onDeleteTask={onDeleteTask}
          onCompleteTask={onCompleteTask}
          onToggleImportant={onToggleImportant}
          onToggleUrgent={onToggleUrgent}
        />

        <MatrixLayout />
      </div>

      <div className="mt-8">
        <CompletedTasks
          tasks={completedTasks}
          onRestoreTask={onRestoreTask}
          onDeleteTask={onDeleteTask}
        />
      </div>

      <footer
        className="mt-10 border-t py-5
                   text-center text-xs"
        style={{
          borderColor: 'var(--color-border)',
          color: 'var(--color-text-secondary)',
        }}
      >
        PRIORA — Make space for what matters.
      </footer>
    </main>
  )
}
