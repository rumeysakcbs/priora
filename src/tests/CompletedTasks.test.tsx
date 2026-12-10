
import { describe, it, expect, vi } from 'vitest'

import {
  render,
  screen,
  fireEvent,
} from '@testing-library/react'

import { CompletedTasks } from '../components/tasks/CompletedTasks'

import type { Task } from '../interfaces/task'

const timestamp = '2026-12-10T10:00:00Z'

const completedTask: Task = {
  id: 'task-001',
  title: 'Prepare project report',
  isImportant: true,
  isUrgent: false,
  position: 'q2',
  isCompleted: true,
  createdAt: timestamp,
  updatedAt: timestamp,
  completedAt: timestamp,
}

function createCallbacks() {
  return {
    onRestoreTask: vi.fn(),
    onDeleteTask: vi.fn(),
  }
}

function expandSection() {
  fireEvent.click(
    screen.getByRole('button', {
      name: /Completed Tasks/,
    })
  )
}

describe('CompletedTasks Component', () => {
  it('renders the section heading', () => {
    render(
      <CompletedTasks
        tasks={[]}
        {...createCallbacks()}
      />
    )

    expect(
      screen.getByRole('heading', {
        name: /Completed Tasks/,
      })
    ).toBeInTheDocument()
  })

  it('starts in a collapsed state', () => {
    render(
      <CompletedTasks
        tasks={[completedTask]}
        {...createCallbacks()}
      />
    )

    expect(
      screen.getByRole('button', {
        name: /Completed Tasks/,
      })
    ).toHaveAttribute('aria-expanded', 'false')

    expect(
      screen.queryByRole('heading', {
        name: completedTask.title,
      })
    ).not.toBeInTheDocument()
  })

  it('expands and displays completed tasks', () => {
    render(
      <CompletedTasks
        tasks={[completedTask]}
        {...createCallbacks()}
      />
    )

    expandSection()

    expect(
      screen.getByRole('heading', {
        name: completedTask.title,
      })
    ).toBeVisible()
  })

  it('collapses an expanded section', () => {
    render(
      <CompletedTasks
        tasks={[completedTask]}
        {...createCallbacks()}
      />
    )

    expandSection()
    expandSection()

    expect(
      screen.getByRole('button', {
        name: /Completed Tasks/,
      })
    ).toHaveAttribute('aria-expanded', 'false')
  })

  it('displays an empty state', () => {
    render(
      <CompletedTasks
        tasks={[]}
        {...createCallbacks()}
      />
    )

    expandSection()

    expect(
      screen.getByText('No completed tasks yet.')
    ).toBeVisible()
  })

  it('displays the completed task count', () => {
    render(
      <CompletedTasks
        tasks={[completedTask]}
        {...createCallbacks()}
      />
    )

    expect(
      screen.getByRole('button', {
        name: /Completed Tasks 1/,
      })
    ).toBeInTheDocument()
  })

  it('calls the restore callback', () => {
    const callbacks = createCallbacks()

    render(
      <CompletedTasks
        tasks={[completedTask]}
        {...callbacks}
      />
    )

    expandSection()

    fireEvent.click(
      screen.getByRole('button', {
        name: `Restore ${completedTask.title}`,
      })
    )

    expect(
      callbacks.onRestoreTask
    ).toHaveBeenCalledWith(completedTask.id)
  })

  it('calls the delete callback', () => {
    const callbacks = createCallbacks()

    render(
      <CompletedTasks
        tasks={[completedTask]}
        {...callbacks}
      />
    )

    expandSection()

    fireEvent.click(
      screen.getByRole('button', {
        name: `Delete ${completedTask.title}`,
      })
    )

    expect(
      callbacks.onDeleteTask
    ).toHaveBeenCalledWith(completedTask.id)
  })
})

