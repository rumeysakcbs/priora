
import { describe, it, expect } from 'vitest'

import {
  render,
  screen,
  fireEvent,
  within,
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

describe('Task Card Integration', () => {
  it('toggles the Important label', () => {
    render(<App />)

    createTask('Prepare report')

    const checkbox = screen.getByRole(
      'checkbox',
      { name: 'Important' }
    )

    expect(checkbox).not.toBeChecked()

    fireEvent.click(checkbox)

    expect(checkbox).toBeChecked()

    expect(
      screen.getByRole('heading', {
        name: 'Prepare report',
      })
    ).toBeInTheDocument()
  })

  it('toggles the Urgent label', () => {
    render(<App />)

    createTask('Prepare report')

    const checkbox = screen.getByRole(
      'checkbox',
      { name: 'Urgent' }
    )

    expect(checkbox).not.toBeChecked()

    fireEvent.click(checkbox)

    expect(checkbox).toBeChecked()

    expect(
      screen.getByRole('checkbox', {
        name: 'Important',
      })
    ).not.toBeChecked()
  })

  it('deletes and restores a task using Undo', () => {
    render(<App />)

    createTask('Prepare report')

    fireEvent.click(
      screen.getByRole('button', {
        name: 'Delete Prepare report',
      })
    )

    expect(
      screen.queryByRole('heading', {
        name: 'Prepare report',
      })
    ).not.toBeInTheDocument()

    fireEvent.click(
      screen.getByRole('button', {
        name: 'Undo',
      })
    )

    expect(
      screen.getByRole('heading', {
        name: 'Prepare report',
      })
    ).toBeInTheDocument()
  })

  it('removes a completed task from Inbox', () => {
    render(<App />)

    createTask('Prepare report')

    fireEvent.click(
      screen.getByRole('button', {
        name: 'Complete Prepare report',
      })
    )

    expect(
      screen.queryByRole('heading', {
        name: 'Prepare report',
      })
    ).not.toBeInTheDocument()

    expect(
      screen.getByText('Your inbox is empty.')
    ).toBeInTheDocument()
  })
})


describe('Completed Tasks Integration', () => {
  it('displays completed tasks in the completed section', () => {
    render(<App />)

    createTask('Prepare report')

    fireEvent.click(
      screen.getByRole('button', {
        name: 'Complete Prepare report',
      })
    )

    const inbox = screen.getByRole('region', {
      name: 'Task Inbox',
    })

    expect(
      within(inbox).queryByRole('heading', {
        name: 'Prepare report',
      })
    ).not.toBeInTheDocument()

    fireEvent.click(
      screen.getByRole('button', {
        name: /Completed Tasks/,
      })
    )

    const completed = screen.getByRole('region', {
      name: 'Completed Tasks',
    })

    expect(
      within(completed).getByRole('heading', {
        name: 'Prepare report',
      })
    ).toBeVisible()
  })

  it('restores a completed task to Inbox', () => {
    render(<App />)

    createTask('Prepare report')

    fireEvent.click(
      screen.getByRole('button', {
        name: 'Complete Prepare report',
      })
    )

    fireEvent.click(
      screen.getByRole('button', {
        name: /Completed Tasks/,
      })
    )

    fireEvent.click(
      screen.getByRole('button', {
        name: 'Restore Prepare report',
      })
    )

    const inbox = screen.getByRole('region', {
      name: 'Task Inbox',
    })

    expect(
      within(inbox).getByRole('heading', {
        name: 'Prepare report',
      })
    ).toBeVisible()

    expect(
      screen.getByText('No completed tasks yet.')
    ).toBeVisible()
  })

  it('deletes and restores a completed task using Undo', () => {
    render(<App />)

    createTask('Prepare report')

    fireEvent.click(
      screen.getByRole('button', {
        name: 'Complete Prepare report',
      })
    )

    fireEvent.click(
      screen.getByRole('button', {
        name: /Completed Tasks/,
      })
    )

    fireEvent.click(
      screen.getByRole('button', {
        name: 'Delete Prepare report',
      })
    )

    expect(
      screen.getByText('No completed tasks yet.')
    ).toBeVisible()

    fireEvent.click(
      screen.getByRole('button', {
        name: 'Undo',
      })
    )

    const completed = screen.getByRole('region', {
      name: 'Completed Tasks',
    })

    expect(
      within(completed).getByRole('heading', {
        name: 'Prepare report',
      })
    ).toBeVisible()
  })
})


describe('Dashboard Integration', () => {
  it('renders the three main dashboard regions', () => {
    render(<App />)

    expect(
      screen.getByRole('region', {
        name: 'Task Inbox',
      })
    ).toBeInTheDocument()

    expect(
      screen.getByRole('region', {
        name: 'Priority Matrix',
      })
    ).toBeInTheDocument()

    expect(
      screen.getByRole('region', {
        name: 'Completed Tasks',
      })
    ).toBeInTheDocument()
  })

  it('creates new tasks in Inbox', () => {
    render(<App />)

    createTask('Prepare report')

    const inbox = screen.getByRole('region', {
      name: 'Task Inbox',
    })

    const matrix = screen.getByRole('region', {
      name: 'Priority Matrix',
    })

    expect(
      within(inbox).getByRole('heading', {
        name: 'Prepare report',
      })
    ).toBeVisible()

    expect(
      within(matrix).queryByRole('heading', {
        name: 'Prepare report',
      })
    ).not.toBeInTheDocument()
  })
})

it('renders a drag handle for new Inbox tasks', () => {
  render(<App />)

  createTask('Prepare report')

  const inbox = screen.getByRole('region', {
    name: 'Task Inbox',
  })

  expect(
    within(inbox).getByRole('button', {
      name: 'Drag Prepare report',
    })
  ).toBeVisible()
})
