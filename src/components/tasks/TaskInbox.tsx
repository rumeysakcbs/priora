
import { Inbox } from 'lucide-react'

import { DraggableTaskCard } from '../dnd/DraggableTaskCard'

import type { Task } from '../../interfaces/task'
import { useDroppable } from '@dnd-kit/react'

interface TaskInboxProps {
  tasks: Task[]
  onEditTask: (task: Task) => void
  onDeleteTask: (id: string) => void
  onCompleteTask: (id: string) => void
  onToggleImportant: (id: string) => void
  onToggleUrgent: (id: string) => void
}

export function TaskInbox({
  tasks,
  onEditTask,
  onDeleteTask,
  onCompleteTask,
  onToggleImportant,
  onToggleUrgent,
}: TaskInboxProps) {
    const { ref, isDropTarget } = useDroppable({
        id: 'inbox',
    })
  return (
    <section
      ref={ref}
      data-drop-target={isDropTarget}
      aria-label="Task Inbox"
      className="min-w-0 rounded-2xl border p-5"
      style={{
        backgroundColor: 'var(--color-background)',
        borderColor: 'var(--color-border)',
        outline: isDropTarget
            ? '2px solid var(--color-accent)'
             : 'none',
            outlineOffset: '2px',
      }}
    >
      <div className="mb-2 flex items-center
                      justify-between gap-3">
        <div className="flex items-center gap-2">
          <Inbox size={20} aria-hidden="true" />

          <h3 className="text-lg font-semibold">
            Inbox
          </h3>
        </div>

        <span
          className="rounded-full px-3 py-1 text-xs"
          style={{
            backgroundColor: 'var(--color-border)',
            color: 'var(--color-text-primary)',
          }}
        >
          {tasks.length}{' '}
          {tasks.length === 1 ? 'task' : 'tasks'}
        </span>
      </div>

      <p
        className="mb-5 text-xs"
        style={{
          color: 'var(--color-text-secondary)',
        }}
      >
        A little space for everything on your mind.
      </p>

      {tasks.length === 0 ? (
        <div
          className="flex min-h-44 flex-col
                     items-center justify-center
                     gap-3 rounded-xl border
                     border-dashed p-5 text-center"
          style={{
            borderColor: 'var(--color-border)',
            color: 'var(--color-text-secondary)',
          }}
        >
          <Inbox
            size={36}
            strokeWidth={1.3}
            aria-hidden="true"
          />

          <p className="text-sm font-medium">
            {isDropTarget
                ? 'Drop task here.'
                : 'Your inbox is empty.'}
          </p>

          <p className="text-xs">
            Add a new task to get started.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {tasks.map((task) => (
            <DraggableTaskCard
              key={task.id}
              task={task}
              onEdit={onEditTask}
              onDelete={onDeleteTask}
              onComplete={onCompleteTask}
              onToggleImportant={onToggleImportant}
              onToggleUrgent={onToggleUrgent}
            />
          ))}
        </div>
      )}
    </section>
  )
}



