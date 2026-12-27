import { Sparkles } from 'lucide-react'
import { getSwatchColor, type PreviewProject } from '../types/app'

interface TimelineShellProps {
  projects: PreviewProject[]
}

function parseTaskTimestamp(dueLabel?: string, timeLabel?: string): number {
  if (!dueLabel) return Number.MAX_SAFE_INTEGER
  const dateMs = Date.parse(`${dueLabel}, 2026`)
  if (Number.isNaN(dateMs)) return Number.MAX_SAFE_INTEGER
  const [hours = 0, minutes = 0] = (timeLabel ?? '00:00').split(':').map(Number)
  return dateMs + (hours * 60 + minutes) * 60_000
}

export function TimelineShell({ projects }: TimelineShellProps) {
  const datedTasks = projects
    .flatMap((p) => p.tasks)
    .filter((t) => Boolean(t.dueLabel))
    .sort((a, b) => parseTaskTimestamp(a.dueLabel, a.timeLabel) - parseTaskTimestamp(b.dueLabel, b.timeLabel))

  const groups = datedTasks.reduce<Record<string, typeof datedTasks>>((acc, task) => {
    const key = task.dueLabel ?? 'Unscheduled'
    if (!acc[key]) acc[key] = []
    acc[key].push(task)
    return acc
  }, {})

  return (
    <section
      id="view-timeline"
      aria-label="Timeline view"
      className="mx-auto flex w-full max-w-[820px] flex-col px-4 pt-5 pb-12 sm:px-6 sm:pt-6"
    >
      <div className="mb-6">
        <h1 className="text-[20px] font-semibold tracking-[-0.025em] text-ink-primary sm:text-[22px]">
          Timeline
        </h1>
        <p className="mt-0.5 text-[13px] text-ink-muted">
          Dated items across projects in chronological order
        </p>
      </div>

      <div className="space-y-6">
        {Object.entries(groups).map(([dateLabel, tasks]) => (
          <div key={dateLabel} className="space-y-2">
            <h2 className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-ink-muted">
              {dateLabel}
            </h2>
            <ul
              className="divide-y divide-border-subtle/70 overflow-hidden rounded-[16px] border border-border-subtle bg-surface"
              style={{ boxShadow: 'var(--shadow-card)' }}
            >
              {tasks.map((task) => (
                <li
                  key={task.id}
                  className="flex items-center justify-between gap-3 px-4 py-3.5"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-full"
                      style={{ backgroundColor: getSwatchColor(task.color) }}
                    />
                    <div className="min-w-0">
                      <p className="truncate text-[14px] font-medium text-ink-primary">
                        {task.title}
                      </p>
                      <p className="truncate text-[12px] text-ink-muted">
                        {task.projectName}
                      </p>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-2.5">
                    {task.inFocus && (
                      <span className="hidden items-center gap-1 rounded-full bg-warm-soft px-2 py-0.5 text-[11px] font-medium text-warm sm:inline-flex">
                        <Sparkles className="h-3 w-3" />
                        Focus
                      </span>
                    )}
                    {task.timeLabel && (
                      <span className="tabular-nums font-mono text-[12px] text-ink-secondary">
                        {task.timeLabel}
                      </span>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
