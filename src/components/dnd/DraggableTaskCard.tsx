
import { useDraggable } from '@dnd-kit/react'

import { GripVertical } from 'lucide-react'

import type { ComponentProps } from 'react'

import { TaskCard } from '../tasks/TaskCard'

type DraggableTaskCardProps = ComponentProps<
  typeof TaskCard
>

export function DraggableTaskCard(
  props: DraggableTaskCardProps
) {
  const { task } = props

  const {
    ref,
    handleRef,
    isDragging,
  } = useDraggable({
    id: task.id,
  })

  return (
    <div
      ref={ref}
      className="relative min-w-0"
      data-dragging={isDragging}
      style={{
        opacity: isDragging ? 0.65 : 1,
        zIndex: isDragging ? 50 : undefined,
        boxShadow: isDragging
            ? '0 12px 28px rgba(0, 0, 0, 0.15)'
            : undefined,

      }}
    >
      <TaskCard
        {...props}
        dragHandle={
          <button
            ref={handleRef}
            type="button"
            aria-label={`Drag ${task.title}`}
            title="Drag to move task"
            className="flex min-h-11 min-w-11 shrink-0
                        items-center justify-center
                        cursor-grab touch-none rounded-md
                       hover:opacity-70
                       active:cursor-grabbing"
            style={{
              color: 'var(--color-text-secondary)',
            }}
          >
            <GripVertical
              size={18}
              aria-hidden="true"
            />
          </button>
        }
      />
    </div>
  )
}
