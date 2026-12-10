
import { Pencil, Trash2 } from 'lucide-react'

interface TaskActionsProps {
  taskTitle: string
  onEdit: () => void
  onDelete: () => void
}

export function TaskActions({
  taskTitle,
  onEdit,
  onDelete,
}: TaskActionsProps) {
  return (
    <div className="flex shrink-0 items-center gap-2">
      <button
        type="button"
        onClick={onEdit}
        aria-label={`Edit ${taskTitle}`}
        title="Edit task"
        className="rounded-lg p-2
                   transition-opacity hover:opacity-70"
        style={{
          color: 'var(--color-text-secondary)',
        }}
      >
        <Pencil size={16} aria-hidden="true" />
      </button>

      <button
        type="button"
        onClick={onDelete}
        aria-label={`Delete ${taskTitle}`}
        title="Delete task"
        className="rounded-lg p-2
                   transition-opacity hover:opacity-70"
        style={{
          color: 'var(--color-danger)',
        }}
      >
        <Trash2 size={16} aria-hidden="true" />
      </button>
    </div>
  )
}
