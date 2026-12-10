
import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterEach, vi } from 'vitest'

Object.defineProperty(window, 'matchMedia', {
  writable: true,
  configurable: true,

  value: vi.fn().mockImplementation(
    (query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })
  ),
})

afterEach(() => {
  cleanup()
  localStorage.clear()
  document.documentElement.removeAttribute(
    'data-theme'
  )
})

if (typeof HTMLDialogElement.prototype.showModal !== 'function') {
  Object.defineProperty(
    HTMLDialogElement.prototype,
    'showModal',
    {
      configurable: true,
      value: function (this: HTMLDialogElement) {
        this.setAttribute('open', '')
      },
    }
  )
}

if (typeof HTMLDialogElement.prototype.close !== 'function') {
  Object.defineProperty(
    HTMLDialogElement.prototype,
    'close',
    {
      configurable: true,
      value: function (this: HTMLDialogElement) {
        this.removeAttribute('open')
      },
    }
  )
}