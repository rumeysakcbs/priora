import type { CreateTaskInput } from '../interfaces/task'

export const MAX_TITLE_LENGTH = 100
export const MAX_DESCRIPTION_LENGTH = 500

export interface ValidationResult {
  isValid: boolean
  errors: {
    title?: string
    description?: string
    deadline?: string
    isImportant?: string
    isUrgent?: string
  }
}

export function isValidDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false
  }

  const date = new Date(`${value}T00:00:00Z`)

  if (Number.isNaN(date.getTime())) {
    return false
  }

  return date.toISOString().slice(0, 10) === value
}

export function validateTaskInput(
  input: CreateTaskInput
): ValidationResult {
  const errors: ValidationResult['errors'] = {}

  const title = input.title.trim()
  const description = input.description?.trim()

  // Title validation
  if (!title) {
    errors.title = 'Task title is required.'
  } else if (title.length > MAX_TITLE_LENGTH) {
    errors.title =
      `Task title must not exceed ${MAX_TITLE_LENGTH} characters.`
  }

  // Description validation
  if (
    description &&
    description.length > MAX_DESCRIPTION_LENGTH
  ) {
    errors.description =
      `Description must not exceed ${MAX_DESCRIPTION_LENGTH} characters.`
  }

  // Deadline validation
  if (input.deadline && !isValidDate(input.deadline)) {
    errors.deadline = 'Please enter a valid date.'
  }

  // Checkbox validation
  if (typeof input.isImportant !== 'boolean') {
    errors.isImportant = 'Invalid importance value.'
  }

  if (typeof input.isUrgent !== 'boolean') {
    errors.isUrgent = 'Invalid urgency value.'
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  }
}