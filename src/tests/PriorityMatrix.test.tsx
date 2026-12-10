
import { describe, it, expect, vi } from 'vitest'

import {
  render as rtlRender,
  screen,
  within,
  fireEvent,
} from '@testing-library/react'

import { PriorityMatrix } from '../components/matrix/PriorityMatrix'

import { QUADRANTS } from '../constants/quadrants'

import type {
  Task,
  TaskPosition,
} from '../interfaces/task'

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

const baseTask: Task = {
  id: 'task-001',
  title: 'Prepare report',
  isImportant: false,
  isUrgent: false,
  position: 'q1',
  isCompleted: false,
  createdAt: timestamp,
  updatedAt: timestamp,
}

const sampleTasks: Task[] = [
  baseTask,
  {
    ...baseTask,
    id: 'task-002',
    title: 'Study English',
    position: 'q2',
  },
  {
    ...baseTask,
    id: 'task-003',
    title: 'Read a book',
    position: 'inbox',
  },
  {
    ...baseTask,
    id: 'task-004',
    title: 'Review notes',
    isCompleted: true,
    completedAt: timestamp,
  },
]

function createProps(tasks: Task[] = []) {
  return {
    getTasksByPosition: (
      position: TaskPosition
    ) =>
      tasks.filter(
        (task) =>
          task.position === position &&
          !task.isCompleted
      ),

    onEditTask: vi.fn(),
    onDeleteTask: vi.fn(),
    onCompleteTask: vi.fn(),
    onToggleImportant: vi.fn(),
    onToggleUrgent: vi.fn(),
  }
}

describe('PriorityMatrix Component', () => {
  it('renders the Priority Matrix region', () => {
    render(
      <PriorityMatrix {...createProps()} />
    )

    expect(
      screen.getByRole('region', {
        name: 'Priority Matrix',
      })
    ).toBeInTheDocument()
  })

  it('renders all four quadrants', () => {
    render(
      <PriorityMatrix {...createProps()} />
    )

    QUADRANTS.forEach((quadrant) => {
      expect(
        screen.getByRole('heading', {
          name: quadrant.title,
        })
      ).toBeInTheDocument()
    })
  })

  it('renders tasks in their correct quadrants', () => {
    render(
      <PriorityMatrix
        {...createProps(sampleTasks)}
      />
    )

    const q1 = screen.getByRole('region', {
      name: 'Do First',
    })

    const q2 = screen.getByRole('region', {
      name: 'Schedule',
    })

    expect(
      within(q1).getByRole('heading', {
        name: 'Prepare report',
      })
    ).toBeVisible()

    expect(
      within(q2).getByRole('heading', {
        name: 'Study English',
      })
    ).toBeVisible()
  })

  it('does not display Inbox tasks', () => {
    render(
      <PriorityMatrix
        {...createProps(sampleTasks)}
      />
    )

    expect(
      screen.queryByRole('heading', {
        name: 'Read a book',
      })
    ).not.toBeInTheDocument()
  })

  it('does not display completed tasks', () => {
    render(
      <PriorityMatrix
        {...createProps(sampleTasks)}
      />
    )

    expect(
      screen.queryByRole('heading', {
        name: 'Review notes',
      })
    ).not.toBeInTheDocument()
  })

  it('displays correct task counts', () => {
    render(
      <PriorityMatrix
        {...createProps(sampleTasks)}
      />
    )

    const q1 = screen.getByRole('region', {
      name: 'Do First',
    })

    const q3 = screen.getByRole('region', {
      name: 'Delegate',
    })

    expect(
      within(q1).getByText('1 task')
    ).toBeInTheDocument()

    expect(
      within(q3).getByText('0 tasks')
    ).toBeInTheDocument()
  })

  it('forwards task actions to the parent', () => {
    const props = createProps(sampleTasks)

    render(<PriorityMatrix {...props} />)

    fireEvent.click(
      screen.getByRole('button', {
        name: 'Complete Prepare report',
      })
    )

    expect(
      props.onCompleteTask
    ).toHaveBeenCalledWith(baseTask.id)
  })

  it('preserves labels independently of task position', () => {
    render(
      <PriorityMatrix
        {...createProps(sampleTasks)}
      />
    )

    const q1 = screen.getByRole('region', {
      name: 'Do First',
    })

    expect(
      within(q1).getByRole('checkbox', {
        name: 'Important',
      })
    ).not.toBeChecked()

    expect(
      within(q1).getByRole('checkbox', {
        name: 'Urgent',
      })
    ).not.toBeChecked()
  })
})
