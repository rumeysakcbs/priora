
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

import {
  TaskForm,
} from '../components/tasks/TaskForm'

import {
  validateTaskInput,
} from '../utils/validation'

import type {
  Task,
} from '../interfaces/task'

const timestamp =
  '2026-12-10T10:00:00.000Z'

const sampleTask: Task = {
  id: 'task-001',
  title: 'Prepare report',
  description: 'Complete documentation.',
  deadline: '2027-01-15',
  isImportant: true,
  isUrgent: false,
  position: 'q2',
  isCompleted: false,
  createdAt: timestamp,
  updatedAt: timestamp,
}

function setup(task?: Task) {
  const onSubmit = vi.fn(validateTaskInput)
  const onCancel = vi.fn()

  render(
    <TaskForm
      task={task}
      onSubmit={onSubmit}
      onCancel={onCancel}
    />
  )

  return {
    onSubmit,
    onCancel,
  }
}

function changeTitle(value: string) {
  fireEvent.change(
    screen.getByLabelText('Task title *'),
    {
      target: { value },
    }
  )
}

function submitForm(
  buttonName = 'Create Task'
) {
  fireEvent.click(
    screen.getByRole('button', {
      name: buttonName,
    })
  )
}

describe('TaskForm', () => {
  it('renders an empty creation form', () => {
    setup()

    expect(
      screen.getByLabelText('Task title *')
    ).toHaveValue('')

    expect(
      screen.getByLabelText(/Description/)
    ).toHaveValue('')

    expect(
      screen.getByLabelText(/Deadline/)
    ).toHaveValue('')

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

  it('submits a task with all fields', () => {
    const { onSubmit } = setup()

    changeTitle('Prepare project report')

    fireEvent.change(
      screen.getByLabelText(/Description/),
      {
        target: {
          value: 'Write documentation.',
        },
      }
    )

    fireEvent.change(
      screen.getByLabelText(/Deadline/),
      {
        target: {
          value: '2027-01-20',
        },
      }
    )

    fireEvent.click(
      screen.getByRole('checkbox', {
        name: 'Important',
      })
    )

    fireEvent.click(
      screen.getByRole('checkbox', {
        name: 'Urgent',
      })
    )

    submitForm()

    expect(onSubmit).toHaveBeenCalledWith(
      expect.objectContaining({
        title: 'Prepare project report',
        description: 'Write documentation.',
        deadline: '2027-01-20',
        isImportant: true,
        isUrgent: true,
      })
    )
  })

  it('supports a task without optional fields', () => {
    const { onSubmit } = setup()

    changeTitle('Simple task')

    submitForm()

    expect(onSubmit).toHaveBeenCalledWith(
      expect.objectContaining({
        title: 'Simple task',
        isImportant: false,
        isUrgent: false,
      })
    )
  })

  it('allows labels to change independently', () => {
    setup()

    const important =
      screen.getByRole('checkbox', {
        name: 'Important',
      })

    const urgent =
      screen.getByRole('checkbox', {
        name: 'Urgent',
      })

    fireEvent.click(important)

    expect(important).toBeChecked()
    expect(urgent).not.toBeChecked()

    fireEvent.click(urgent)

    expect(important).toBeChecked()
    expect(urgent).toBeChecked()

    fireEvent.click(important)

    expect(important).not.toBeChecked()
    expect(urgent).toBeChecked()
  })

  it('initializes the form with existing task data', () => {
    setup(sampleTask)

    expect(
      screen.getByLabelText('Task title *')
    ).toHaveValue(sampleTask.title)

    expect(
      screen.getByLabelText(/Description/)
    ).toHaveValue(sampleTask.description)

    expect(
      screen.getByLabelText(/Deadline/)
    ).toHaveValue(sampleTask.deadline)

    expect(
      screen.getByRole('checkbox', {
        name: 'Important',
      })
    ).toBeChecked()

    expect(
      screen.getByRole('checkbox', {
        name: 'Urgent',
      })
    ).not.toBeChecked()

    expect(
      screen.getByRole('button', {
        name: 'Save Changes',
      })
    ).toBeInTheDocument()
  })

  it('submits edited task information', () => {
    const { onSubmit } = setup(sampleTask)

    changeTitle('Updated report')

    fireEvent.change(
      screen.getByLabelText(/Description/),
      {
        target: {
          value: 'Updated documentation.',
        },
      }
    )

    fireEvent.change(
      screen.getByLabelText(/Deadline/),
      {
        target: {
          value: '2027-02-15',
        },
      }
    )

    submitForm('Save Changes')

    expect(onSubmit).toHaveBeenCalledWith(
      expect.objectContaining({
        title: 'Updated report',
        description: 'Updated documentation.',
        deadline: '2027-02-15',
        isImportant: true,
        isUrgent: false,
      })
    )
  })

  it('allows optional fields to be cleared', () => {
    const { onSubmit } = setup(sampleTask)

    fireEvent.change(
      screen.getByLabelText(/Description/),
      {
        target: { value: '' },
      }
    )

    fireEvent.change(
      screen.getByLabelText(/Deadline/),
      {
        target: { value: '' },
      }
    )

    expect(
      screen.getByLabelText(/Description/)
    ).toHaveValue('')

    expect(
      screen.getByLabelText(/Deadline/)
    ).toHaveValue('')

    submitForm('Save Changes')

    expect(onSubmit).toHaveBeenCalledTimes(1)

    const submittedInput =
      onSubmit.mock.calls[0]![0]

    expect(
      submittedInput.description || ''
    ).toBe('')

    expect(
      submittedInput.deadline || ''
    ).toBe('')
  })

  it('displays a validation error for an empty title', () => {
    const { onSubmit } = setup()

    submitForm()

    expect(onSubmit).toHaveBeenCalled()

    const result =
      validateTaskInput({
        title: '',
        isImportant: false,
        isUrgent: false,
      })

    expect(result.isValid).toBe(false)

    expect(
      screen.getByText(result.errors.title!)
    ).toBeInTheDocument()
  })

  it('allows correction of an invalid form', () => {
    const { onSubmit } = setup()

    submitForm()

    changeTitle('Corrected task')

    submitForm()

    expect(onSubmit).toHaveBeenCalledTimes(2)

    expect(
      onSubmit
    ).toHaveBeenLastCalledWith(
      expect.objectContaining({
        title: 'Corrected task',
      })
    )
  })

  it('calls onCancel without submitting the form', () => {
    const {
      onCancel,
      onSubmit,
    } = setup()

    fireEvent.click(
      screen.getByRole('button', {
        name: 'Cancel',
      })
    )

    expect(onCancel).toHaveBeenCalledTimes(1)

    expect(onSubmit).not.toHaveBeenCalled()
  })
})
