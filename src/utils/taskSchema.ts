
import type { Task } from '../interfaces/task'

import { validateTaskInput } from './validation'

import { isValidTaskPosition } from './dragUtils'

function isRecord(
  value: unknown
): value is Record<string, unknown> {
  return (
    typeof value === 'object' &&
    value !== null &&
    !Array.isArray(value)
  )
}

function isValidTimestamp(
  value: unknown
): value is string {
  if (typeof value !== 'string') {
    return false
  }

  const date = new Date(value)

  return (
    Number.isFinite(date.getTime()) &&
    date.toISOString() === value
  )
}

export function isValidTask(
  value: unknown
): value is Task {
  if (!isRecord(value)) {
    return false
  }

  if (
    typeof value.id !== 'string' ||
    value.id.trim().length === 0
  ) {
    return false
  }

  if (typeof value.title !== 'string') {
    return false
  }

  if (
    value.description !== undefined &&
    typeof value.description !== 'string'
  ) {
    return false
  }

  if (
    value.deadline !== undefined &&
    typeof value.deadline !== 'string'
  ) {
    return false
  }

  if (
    typeof value.isImportant !== 'boolean' ||
    typeof value.isUrgent !== 'boolean' ||
    typeof value.isCompleted !== 'boolean'
  ) {
    return false
  }

  if (!isValidTaskPosition(value.position)) {
    return false
  }

  if (
    !isValidTimestamp(value.createdAt) ||
    !isValidTimestamp(value.updatedAt)
  ) {
    return false
  }

  if (value.isCompleted) {
    if (!isValidTimestamp(value.completedAt)) {
      return false
    }
  } else if (value.completedAt !== undefined) {
    return false
  }

  const validation = validateTaskInput({
    title: value.title,
    description: value.description,
    deadline: value.deadline,
    isImportant: value.isImportant,
    isUrgent: value.isUrgent,
  })

  return validation.isValid
}

export function isValidTaskArray(
  value: unknown
): value is Task[] {
  if (!Array.isArray(value)) {
    return false
  }

  const ids = new Set<string>()

  for (const item of value) {
    if (!isValidTask(item)) {
      return false
    }

    if (ids.has(item.id)) {
      return false
    }

    ids.add(item.id)
  }

  return true
}
