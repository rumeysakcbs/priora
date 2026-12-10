
import { useState } from 'react'

import { useTheme } from './hooks/useTheme'
import { useTasks } from './hooks/useTasks'
import { useToast } from './hooks/useToast'

import { Header } from './components/layout/Header'
import { TaskModal } from './components/tasks/TaskModal'
import { TaskDragProvider } from './components/dnd/TaskDragProvider'
import { Toast } from './components/ui/Toast'

import { Dashboard } from './pages/Dashboard'
import { QUADRANTS } from './constants/quadrants'

import type {
  Task,
  TaskPosition,
} from './interfaces/task'
import { StorageErrorBanner } from './components/ui/StorageErrorBanner'

function App() {
  const { theme, toggleTheme } = useTheme()
  const taskManager = useTasks()

  const {
    message,
    showToast,
    dismissToast,
  } = useToast()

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

  function handleMoveTask(
    id: string,
    position: TaskPosition
  ) {
    taskManager.moveTask(id, position)

    const destination =
      position === 'inbox'
        ? 'Inbox'
        : QUADRANTS.find(
            (quadrant) => quadrant.id === position
          )?.title

    if (destination) {
      showToast(
        `Task moved to ${destination}.`
      )
    }
  }

  return (
    <div className="min-h-screen">
      <Header
        theme={theme}
        onToggleTheme={toggleTheme}
        onNewTask={openNewTaskModal}
      />
      {taskManager.storageError && (
        <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6">
           <StorageErrorBanner
              error={taskManager.storageError}
              onRetry={taskManager.retrySave}
    />
  </div>
)}

      <TaskDragProvider
        tasks={taskManager.tasks}
        onMoveTask={handleMoveTask}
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

      {/* Task movement notification */}

      {message && !taskManager.lastDeletedTask && (
        <div
          className="fixed bottom-6 right-6
                     z-50 max-w-[calc(100%-3rem)]"
        >
          <Toast
            message={message}
            onClose={dismissToast}
          />
        </div>
      )}

      {/* Delete and Undo notification */}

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

      {/* Task creation and editing modal */}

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
