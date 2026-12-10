
interface TaskLabelsProps {
  isImportant: boolean
  isUrgent: boolean
  onToggleImportant: () => void
  onToggleUrgent: () => void
}

export function TaskLabels({
  isImportant,
  isUrgent,
  onToggleImportant,
  onToggleUrgent,
}: TaskLabelsProps) {
  return (
    <div className="flex flex-wrap gap-4">
      <label className="flex cursor-pointer
                        items-center gap-2 text-xs">
        <input
          type="checkbox"
          checked={isImportant}
          onChange={onToggleImportant}
          style={{
            accentColor: 'var(--color-accent)',
          }}
        />
        Important
      </label>

      <label className="flex cursor-pointer
                        items-center gap-2 text-xs">
        <input
          type="checkbox"
          checked={isUrgent}
          onChange={onToggleUrgent}
          style={{
            accentColor: 'var(--color-accent)',
          }}
        />
        Urgent
      </label>
    </div>
  )
}
