
import { describe, it, expect } from 'vitest'

import {
  render,
  screen,
  within,
} from '@testing-library/react'

import { MatrixLayout } from '../components/matrix/MatrixLayout'

import { QUADRANTS } from '../constants/quadrants'

describe('MatrixLayout Component', () => {
  it('renders the Priority Matrix region', () => {
    render(<MatrixLayout />)

    expect(
      screen.getByRole('region', {
        name: 'Priority Matrix',
      })
    ).toBeInTheDocument()
  })

  it('renders all four quadrants', () => {
    render(<MatrixLayout />)

    QUADRANTS.forEach((quadrant) => {
      expect(
        screen.getByRole('heading', {
          name: quadrant.title,
        })
      ).toBeInTheDocument()
    })
  })

  it('renders the quadrant descriptions', () => {
    render(<MatrixLayout />)

    QUADRANTS.forEach((quadrant) => {
      expect(
        screen.getByText(quadrant.description, {
          exact: true,
        })
      ).toBeInTheDocument()
    })
  })

  it('renders four empty quadrant states', () => {
    render(<MatrixLayout />)

    expect(
      screen.getAllByText('No tasks yet.')
    ).toHaveLength(4)
  })

  it('displays a zero task count in every quadrant', () => {
    render(<MatrixLayout />)

    QUADRANTS.forEach((quadrant) => {
      const region = screen.getByRole('region', {
        name: quadrant.title,
      })

      expect(
        within(region).getByText('0 tasks')
      ).toBeInTheDocument()
    })
  })
})
