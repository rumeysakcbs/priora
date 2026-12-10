
import { describe, it, expect, vi } from 'vitest'
import {
  render,
  screen,
  fireEvent,
} from '@testing-library/react'

import { Header } from '../components/layout/Header'

describe('Header Component', () => {
  it('renders the application branding', () => {
    render(
      <Header
        theme="light"
        onToggleTheme={vi.fn()}
        onNewTask={vi.fn()}
      />
    )

    expect(
      screen.getByText('PRIORA')
    ).toBeInTheDocument()
  })

  it('calls onNewTask when New Task is clicked', () => {
    const onNewTask = vi.fn()

    render(
      <Header
        theme="light"
        onToggleTheme={vi.fn()}
        onNewTask={onNewTask}
      />
    )

    fireEvent.click(
      screen.getByRole('button', {
        name: 'New Task',
      })
    )

    expect(onNewTask).toHaveBeenCalledTimes(1)
  })

  it('calls onToggleTheme when theme button is clicked', () => {
    const onToggleTheme = vi.fn()

    render(
      <Header
        theme="light"
        onToggleTheme={onToggleTheme}
        onNewTask={vi.fn()}
      />
    )

    fireEvent.click(
      screen.getByRole('button', {
        name: 'Switch to dark mode',
      })
    )

    expect(onToggleTheme).toHaveBeenCalledTimes(1)
  })

  it('renders the correct theme button in dark mode', () => {
    render(
      <Header
        theme="dark"
        onToggleTheme={vi.fn()}
        onNewTask={vi.fn()}
      />
    )

    expect(
      screen.getByRole('button', {
        name: 'Switch to light mode',
      })
    ).toBeInTheDocument()
  })
})
