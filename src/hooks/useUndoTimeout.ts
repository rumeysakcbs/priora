
import {
  useEffect,
} from 'react'

import type {
  Task,
} from '../interfaces/task'

import {
  UNDO_TIMEOUT_MS,
} from '../constants/timing'

export function useUndoTimeout(
  lastDeletedTask: Task | null,
  onExpire: () => void
) {
  useEffect(() => {
    if (!lastDeletedTask) {
      return
    }

    const timeoutId = setTimeout(() => {
      onExpire()
    }, UNDO_TIMEOUT_MS)

    return () => {
      clearTimeout(timeoutId)
    }
  }, [lastDeletedTask, onExpire])
}
