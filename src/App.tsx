
import { useState } from 'react'

import { useTheme } from './hooks/useTheme'
import { useTasks } from './hooks/useTasks'

import { Header } from './components/layout/Header'
import { TaskModal } from './components/tasks/TaskModal'
import { Dashboard } from './pages/Dashboard'

import type { Task } from './interfaces/task'

import { TaskDragProvider } from './components/dnd/TaskDragProvider'

function App() {
  const { theme, toggleTheme } = useTheme()
  const taskManager = useTasks()

  const [isTaskModalOpen, setIsTaskModalOpen] =
    useState(false)

  const [editingTask, setEditingTask] =
    useState<Task | undefined>(undefined)

  function openNewTaskModal() {
    setEditingTask(undefined)
    setIsTaskModalOpen(true)
  }

  function openEditTaskModal(task: Task) {
    setEditingTask(task)
    setIsTaskModalOpen(true)
  }

  function closeTaskModal() {
    setIsTaskModalOpen(false)
    setEditingTask(undefined)
  }

  return (
    <div className="min-h-screen">
      <Header
        theme={theme}
        onToggleTheme={toggleTheme}
        onNewTask={openNewTaskModal}
      />

      <TaskDragProvider
        tasks={taskManager.tasks}
        onMoveTask={taskManager.moveTask}
      >
        <Dashboard
          getTasksByPosition={taskManager.getTasksByPosition}
          completedTasks={taskManager.completedTasks}
          onEditTask={openEditTaskModal}
          onDeleteTask={taskManager.deleteTask}
          onCompleteTask={taskManager.completeTask}
          onRestoreTask={taskManager.restoreTask}
          onToggleImportant={taskManager.toggleImportant}
          onToggleUrgent={taskManager.toggleUrgent}
        />
      </TaskDragProvider>

      {taskManager.lastDeletedTask && (
  <div
    role="status"
    className="fixed bottom-6 right-6
               flex items-center gap-4
               rounded-xl border p-4 shadow-lg"
    style={{
      backgroundColor: 'var(--color-surface)',
      borderColor: 'var(--color-border)',
    }}
  >
    <span className="text-sm">
      Task deleted.
    </span>

    <button
      type="button"
      onClick={taskManager.undoDelete}
      className="text-sm font-medium underline"
      style={{
        color: 'var(--color-accent)',
      }}
    >
      Undo
    </button>
  </div>
)}

      {isTaskModalOpen && (
        <TaskModal
          task={editingTask}
          onClose={closeTaskModal}
          onSubmit={(input) =>
            editingTask
              ? taskManager.updateTask(
                  editingTask.id,
                  input
                )
              : taskManager.addTask(input)
          }
        />
      )}
    </div>
  )
}

export default App
