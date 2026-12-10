
import { useState, useId } from 'react'
import type { FormEvent } from 'react'

import type {
  Task,
  CreateTaskInput,
} from '../../interfaces/task'

import type {
  ValidationResult,
} from '../../utils/validation'

interface TaskFormProps {
  task?: Task
  onSubmit: (
    input: CreateTaskInput
  ) => ValidationResult
  onCancel: () => void
}

const fieldStyle = {
  backgroundColor: 'var(--color-background)',
  borderColor: 'var(--color-input-border)',
  color: 'var(--color-text-primary)',
}

const fieldClass =
  'w-full rounded-lg border px-3 py-2 text-sm'

export function TaskForm({
  task,
  onSubmit,
  onCancel,
}: TaskFormProps) {
  const formId = useId()

  const [title, setTitle] = useState(task?.title ?? '')
  const [description, setDescription] = useState(
    task?.description ?? ''
  )
  const [deadline, setDeadline] = useState(
    task?.deadline ?? ''
  )
  const [isImportant, setIsImportant] = useState(
    task?.isImportant ?? false
  )
  const [isUrgent, setIsUrgent] = useState(
    task?.isUrgent ?? false
  )

  const [errors, setErrors] = useState<
    ValidationResult['errors']
  >({})

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const result = onSubmit({
      title,
      description,
      deadline: deadline || undefined,
      isImportant,
      isUrgent,
    })

    setErrors(result.errors)
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5"
      noValidate
    >
      <div className="space-y-2">
        <label
          htmlFor={`${formId}-title`}
          className="block text-sm font-medium"
        >
          Task title *
        </label>

        <input
          id={`${formId}-title`}
          type="text"
          required
          value={title}
          onChange={(event) =>
            setTitle(event.target.value)
          }
          placeholder="What do you need to do?"
          data-initial-focus="true"
          aria-invalid={Boolean(errors.title)}
          aria-describedby={
            errors.title
              ? `${formId}-title-error`
              : undefined
          }
          className={fieldClass}
          style={fieldStyle}
        />

        {errors.title && (
          <p
            id={`${formId}-title-error`}
            role="alert"
            className="text-xs"
            style={{ color: 'var(--color-danger)' }}
          >
            {errors.title}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <label
          htmlFor={`${formId}-description`}
          className="block text-sm font-medium"
        >
          Description
        </label>

        <textarea
          id={`${formId}-description`}
          value={description}
          onChange={(event) =>
            setDescription(event.target.value)
          }
          rows={4}
          placeholder="Add a little more detail..."
          aria-invalid={Boolean(errors.description)}
          aria-describedby={
            errors.description
              ? `${formId}-description-error`
              : undefined
          }
          className={`${fieldClass} resize-y`}
          style={fieldStyle}
        />

        {errors.description && (
          <p
            id={`${formId}-description-error`}
            role="alert"
            className="text-xs"
            style={{ color: 'var(--color-danger)' }}
          >
            {errors.description}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <label
          htmlFor={`${formId}-deadline`}
          className="block text-sm font-medium"
        >
          Deadline
        </label>

        <input
          id={`${formId}-deadline`}
          type="date"
          value={deadline}
          onChange={(event) =>
            setDeadline(event.target.value)
          }
          aria-invalid={Boolean(errors.deadline)}
          aria-describedby={
            errors.deadline
              ? `${formId}-deadline-error`
              : undefined
          }
          className={fieldClass}
          style={fieldStyle}
        />

        {errors.deadline && (
          <p
            id={`${formId}-deadline-error`}
            role="alert"
            className="text-xs"
            style={{ color: 'var(--color-danger)' }}
          >
            {errors.deadline}
          </p>
        )}
      </div>

      <fieldset>
        <legend className="mb-3 text-sm font-medium">
          Priority labels
        </legend>

        <div className="flex flex-wrap gap-5">
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={isImportant}
              onChange={(event) =>
                setIsImportant(event.target.checked)
              }
              style={{
                accentColor: 'var(--color-accent)',
              }}
            />
            Important
          </label>

          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={isUrgent}
              onChange={(event) =>
                setIsUrgent(event.target.checked)
              }
              style={{
                accentColor: 'var(--color-accent)',
              }}
            />
            Urgent
          </label>
        </div>
      </fieldset>

      {!task && (
        <p
          className="rounded-lg p-3 text-xs"
          style={{
            backgroundColor: 'var(--color-background)',
            color: 'var(--color-text-secondary)',
          }}
        >
          New tasks are added to your Inbox.
        </p>
      )}

      <div className="flex justify-end gap-3 pt-2">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg border px-4 py-2 text-sm"
          style={{ borderColor: 'var(--color-border)' }}
        >
          Cancel
        </button>

        <button
          type="submit"
          className="rounded-lg px-4 py-2
                     text-sm font-medium"
          style={{
            backgroundColor: 'var(--color-accent)',
            color: 'var(--color-background)',
          }}
        >
          {task ? 'Save Changes' : 'Create Task'}
        </button>
      </div>
    </form>
  )
}
