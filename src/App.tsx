
import { useState } from 'react'

import { useTheme } from './hooks/useTheme'
import { Header } from './components/layout/Header'
import { Dashboard } from './pages/Dashboard'

function App() {
  const { theme, toggleTheme } = useTheme()

  const [isTaskModalOpen, setIsTaskModalOpen] =
    useState(false)

  return (
    <div className="min-h-screen">
      <Header
        theme={theme}
        onToggleTheme={toggleTheme}
        onNewTask={() => setIsTaskModalOpen(true)}
      />

      <Dashboard />

      {isTaskModalOpen && (
        <div
          className="mx-auto max-w-7xl px-6"
        >
          <div
            className="rounded-xl border p-4"
            style={{
              backgroundColor: 'var(--color-surface)',
              borderColor: 'var(--color-border)',
            }}
          >
            <p>Task creation form coming soon.</p>

            <button
              type="button"
              className="mt-3 underline"
              onClick={() => setIsTaskModalOpen(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
