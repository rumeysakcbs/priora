
import { Modal } from '../ui/Modal'
import { TaskForm } from './TaskForm'

import type {
  Task,
  CreateTaskInput,
} from '../../interfaces/task'

import type {
  ValidationResult,
} from '../../utils/validation'

interface TaskModalProps {
  task?: Task
  onSubmit: (
    input: CreateTaskInput
  ) => ValidationResult
  onClose: () => void
}

export function TaskModal({
  task,
  onSubmit,
  onClose,
}: TaskModalProps) {
  function handleSubmit(input: CreateTaskInput) {
    const result = onSubmit(input)

    if (result.isValid) {
      onClose()
    }

    return result
  }

  return (
    <Modal
      title={task ? 'Edit Task' : 'New Task'}
      onClose={onClose}
    >
      <TaskForm
        key={task?.id ?? 'new-task'}
        task={task}
        onSubmit={handleSubmit}
        onCancel={onClose}
      />
    </Modal>
  )
}
