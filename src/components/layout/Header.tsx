
import { Plus } from 'lucide-react'
import { ThemeToggle } from './ThemeToggle'
import type { Theme } from '../../hooks/useTheme'

interface HeaderProps {
  theme: Theme
  onToggleTheme: () => void
  onNewTask: () => void
}

export function Header({
  theme,
  onToggleTheme,
  onNewTask,
}: HeaderProps) {
  return (
    <header
      className="border-b"
      style={{
        borderColor: 'var(--color-border)',
      }}
    >
      <div
        className="mx-auto flex max-w-7xl flex-wrap
                   items-center justify-between
                   gap-4 px-6 py-6"
      >
        <div>
          <h1
            className="text-3xl font-bold
                       tracking-widest"
          >
            PRIORA
          </h1>

          <p
            className="mt-1 text-sm"
            style={{
              color: 'var(--color-text-secondary)',
            }}
          >
            Make space for what matters.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <ThemeToggle
            theme={theme}
            onToggle={onToggleTheme}
          />

          <button
            type="button"
            onClick={onNewTask}
            className="flex items-center gap-2
                       rounded-xl px-4 py-3
                       text-sm font-medium
                       transition-opacity
                       hover:opacity-85"
            style={{
              backgroundColor: 'var(--color-accent)',
              color: 'var(--color-background)',
            }}
          >
            <Plus size={18} aria-hidden="true" />
            New Task
          </button>
        </div>
      </div>
    </header>
  )
}
