
import { useEffect, useState } from 'react'

export type Theme = 'light' | 'dark'

const THEME_STORAGE_KEY = 'priora.theme'

function getInitialTheme(): Theme {
  try {
    const savedTheme = localStorage.getItem(
      THEME_STORAGE_KEY
    )

    if (savedTheme === 'light' || savedTheme === 'dark') {
      return savedTheme
    }
  } catch {
    // Storage may be unavailable.
  }

  const prefersDark = window.matchMedia(
    '(prefers-color-scheme: dark)'
  ).matches

  return prefersDark ? 'dark' : 'light'
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(
    getInitialTheme
  )

  useEffect(() => {
    document.documentElement.dataset.theme = theme

    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme)
    } catch {
      // Theme remains active for the current session.
    }
  }, [theme])

  function toggleTheme() {
    setTheme((previousTheme) =>
      previousTheme === 'light' ? 'dark' : 'light'
    )
  }

  return {
    theme,
    setTheme,
    toggleTheme,
  }
}
