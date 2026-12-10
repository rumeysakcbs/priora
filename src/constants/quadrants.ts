import type { TaskPosition } from '../interfaces/task'

export type QuadrantId = Exclude<TaskPosition, 'inbox'>

export interface QuadrantConfig {
  id: QuadrantId
  title: string
  description: string
  color: string
}

export const QUADRANTS: readonly QuadrantConfig[] = [
  {
    id: 'q1',
    title: 'Do First',
    description: 'Important & Urgent',
    color: 'var(--color-q1)',
  },
  {
    id: 'q2',
    title: 'Schedule',
    description: 'Important & Not Urgent',
    color: 'var(--color-q2)',
  },
  {
    id: 'q3',
    title: 'Delegate',
    description: 'Not Important & Urgent',
    color: 'var(--color-q3)',
  },
  {
    id: 'q4',
    title: 'Eliminate',
    description: 'Not Important & Not Urgent',
    color: 'var(--color-q4)',
  },
]