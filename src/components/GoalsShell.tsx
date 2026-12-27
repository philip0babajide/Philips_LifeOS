import { useState } from 'react'
import { PREVIEW_GOALS } from '../data/previewData'
import { getSwatchColor } from '../types/app'

export function GoalsShell() {
  const [goals, setGoals] = useState(PREVIEW_GOALS)

  const updateProgress = (id: string, value: number) => {
    setGoals((prev) =>
      prev.map((goal) => (goal.id === id ? { ...goal, progress: value } : goal)),
    )
  }

  return (
    <section
      id="view-goals"
      aria-label="Goals view"
      className="mx-auto flex w-full max-w-[820px] flex-col px-4 pt-5 pb-12 sm:px-6 sm:pt-6"
    >
      <div className="mb-6">
        <h1 className="text-[20px] font-semibold tracking-[-0.025em] text-ink-primary sm:text-[22px]">
          Goals
        </h1>
        <p className="mt-0.5 text-[13px] text-ink-muted">
          High-level targets tracked with calm progress sliders
        </p>
      </div>

      <div className="space-y-4">
        {goals.map((goal) => (
          <article
            key={goal.id}
            className="rounded-[16px] border border-border-subtle bg-surface p-5"
            style={{ boxShadow: 'var(--shadow-card)' }}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <div className="flex items-center gap-2.5">
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: getSwatchColor(goal.color) }}
                  />
                  <h2 className="text-[15px] font-semibold tracking-[-0.015em] text-ink-primary">
                    {goal.title}
                  </h2>
                </div>
                <p className="mt-1 pl-5 text-[13px] text-ink-muted">{goal.subtitle}</p>
              </div>
              <div className="shrink-0 text-right">
                <span className="tabular-nums font-mono text-[15px] font-medium text-ink-primary">
                  {goal.progress}%
                </span>
                <p className="font-mono text-[10.5px] text-ink-muted">{goal.targetDate}</p>
              </div>
            </div>

            <div className="mt-4 pl-5">
              <input
                type="range"
                min={0}
                max={100}
                value={goal.progress}
                aria-label={`Progress for ${goal.title}`}
                onChange={(e) => updateProgress(goal.id, Number(e.target.value))}
                className="warm-slider w-full"
              />
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
