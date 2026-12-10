
import { describe, it, expect, vi } from 'vitest'

import {
  render,
  screen,
  fireEvent,
} from '@testing-library/react'

import { DragDropProvider } from '@dnd-kit/react'

import { DraggableTaskCard } from '../components/dnd/DraggableTaskCard'

import type { Task } from '../interfaces/task'

const timestamp = '2026-12-10T10:00:00Z'

const sampleTask: Task = {
  id: 'task-001',
  title: 'Prepare report',
  description: 'Complete documentation.',
  isImportant: false,
  isUrgent: false,
  position: 'inbox',
  isCompleted: false,
  createdAt: timestamp,
  updatedAt: timestamp,
}

function renderCard() {
  const callbacks = {
    onEdit: vi.fn(),
    onDelete: vi.fn(),
    onComplete: vi.fn(),
    onToggleImportant: vi.fn(),
    onToggleUrgent: vi.fn(),
  }

  render(
    <DragDropProvider>
      <DraggableTaskCard
        task={sampleTask}
        {...callbacks}
      />
    </DragDropProvider>
  )

  return callbacks
}

describe('DraggableTaskCard Component', () => {
  it('renders the original task content', () => {
    renderCard()

    expect(
      screen.getByRole('heading', {
        name: sampleTask.title,
      })
    ).toBeVisible()
  })

  it('renders an accessible drag handle', () => {
    renderCard()

    expect(
      screen.getByRole('button', {
        name: `Drag ${sampleTask.title}`,
      })
    ).toBeVisible()
  })

  it('starts in a non-dragging state', () => {
    renderCard()

    const handle = screen.getByRole('button', {
      name: `Drag ${sampleTask.title}`,
    })

    const wrapper = handle.closest(
      '[data-dragging]'
    )

    expect(wrapper).toHaveAttribute(
      'data-dragging',
      'false'
    )
  })

  it('preserves the edit action', () => {
    const callbacks = renderCard()

    fireEvent.click(
      screen.getByRole('button', {
        name: `Edit ${sampleTask.title}`,
      })
    )

    expect(
      callbacks.onEdit
    ).toHaveBeenCalledWith(sampleTask)
  })

  it('preserves the Important checkbox action', () => {
    const callbacks = renderCard()

    fireEvent.click(
      screen.getByRole('checkbox', {
        name: 'Important',
      })
    )

    expect(
      callbacks.onToggleImportant
    ).toHaveBeenCalledWith(sampleTask.id)
  })

  it('preserves the complete action', () => {
    const callbacks = renderCard()

    fireEvent.click(
      screen.getByRole('button', {
        name: `Complete ${sampleTask.title}`,
      })
    )

    expect(
      callbacks.onComplete
    ).toHaveBeenCalledWith(sampleTask.id)
  })

  it('preserves the delete action', () => {
    const callbacks = renderCard()

    fireEvent.click(
      screen.getByRole('button', {
        name: `Delete ${sampleTask.title}`,
      })
    )

    expect(
      callbacks.onDelete
    ).toHaveBeenCalledWith(sampleTask.id)
  })
})
