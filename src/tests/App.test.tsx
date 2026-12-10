
import { describe, it, expect } from 'vitest'
import {
  render,
  screen,
  fireEvent,
} from '@testing-library/react'

import App from '../App'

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

  it('opens the task creation area', () => {
    render(<App />)

    fireEvent.click(
      screen.getByRole('button', {
        name: 'New Task',
      })
    )

    expect(
      screen.getByText('Task creation form coming soon.')
    ).toBeInTheDocument()
  })

  it('closes the task creation area', () => {
    render(<App />)

    fireEvent.click(
      screen.getByRole('button', {
        name: 'New Task',
      })
    )

    fireEvent.click(
      screen.getByRole('button', {
        name: 'Close',
      })
    )

    expect(
      screen.queryByText('Task creation form coming soon.')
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
})
