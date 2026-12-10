import { describe, it, expect } from 'vitest'

import {
  validateTaskInput,
  isValidDate,
} from '../utils/validation'

import type { CreateTaskInput } from '../interfaces/task'

const validInput: CreateTaskInput = {
  title: 'Prepare project report',
  description: 'Complete the documentation.',
  deadline: '2026-12-15',
  isImportant: true,
  isUrgent: false,
}

describe('Task Input Validation', () => {
  it('accepts a valid task', () => {
    const result = validateTaskInput(validInput)

    expect(result.isValid).toBe(true)
    expect(result.errors).toEqual({})
  })

  it('rejects an empty title', () => {
    const result = validateTaskInput({
      ...validInput,
      title: '',
    })

    expect(result.isValid).toBe(false)
    expect(result.errors.title).toBeDefined()
  })

  it('rejects a whitespace-only title', () => {
    const result = validateTaskInput({
      ...validInput,
      title: '   ',
    })

    expect(result.isValid).toBe(false)
  })

  it('rejects a title longer than 100 characters', () => {
    const result = validateTaskInput({
      ...validInput,
      title: 'a'.repeat(101),
    })

    expect(result.isValid).toBe(false)
    expect(result.errors.title).toBeDefined()
  })

  it('rejects a description longer than 500 characters', () => {
    const result = validateTaskInput({
      ...validInput,
      description: 'a'.repeat(501),
    })

    expect(result.isValid).toBe(false)
    expect(result.errors.description).toBeDefined()
  })

  it('accepts a task without a deadline', () => {
    const result = validateTaskInput({
      title: 'Read a book',
      isImportant: false,
      isUrgent: false,
    })

    expect(result.isValid).toBe(true)
  })

  it('rejects an invalid deadline', () => {
    const result = validateTaskInput({
      ...validInput,
      deadline: '2026-02-30',
    })

    expect(result.isValid).toBe(false)
    expect(result.errors.deadline).toBeDefined()
  })

  it('accepts a past deadline', () => {
    const result = validateTaskInput({
      ...validInput,
      deadline: '2020-01-01',
    })

    expect(result.isValid).toBe(true)
  })
})

describe('Date Validation', () => {
  it('accepts a valid calendar date', () => {
    expect(isValidDate('2026-12-15')).toBe(true)
  })

  it('rejects an impossible calendar date', () => {
    expect(isValidDate('2026-02-30')).toBe(false)
  })

  it('rejects an incorrect date format', () => {
    expect(isValidDate('15-12-2026')).toBe(false)
  })

  it('accepts a valid leap-year date', () => {
    expect(isValidDate('2024-02-29')).toBe(true)
  })

  it('rejects an invalid leap-year date', () => {
    expect(isValidDate('2025-02-29')).toBe(false)
  })
})