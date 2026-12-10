import {
  useReducer,
  useEffect,
  useRef,
  useCallback,
  useState,
} from 'react'
import { useUndoTimeout } from './useUndoTimeout'
import {
  saveTasks,
  loadStoredTasks,
  backupCorruptedTasks,
} from '../services/taskStorage'

import {
  isValidTaskArray,
} from '../utils/taskSchema'
import { taskReducer } from '../reducers/taskReducer'



import type {
  Task,
  TaskPosition,
  CreateTaskInput,
  UpdateTaskInput,
} from '../interfaces/task'

import { validateTaskInput } from '../utils/validation'
import {
  initializeTaskState,
} from '../utils/taskStateInitializer'

import type { StorageError } from '../interfaces/storage'
export function useTasks() {
  const [state, dispatch] = useReducer(
    taskReducer,
    undefined,
    initializeTaskState
  )
    const [storageError, setStorageError] =
    useState<StorageError>(null)

  const lastSavedTasks = useRef(state.tasks)

  const persistTasks = useCallback((tasks: Task[]) => {
    const storedData = loadStoredTasks()

    if (!isValidTaskArray(storedData)) {
      const backedUp = backupCorruptedTasks()

      if (!backedUp) {
        setStorageError('backup_failed')
        return false
      }
    }

    const saved = saveTasks(tasks)

    if (!saved) {
      setStorageError('save_failed')
      return false
    }

    lastSavedTasks.current = tasks
    setStorageError(null)

    return true
  }, [])

  useEffect(() => {
    if (lastSavedTasks.current === state.tasks) {
      return
    }

    persistTasks(state.tasks)
  }, [state.tasks, persistTasks])

  function retrySave() {
    return persistTasks(state.tasks)
  }

  function addTask(input: CreateTaskInput) {
    const validation = validateTaskInput(input)

    if (!validation.isValid) {
      return validation
    }

    const timestamp = new Date().toISOString()

    const newTask: Task = {
      id: crypto.randomUUID(),
      title: input.title.trim(),
      description: input.description?.trim() || undefined,
      deadline: input.deadline || undefined,

      isImportant: input.isImportant,
      isUrgent: input.isUrgent,

      position: 'inbox',
      isCompleted: false,

      createdAt: timestamp,
      updatedAt: timestamp,
    }

    dispatch({
      type: 'ADD_TASK',
      payload: newTask,
    })

    return validation
  }

  function updateTask(id: string, input: UpdateTaskInput) {
    const validation = validateTaskInput(input)

    if (!validation.isValid) {
      return validation
    }

    dispatch({
      type: 'UPDATE_TASK',
      payload: {
        id,
        data: {
          title: input.title.trim(),
          description: input.description?.trim() || undefined,
          deadline: input.deadline || undefined,
          isImportant: input.isImportant,
          isUrgent: input.isUrgent,
        },
        timestamp: new Date().toISOString(),
      },
    })

    return validation
  }

  function deleteTask(id: string) {
    dispatch({
      type: 'DELETE_TASK',
      payload: id,
    })
  }

  function undoDelete() {
    dispatch({
      type: 'UNDO_DELETE',
    })
  }

  const clearDeletedTask = useCallback(() => {
  dispatch({
    type: 'CLEAR_DELETED_TASK',
  })
}, [dispatch])
  
  useUndoTimeout(
  state.lastDeletedTask,
  clearDeletedTask
)

  function moveTask(id: string, position: TaskPosition) {
    dispatch({
      type: 'MOVE_TASK',
      payload: {
        id,
        position,
        timestamp: new Date().toISOString(),
      },
    })
  }

  function toggleImportant(id: string) {
    dispatch({
      type: 'TOGGLE_IMPORTANT',
      payload: {
        id,
        timestamp: new Date().toISOString(),
      },
    })
  }

  function toggleUrgent(id: string) {
    dispatch({
      type: 'TOGGLE_URGENT',
      payload: {
        id,
        timestamp: new Date().toISOString(),
      },
    })
  }

  function completeTask(id: string) {
    dispatch({
      type: 'COMPLETE_TASK',
      payload: {
        id,
        timestamp: new Date().toISOString(),
      },
    })
  }

  function restoreTask(id: string) {
    dispatch({
      type: 'RESTORE_TASK',
      payload: {
        id,
        timestamp: new Date().toISOString(),
      },
    })
  }

  function getTasksByPosition(position: TaskPosition) {
    return state.tasks.filter(
      (task) =>
        task.position === position &&
        !task.isCompleted
    )
  }

  const activeTasks = state.tasks.filter(
    (task) => !task.isCompleted
  )

  const completedTasks = state.tasks.filter(
    (task) => task.isCompleted
  )

  return {
    tasks: state.tasks,
    activeTasks,
    completedTasks,
    lastDeletedTask: state.lastDeletedTask,

    storageError,
    retrySave,

    addTask,
    updateTask,
    deleteTask,
    undoDelete,
    clearDeletedTask,
    moveTask,
    toggleImportant,
    toggleUrgent,
    completeTask,
    restoreTask,
    getTasksByPosition,
  }
}
