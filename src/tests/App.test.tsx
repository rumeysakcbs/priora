import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import App from '../App'

describe('PRIORA Application', () => {
  it('renders the application title', () => {
    render(<App />)

    expect(
      screen.getByRole('heading', { name: 'PRIORA' })
    ).toBeInTheDocument()
  })

  it('renders the application slogan', () => {
    render(<App />)

    expect(
      screen.getByText('Make space for what matters.')
    ).toBeInTheDocument()
  })

  it('renders the Get Started button', () => {
    render(<App />)

    expect(
      screen.getByRole('button', { name: 'Get Started' })
    ).toBeInTheDocument()
  })
})