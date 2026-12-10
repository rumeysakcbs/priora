
import { describe, it, expect, vi } from 'vitest'

import {
  render,
  screen,
  fireEvent,
} from '@testing-library/react'

import { Toast } from '../components/ui/Toast'

describe('Toast Component', () => {
  it('renders the notification message', () => {
    render(
      <Toast
        message="Task moved to Schedule."
        onClose={vi.fn()}
      />
    )

    expect(
      screen.getByRole('status')
    ).toHaveTextContent(
      'Task moved to Schedule.'
    )
  })

  it('renders an accessible dismiss button', () => {
    render(
      <Toast
        message="Task moved."
        onClose={vi.fn()}
      />
    )

    expect(
      screen.getByRole('button', {
        name: 'Dismiss notification',
      })
    ).toBeVisible()
  })

  it('calls the dismiss callback', () => {
    const onClose = vi.fn()

    render(
      <Toast
        message="Task moved."
        onClose={onClose}
      />
    )

    fireEvent.click(
      screen.getByRole('button', {
        name: 'Dismiss notification',
      })
    )

    expect(onClose).toHaveBeenCalledTimes(1)
  })
})
