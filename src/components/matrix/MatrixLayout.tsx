
import { QUADRANTS } from '../../constants/quadrants'

export function MatrixLayout() {
  return (
    <section
      aria-label="Priority Matrix"
      className="grid min-w-0 grid-cols-1
                 gap-4 md:grid-cols-2"
    >
      {QUADRANTS.map((quadrant, index) => (
        <section
          key={quadrant.id}
          aria-label={quadrant.title}
          className="flex min-h-64 min-w-0
                     flex-col rounded-2xl p-5"
          style={{
            backgroundColor: quadrant.color,
          }}
        >
          <div className="flex items-center
                          justify-between">
            <span
              className="text-xs font-medium"
              style={{
                color: 'var(--color-text-secondary)',
              }}
            >
              {String(index + 1).padStart(2, '0')}
            </span>

            <span
              className="text-xs"
              style={{
                color: 'var(--color-text-secondary)',
              }}
            >
              0 tasks
            </span>
          </div>

          <h3 className="mt-3 text-lg font-semibold">
            {quadrant.title}
          </h3>

          <p
            className="mt-1 text-xs"
            style={{
              color: 'var(--color-text-secondary)',
            }}
          >
            {quadrant.description}
          </p>

          <div
            className="mt-5 flex min-h-32 flex-1
                       items-center justify-center
                       rounded-xl border
                       border-dashed p-4"
            style={{
              borderColor:
                'var(--color-text-secondary)',
              color:
                'var(--color-text-secondary)',
            }}
          >
            <p className="text-center text-sm">
              No tasks yet.
            </p>
          </div>
        </section>
      ))}
    </section>
  )
}
