
import { describe, it, expect, vi } from 'vitest'

import {
  render as rtlRender,
  screen,
  fireEvent,
} from '@testing-library/react'

import { Quadrant } from '../components/matrix/Quadrant'

import { QUADRANTS } from '../constants/quadrants'

import type { Task } from '../interfaces/task'

import { DragDropProvider } from '@dnd-kit/react'

import type { ReactNode } from 'react'

function render(ui: ReactNode) {
  return rtlRender(
    <DragDropProvider>
      {ui}
    </DragDropProvider>
  )
}

const timestamp = '2026-12-10T10:00:00Z'

const sampleTask: Task = {
  id: 'task-001',
  title: 'Prepare project report',
  description: 'Complete documentation.',
  isImportant: false,
  isUrgent: false,
  position: 'q1',
  isCompleted: false,
  createdAt: timestamp,
  updatedAt: timestamp,
}

const config = QUADRANTS[0]!

function createCallbacks() {
  return {
    onEditTask: vi.fn(),
    onDeleteTask: vi.fn(),
    onCompleteTask: vi.fn(),
    onToggleImportant: vi.fn(),
    onToggleUrgent: vi.fn(),
  }
}

describe('Quadrant Component', () => {
  it('renders the quadrant heading', () => {
    render(
      <Quadrant
        config={config}
        tasks={[]}
        {...createCallbacks()}
      />
    )

    expect(
      screen.getByRole('heading', {
        name: 'Do First',
      })
    ).toBeInTheDocument()
  })

  it('renders the quadrant description', () => {
    render(
      <Quadrant
        config={config}
        tasks={[]}
        {...createCallbacks()}
      />
    )

    expect(
      screen.getByText('Important & Urgent')
    ).toBeInTheDocument()
  })

  it('renders an empty state', () => {
    render(
      <Quadrant
        config={config}
        tasks={[]}
        {...createCallbacks()}
      />
    )

    expect(
      screen.getByText('No tasks yet.')
    ).toBeInTheDocument()
  })

  it('renders tasks inside the quadrant', () => {
    render(
      <Quadrant
        config={config}
        tasks={[sampleTask]}
        {...createCallbacks()}
      />
    )

    expect(
      screen.getByRole('heading', {
        name: sampleTask.title,
      })
    ).toBeInTheDocument()
  })

  it('displays the correct task count', () => {
    render(
      <Quadrant
        config={config}
        tasks={[sampleTask]}
        {...createCallbacks()}
      />
    )

    expect(
      screen.getByText('1 task')
    ).toBeInTheDocument()
  })

  it('preserves task labels regardless of quadrant', () => {
    render(
      <Quadrant
        config={config}
        tasks={[sampleTask]}
        {...createCallbacks()}
      />
    )

    expect(
      screen.getByRole('checkbox', {
        name: 'Important',
      })
    ).not.toBeChecked()

    expect(
      screen.getByRole('checkbox', {
        name: 'Urgent',
      })
    ).not.toBeChecked()
  })

  it('forwards the edit action', () => {
    const callbacks = createCallbacks()

    render(
      <Quadrant
        config={config}
        tasks={[sampleTask]}
        {...callbacks}
      />
    )

    fireEvent.click(
      screen.getByRole('button', {
        name: `Edit ${sampleTask.title}`,
      })
    )

    expect(
      callbacks.onEditTask
    ).toHaveBeenCalledWith(sampleTask)
  })

  it('forwards the complete action', () => {
    const callbacks = createCallbacks()

    render(
      <Quadrant
        config={config}
        tasks={[sampleTask]}
        {...callbacks}
      />
    )

    fireEvent.click(
      screen.getByRole('button', {
        name: `Complete ${sampleTask.title}`,
      })
    )

    expect(
      callbacks.onCompleteTask
    ).toHaveBeenCalledWith(sampleTask.id)
  })
})

it('renders the initial drop target state', () => {
  render(
    <Quadrant
      config={config}
      tasks={[]}
      {...createCallbacks()}
    />
  )

  expect(
    screen.getByRole('region', {
      name: config.title,
    })
  ).toHaveAttribute(
    'data-drop-target',
    'false'
  )
})