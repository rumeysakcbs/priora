
import { describe, it, expect } from 'vitest'

import {
  render,
  screen,
  fireEvent,
} from '@testing-library/react'

import App from '../App'

function openNewTask() {
  fireEvent.click(
    screen.getByRole('button', {
      name: 'New Task',
    })
  )
}

function createTask(title: string) {
  openNewTask()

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

describe('PRIORA Application', () => {
  it('renders the application title', () => {
    render(<App />)

    expect(
      screen.getByRole('heading', {
        name: 'PRIORA',
      })
    ).toBeInTheDocument()
  })

  it('renders the application slogan', () => {
    render(<App />)

    expect(
      screen.getByText('Make space for what matters.')
    ).toBeInTheDocument()
  })

  it('renders the New Task button', () => {
    render(<App />)

    expect(
      screen.getByRole('button', {
        name: 'New Task',
      })
    ).toBeInTheDocument()
  })

  it('renders the dashboard heading', () => {
    render(<App />)

    expect(
      screen.getByRole('heading', {
        name: 'Your priorities',
      })
    ).toBeInTheDocument()
  })

  it('opens the task creation modal', () => {
    render(<App />)

    openNewTask()

    expect(
      screen.getByRole('dialog', {
        name: 'New Task',
      })
    ).toBeInTheDocument()
  })

  it('closes the modal when Cancel is clicked', () => {
    render(<App />)

    openNewTask()

    fireEvent.click(
      screen.getByRole('button', {
        name: 'Cancel',
      })
    )

    expect(
      screen.queryByRole('dialog')
    ).not.toBeInTheDocument()
  })

  it('changes the application theme', () => {
    render(<App />)

    fireEvent.click(
      screen.getByRole('button', {
        name: 'Switch to dark mode',
      })
    )

    expect(
      document.documentElement.dataset.theme
    ).toBe('dark')
  })

  it('rejects a task with an empty title', () => {
    render(<App />)

    openNewTask()

    fireEvent.click(
      screen.getByRole('button', {
        name: 'Create Task',
      })
    )

    expect(
      screen.getByText('Task title is required.')
    ).toBeInTheDocument()

    expect(
      screen.getByRole('dialog')
    ).toBeInTheDocument()
  })

  it('creates a new task and displays it in Inbox', () => {
    render(<App />)

    createTask('Prepare project report')

    expect(
      screen.getByRole('heading', {
        name: 'Prepare project report',
      })
    ).toBeInTheDocument()

    expect(
      screen.queryByRole('dialog')
    ).not.toBeInTheDocument()
  })

  it('edits an existing task', () => {
    render(<App />)

    createTask('Prepare project report')

    fireEvent.click(
      screen.getByRole('button', {
        name: 'Edit Prepare project report',
      })
    )

    expect(
      screen.getByLabelText('Task title *')
    ).toHaveValue('Prepare project report')

    fireEvent.change(
      screen.getByLabelText('Task title *'),
      {
        target: {
          value: 'Updated project report',
        },
      }
    )

    fireEvent.click(
      screen.getByRole('button', {
        name: 'Save Changes',
      })
    )

    expect(
      screen.getByRole('heading', {
        name: 'Updated project report',
      })
    ).toBeInTheDocument()

    expect(
      screen.queryByRole('heading', {
        name: 'Prepare project report',
      })
    ).not.toBeInTheDocument()
  })
})
