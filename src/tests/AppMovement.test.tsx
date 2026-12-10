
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
  within,
} from '@testing-library/react'

import type { ReactNode } from 'react'

import type {
  Task,
  TaskPosition,
} from '../interfaces/task'

import App from '../App'

import {
  loadStoredTasks,
} from '../services/taskStorage'

vi.mock(
  '../components/dnd/TaskDragProvider',
  async () => {
    const { DragDropProvider } =
      await import('@dnd-kit/react')

    return {
      TaskDragProvider: ({
        children,
        tasks,
        onMoveTask,
      }: {
        children: ReactNode
        tasks: Task[]
        onMoveTask: (
          id: string,
          position: TaskPosition
        ) => void
      }) => {
        const activeTask = tasks.find(
          (task) => !task.isCompleted
        )

        function moveTo(
          position: TaskPosition
        ) {
          if (
            activeTask &&
            activeTask.position !== position
          ) {
            onMoveTask(
              activeTask.id,
              position
            )
          }
        }

        return (
          <DragDropProvider>
            {children}

            <button
              onClick={() => moveTo('q1')}
            >
              Simulate move to Do First
            </button>

            <button
              onClick={() => moveTo('q2')}
            >
              Simulate move to Schedule
            </button>

            <button
              onClick={() => moveTo('q3')}
            >
              Simulate move to Delegate
            </button>

            <button
              onClick={() => moveTo('q4')}
            >
              Simulate move to Eliminate
            </button>

            <button
              onClick={() => moveTo('inbox')}
            >
              Simulate move to Inbox
            </button>
          </DragDropProvider>
        )
      },
    }
  }
)

function createTask(
  title = 'Prepare report'
) {
  fireEvent.click(
    screen.getByRole('button', {
      name: 'New Task',
    })
  )

  fireEvent.change(
    screen.getByLabelText('Task title *'),
    {
      target: { value: title },
    }
  )

  fireEvent.click(
    screen.getByRole('button', {
      name: 'Create Task',
    })
  )
}

function moveTo(destination: string) {
  fireEvent.click(
    screen.getByRole('button', {
      name: `Simulate move to ${destination}`,
    })
  )
}

describe('App Movement Integration', () => {
  it('moves a task from Inbox to Schedule', () => {
    render(<App />)

    createTask()

    moveTo('Schedule')

    const inbox = screen.getByRole(
      'region',
      { name: 'Task Inbox' }
    )

    const schedule = screen.getByRole(
      'region',
      { name: 'Schedule' }
    )

    expect(
      within(inbox).queryByRole('heading', {
        name: 'Prepare report',
      })
    ).not.toBeInTheDocument()

    expect(
      within(schedule).getByRole('heading', {
        name: 'Prepare report',
      })
    ).toBeInTheDocument()
  })

  it('displays a movement notification', () => {
    render(<App />)

    createTask()

    moveTo('Schedule')

    expect(
      screen.getByText(
        'Task moved to Schedule.'
      )
    ).toBeInTheDocument()
  })

  it('moves a task back to Inbox', () => {
    render(<App />)

    createTask()

    moveTo('Schedule')
    moveTo('Inbox')

    const inbox = screen.getByRole(
      'region',
      { name: 'Task Inbox' }
    )

    expect(
      within(inbox).getByRole('heading', {
        name: 'Prepare report',
      })
    ).toBeInTheDocument()

    expect(
      screen.getByText(
        'Task moved to Inbox.'
      )
    ).toBeInTheDocument()
  })

  it('updates the message after another movement', () => {
    render(<App />)

    createTask()

    moveTo('Schedule')
    moveTo('Delegate')

    expect(
      screen.queryByText(
        'Task moved to Schedule.'
      )
    ).not.toBeInTheDocument()

    expect(
      screen.getByText(
        'Task moved to Delegate.'
      )
    ).toBeInTheDocument()
  })

  it('allows dismissal of movement notifications', () => {
    render(<App />)

    createTask()

    moveTo('Do First')

    fireEvent.click(
      screen.getByRole('button', {
        name: 'Dismiss notification',
      })
    )

    expect(
      screen.queryByText(
        'Task moved to Do First.'
      )
    ).not.toBeInTheDocument()
  })

  it('preserves labels during movement', () => {
    render(<App />)

    createTask()

    fireEvent.click(
      screen.getByRole('checkbox', {
        name: 'Important',
      })
    )

    moveTo('Eliminate')

    const quadrant = screen.getByRole(
      'region',
      { name: 'Eliminate' }
    )

    expect(
      within(quadrant).getByRole(
        'checkbox',
        { name: 'Important' }
      )
    ).toBeChecked()

    expect(
      within(quadrant).getByRole(
        'checkbox',
        { name: 'Urgent' }
      )
    ).not.toBeChecked()
  })

  it('persists the updated task position', () => {
    render(<App />)

    createTask()

    moveTo('Delegate')

    expect(loadStoredTasks()).toEqual([
      expect.objectContaining({
        title: 'Prepare report',
        position: 'q3',
      }),
    ])
  })

  it('prioritizes Undo over movement notifications', () => {
    render(<App />)

    createTask('First task')
    createTask('Second task')

    moveTo('Schedule')

    fireEvent.click(
      screen.getByRole('button', {
        name: 'Delete Second task',
      })
    )

    expect(
      screen.getByText('Task deleted.')
    ).toBeInTheDocument()

    expect(
      screen.getByRole('button', {
        name: 'Undo',
      })
    ).toBeInTheDocument()

    expect(
      screen.queryByText(
        'Task moved to Schedule.'
      )
    ).not.toBeInTheDocument()
  })
})
