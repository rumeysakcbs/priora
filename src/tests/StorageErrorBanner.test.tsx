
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
  StorageErrorBanner,
} from '../components/ui/StorageErrorBanner'

describe('StorageErrorBanner', () => {
  it('renders the storage error heading', () => {
    render(
      <StorageErrorBanner
        error="save_failed"
        onRetry={vi.fn()}
      />
    )

    expect(
      screen.getByRole('heading', {
        name: 'Unable to save your tasks',
      })
    ).toBeInTheDocument()
  })

  it('displays the save failure message', () => {
    render(
      <StorageErrorBanner
        error="save_failed"
        onRetry={vi.fn()}
      />
    )

    expect(
      screen.getByText(
        'Your changes could not be saved to this browser. Please try again before refreshing the page.'
      )
    ).toBeInTheDocument()
  })

  it('displays the backup failure message', () => {
    render(
      <StorageErrorBanner
        error="backup_failed"
        onRetry={vi.fn()}
      />
    )

    expect(
      screen.getByText(
        'Existing browser data could not be backed up safely. Your latest changes have not been saved.'
      )
    ).toBeInTheDocument()
  })

  it('exposes an accessible alert region', () => {
    render(
      <StorageErrorBanner
        error="save_failed"
        onRetry={vi.fn()}
      />
    )

    expect(
      screen.getByRole('alert')
    ).toBeInTheDocument()
  })

  it('calls the retry handler when clicked', () => {
    const onRetry = vi.fn()

    render(
      <StorageErrorBanner
        error="save_failed"
        onRetry={onRetry}
      />
    )

    fireEvent.click(
      screen.getByRole('button', {
        name: 'Retry',
      })
    )

    expect(onRetry).toHaveBeenCalledTimes(1)
  })
})
