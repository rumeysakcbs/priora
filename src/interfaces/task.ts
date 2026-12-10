export type TaskPosition =
  | 'inbox'
  | 'q1'
  | 'q2'
  | 'q3'
  | 'q4'

  export interface Task {
  id: string
  title: string
  description?: string
  deadline?: string

  isImportant: boolean
  isUrgent: boolean

  position: TaskPosition
  isCompleted: boolean

  createdAt: string
  updatedAt: string
  completedAt?: string
}

export interface CreateTaskInput {
  title: string
  description?: string
  deadline?: string
  isImportant: boolean
  isUrgent: boolean
}

export interface UpdateTaskInput {
  title: string
  description?: string
  deadline?: string
  isImportant: boolean
  isUrgent: boolean
}