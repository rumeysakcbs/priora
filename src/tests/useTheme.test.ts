
import { describe, it, expect } from 'vitest'
import { renderHook, act } from '@testing-library/react'

import { useTheme } from '../hooks/useTheme'

describe('Theme Management', () => {
  it('uses light mode by default when the system prefers light', () => {
    const { result } = renderHook(() => useTheme())

    expect(result.current.theme).toBe('light')
  })

  it('switches from light to dark mode', () => {
    const { result } = renderHook(() => useTheme())

    act(() => {
      result.current.toggleTheme()
    })

    expect(result.current.theme).toBe('dark')
  })

  it('switches from dark to light mode', () => {
    localStorage.setItem('priora.theme', 'dark')

    const { result } = renderHook(() => useTheme())

    act(() => {
      result.current.toggleTheme()
    })

    expect(result.current.theme).toBe('light')
  })

  it('saves the selected theme to LocalStorage', () => {
    const { result } = renderHook(() => useTheme())

    act(() => {
      result.current.toggleTheme()
    })

    expect(
      localStorage.getItem('priora.theme')
    ).toBe('dark')
  })

  it('loads the previously saved theme', () => {
    localStorage.setItem('priora.theme', 'dark')

    const { result } = renderHook(() => useTheme())

    expect(result.current.theme).toBe('dark')
  })

  it('updates the HTML data-theme attribute', () => {
    const { result } = renderHook(() => useTheme())

    act(() => {
      result.current.toggleTheme()
    })

    expect(
      document.documentElement.dataset.theme
    ).toBe('dark')
  })

  it('ignores an invalid saved theme', () => {
    localStorage.setItem('priora.theme', 'invalid')

    const { result } = renderHook(() => useTheme())

    expect(result.current.theme).toBe('light')
  })
})
