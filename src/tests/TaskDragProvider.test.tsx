
import {
  describe,
  it,
  expect,
  vi,
} from 'vitest'

import {
  render,
  screen,
  fireEvent,
} from '@testing-library/react'

import type { ReactNode } from 'react'

import {
  TaskDragProvider,
} from '../components/dnd/TaskDragProvider'

import type { Task } from '../interfaces/task'

type MockDragEvent = {
  canceled: boolean
  operation: {
    source: { id: string } | null
    target: { id: string } | null
  }
}

vi.mock('@dnd-kit/react', () => ({
  DragDropProvider: ({
    children,
    onDragEnd,
  }: {
    children: ReactNode
    onDragEnd: (event: MockDragEvent) => void
  }) => {
    function simulateDrag(
      sourceId: string | null,
      targetId: string | null,
      canceled = false
    ) {
      onDragEnd({
        canceled,
        operation: {
          source:
            sourceId === null
              ? null
              : { id: sourceId },

          target:
            targetId === null
              ? null
              : { id: targetId },
        },
      })
    }

    return (
      <>
        {children}

        <button
          onClick={() =>
            simulateDrag('task-001', 'q2')
          }
        >
          Valid drag
        </button>

        <button
          onClick={() =>
            simulateDrag(
              'task-001',
              'q2',
              true
            )
          }
        >
          Canceled drag
        </button>

        <button
          onClick={() =>
            simulateDrag('task-001', null)
          }
        >
          Missing target
        </button>

        <button
          onClick={() =>
            simulateDrag(null, 'q2')
          }
        >
          Missing source
        </button>

        <button
          onClick={() =>
            simulateDrag('task-001', 'q9')
          }
        >
          Invalid target
        </button>

        <button
          onClick={() =>
            simulateDrag(
              'unknown-task',
              'q2'
            )
          }
        >
          Unknown task
        </button>

        <button
          onClick={() =>
            simulateDrag(
              'task-001',
              'inbox'
            )
          }
        >
          Same position
        </button>
      </>
    )
  },
}))

const timestamp =
  '2026-12-10T10:00:00.000Z'

const sampleTask: Task = {
  id: 'task-001',
  title: 'Prepare report',
  isImportant: false,
  isUrgent: false,
  position: 'inbox',
  isCompleted: false,
  createdAt: timestamp,
  updatedAt: timestamp,
}

function setup(
  tasks: Task[] = [sampleTask]
) {
  const onMoveTask = vi.fn()

  render(
    <TaskDragProvider
      tasks={tasks}
      onMoveTask={onMoveTask}
    >
      <div>Dashboard content</div>
    </TaskDragProvider>
  )

  return { onMoveTask }
}

describe('TaskDragProvider', () => {
  it('renders its children', () => {
    setup()

    expect(
      screen.getByText('Dashboard content')
    ).toBeInTheDocument()
  })

  it('moves a task after a valid drag', () => {
    const { onMoveTask } = setup()

    fireEvent.click(
      screen.getByRole('button', {
        name: 'Valid drag',
      })
    )

    expect(onMoveTask).toHaveBeenCalledTimes(1)

    expect(onMoveTask).toHaveBeenCalledWith(
      'task-001',
      'q2'
    )
  })

  it('ignores canceled drag operations', () => {
    const { onMoveTask } = setup()

    fireEvent.click(
      screen.getByRole('button', {
        name: 'Canceled drag',
      })
    )

    expect(onMoveTask).not.toHaveBeenCalled()
  })

  it('ignores drag operations without a target', () => {
    const { onMoveTask } = setup()

    fireEvent.click(
      screen.getByRole('button', {
        name: 'Missing target',
      })
    )

    expect(onMoveTask).not.toHaveBeenCalled()
  })

  it('ignores drag operations without a source', () => {
    const { onMoveTask } = setup()

    fireEvent.click(
      screen.getByRole('button', {
        name: 'Missing source',
      })
    )

    expect(onMoveTask).not.toHaveBeenCalled()
  })

  it('ignores invalid target positions', () => {
    const { onMoveTask } = setup()

    fireEvent.click(
      screen.getByRole('button', {
        name: 'Invalid target',
      })
    )

    expect(onMoveTask).not.toHaveBeenCalled()
  })

  it('ignores unknown tasks', () => {
    const { onMoveTask } = setup()

    fireEvent.click(
      screen.getByRole('button', {
        name: 'Unknown task',
      })
    )

    expect(onMoveTask).not.toHaveBeenCalled()
  })

  it('ignores movement to the current position', () => {
    const { onMoveTask } = setup()

    fireEvent.click(
      screen.getByRole('button', {
        name: 'Same position',
      })
    )

    expect(onMoveTask).not.toHaveBeenCalled()
  })

  it('prevents movement of completed tasks', () => {
    const completedTask: Task = {
      ...sampleTask,
      isCompleted: true,
      completedAt: timestamp,
    }

    const { onMoveTask } = setup([
      completedTask,
    ])

    fireEvent.click(
      screen.getByRole('button', {
        name: 'Valid drag',
      })
    )

    expect(onMoveTask).not.toHaveBeenCalled()
  })
})
