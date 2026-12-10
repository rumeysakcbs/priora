
import { useTheme } from './hooks/useTheme'
import { ThemeToggle } from './components/layout/ThemeToggle'

function App() {
  const { theme, toggleTheme } = useTheme()

  return (
    <main
      className="relative flex min-h-screen
                 items-center justify-center p-6"
    >
      <div className="absolute right-6 top-6">
        <ThemeToggle
          theme={theme}
          onToggle={toggleTheme}
        />
      </div>

      <section
        className="rounded-2xl border p-10
                   text-center shadow-sm"
        style={{
          backgroundColor: 'var(--color-surface)',
          borderColor: 'var(--color-border)',
        }}
      >
        <h1 className="text-5xl font-bold tracking-wide">
          PRIORA
        </h1>

        <p
          className="mt-4"
          style={{
            color: 'var(--color-text-secondary)',
          }}
        >
          Make space for what matters.
        </p>

        <button
          className="mt-6 rounded-lg px-6 py-3"
          style={{
            backgroundColor: 'var(--color-accent)',
            color: 'var(--color-background)',
          }}
        >
          Get Started
        </button>
      </section>
    </main>
  )
}

export default App
