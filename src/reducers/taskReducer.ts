import type {
  Task,
  TaskPosition,
  UpdateTaskInput,
} from '../interfaces/task'

export interface TaskState {
  tasks: Task[]
  lastDeletedTask: Task | null
}

export const initialTaskState: TaskState = {
  tasks: [],
  lastDeletedTask: null,
}

export type TaskAction =
  | {
      type: 'ADD_TASK'
      payload: Task
    }
  | {
      type: 'UPDATE_TASK'
      payload: {
        id: string
        data: UpdateTaskInput
        timestamp: string
      }
    }
  | {
      type: 'DELETE_TASK'
      payload: string
    }
  | {
      type: 'UNDO_DELETE'
    }
  | {
      type: 'CLEAR_DELETED_TASK'
    }
  | {
      type: 'MOVE_TASK'
      payload: {
        id: string
        position: TaskPosition
        timestamp: string
      }
    }
  | {
      type: 'TOGGLE_IMPORTANT'
      payload: {
        id: string
        timestamp: string
      }
    }
  | {
      type: 'TOGGLE_URGENT'
      payload: {
        id: string
        timestamp: string
      }
    }
  | {
      type: 'COMPLETE_TASK'
      payload: {
        id: string
        timestamp: string
      }
    }
  | {
      type: 'RESTORE_TASK'
      payload: {
        id: string
        timestamp: string
      }
    }


export function taskReducer(
  state: TaskState,
  action: TaskAction
): TaskState {
  switch (action.type) {
    case 'ADD_TASK':
      return {
        ...state,
        tasks: [...state.tasks, action.payload],
      }

    case 'UPDATE_TASK':
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload.id
            ? {
                ...task,
                title: action.payload.data.title,
                description: action.payload.data.description,
                deadline: action.payload.data.deadline,
                isImportant: action.payload.data.isImportant,
                isUrgent: action.payload.data.isUrgent,
                updatedAt: action.payload.timestamp,
              }
            : task
        ),
      }

    case 'DELETE_TASK': {
      const deletedTask = state.tasks.find(
        (task) => task.id === action.payload
      )

      if (!deletedTask) {
        return state
      }

      return {
        ...state,
        tasks: state.tasks.filter(
          (task) => task.id !== action.payload
        ),
        lastDeletedTask: deletedTask,
      }
    }

    case 'UNDO_DELETE': {
      if (!state.lastDeletedTask) {
        return state
      }

      return {
        ...state,
        tasks: [...state.tasks, state.lastDeletedTask],
        lastDeletedTask: null,
      }
    }

    case 'CLEAR_DELETED_TASK':
      return {
        ...state,
        lastDeletedTask: null,
      }

    case 'MOVE_TASK':
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload.id && !task.isCompleted
            ? {
                ...task,
                position: action.payload.position,
                updatedAt: action.payload.timestamp,
              }
            : task
        ),
      }

    case 'TOGGLE_IMPORTANT':
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload.id
            ? {
                ...task,
                isImportant: !task.isImportant,
                updatedAt: action.payload.timestamp,
              }
            : task
        ),
      }

    case 'TOGGLE_URGENT':
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload.id
            ? {
                ...task,
                isUrgent: !task.isUrgent,
                updatedAt: action.payload.timestamp,
              }
            : task
        ),
      }

    case 'COMPLETE_TASK':
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload.id && !task.isCompleted
            ? {
                ...task,
                isCompleted: true,
                completedAt: action.payload.timestamp,
                updatedAt: action.payload.timestamp,
              }
            : task
        ),
      }

    case 'RESTORE_TASK':
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload.id && task.isCompleted
            ? {
                ...task,
                isCompleted: false,
                position: 'inbox',
                completedAt: undefined,
                updatedAt: action.payload.timestamp,
              }
            : task
        ),
      }

    default:
      return state
  }
}
