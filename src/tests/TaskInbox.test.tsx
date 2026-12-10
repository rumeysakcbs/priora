
import { describe, it, expect, vi } from 'vitest'

import {
  render as rtlRender,
  screen,
  fireEvent,
} from '@testing-library/react'

import { TaskInbox } from '../components/tasks/TaskInbox'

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
  position: 'inbox',
  isCompleted: false,
  createdAt: timestamp,
  updatedAt: timestamp,
}

function createCallbacks() {
  return {
    onEditTask: vi.fn(),
    onDeleteTask: vi.fn(),
    onCompleteTask: vi.fn(),
    onToggleImportant: vi.fn(),
    onToggleUrgent: vi.fn(),
  }
}

describe('TaskInbox Component', () => {
  it('renders the Inbox heading', () => {
    render(
      <TaskInbox
        tasks={[]}
        {...createCallbacks()}
      />
    )

    expect(
      screen.getByRole('heading', {
        name: 'Inbox',
      })
    ).toBeInTheDocument()
  })

  it('displays an empty state when no tasks exist', () => {
    render(
      <TaskInbox
        tasks={[]}
        {...createCallbacks()}
      />
    )

    expect(
      screen.getByText('Your inbox is empty.')
    ).toBeInTheDocument()

    expect(
      screen.getByText('0 tasks')
    ).toBeInTheDocument()
  })

  it('renders an existing task', () => {
    render(
      <TaskInbox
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

  it('displays the singular task count', () => {
    render(
      <TaskInbox
        tasks={[sampleTask]}
        {...createCallbacks()}
      />
    )

    expect(
      screen.getByText('1 task')
    ).toBeInTheDocument()
  })

  it('displays the correct multiple task count', () => {
    render(
      <TaskInbox
        tasks={[
          sampleTask,
          {
            ...sampleTask,
            id: 'task-002',
            title: 'Study English',
          },
        ]}
        {...createCallbacks()}
      />
    )

    expect(
      screen.getByText('2 tasks')
    ).toBeInTheDocument()
  })

  it('hides the empty state when tasks exist', () => {
    render(
      <TaskInbox
        tasks={[sampleTask]}
        {...createCallbacks()}
      />
    )

    expect(
      screen.queryByText('Your inbox is empty.')
    ).not.toBeInTheDocument()
  })

  it('forwards the complete task action', () => {
    const callbacks = createCallbacks()

    render(
      <TaskInbox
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

it('registers Inbox as a drop target', () => {
  render(
    <TaskInbox
      tasks={[]}
      {...createCallbacks()}
    />
  )

  expect(
    screen.getByRole('region', {
      name: 'Task Inbox',
    })
  ).toHaveAttribute(
    'data-drop-target',
    'false'
  )
})