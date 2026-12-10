
import { useState } from 'react'

import { useTheme } from './hooks/useTheme'
import { useTasks } from './hooks/useTasks'

import { Header } from './components/layout/Header'
import { TaskModal } from './components/tasks/TaskModal'
import { Dashboard } from './pages/Dashboard'

import type { Task } from './interfaces/task'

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

      <Dashboard
        tasks={taskManager.getTasksByPosition('inbox')}
        onEditTask={openEditTaskModal}
      />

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
