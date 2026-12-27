import { useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { getSwatchColor, type CalendarMode, type PreviewProject } from '../types/app'

interface CalendarShellProps {
  projects: PreviewProject[]
}

const THREE_DAYS = [
  { key: '2026-12-27', dayName: 'Sun', dateNum: 27, isToday: true, label: 'Sun, Dec 27' },
  { key: '2026-12-28', dayName: 'Mon', dateNum: 28, isToday: false, label: 'Mon, Dec 28' },
  { key: '2026-12-29', dayName: 'Tue', dateNum: 29, isToday: false, label: 'Tue, Dec 29' },
]

const HOURS = ['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00']

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

// December 2026 starts on Tuesday (offset 1 from Monday)
const DEC_2026_CELLS: { day: number | null; markers?: string[] }[] = [
  { day: null },
  ...Array.from({ length: 31 }, (_, i) => {
    const day = i + 1
    const markers: string[] = []
    if (day === 28) markers.push('terracotta', 'slate')
    if (day === 29) markers.push('ochre')
    if (day === 30) markers.push('terracotta', 'clay')
    if (day === 31) markers.push('sage')
    return { day, markers }
  }),
  { day: null },
  { day: null },
  { day: null },
]

export function CalendarShell({ projects }: CalendarShellProps) {
  const [mode, setMode] = useState<CalendarMode>('3day')

  const datedTasks = projects.flatMap((p) => p.tasks.filter((t) => t.dueLabel))

  return (
    <section
      id="view-calendar"
      aria-label="Calendar view"
      className="mx-auto flex w-full max-w-[1280px] flex-col px-4 pt-5 pb-12 sm:px-6 sm:pt-6"
    >
      {/* Header row */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-[20px] font-semibold tracking-[-0.025em] text-ink-primary sm:text-[22px]">
            December 2026
          </h1>
          <p className="mt-0.5 text-[13px] text-ink-muted">
            {datedTasks.length} scheduled items · Calendar shell preview
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex items-center rounded-full border border-border-subtle bg-surface-subtle/90 p-1">
            <button
              id="cal-mode-3day"
              type="button"
              onClick={() => setMode('3day')}
              aria-pressed={mode === '3day'}
              className={`cursor-pointer rounded-full px-3 py-1 text-[12.5px] font-medium transition-all ${
                mode === '3day'
                  ? 'bg-surface-elevated text-ink-primary shadow-pill'
                  : 'text-ink-secondary hover:text-ink-primary'
              }`}
            >
              3-Day
            </button>
            <button
              id="cal-mode-month"
              type="button"
              onClick={() => setMode('month')}
              aria-pressed={mode === 'month'}
              className={`cursor-pointer rounded-full px-3 py-1 text-[12.5px] font-medium transition-all ${
                mode === 'month'
                  ? 'bg-surface-elevated text-ink-primary shadow-pill'
                  : 'text-ink-secondary hover:text-ink-primary'
              }`}
            >
              Month
            </button>
          </div>

          <div className="hidden items-center gap-1 sm:flex" aria-hidden="true">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border-subtle bg-surface text-ink-muted">
              <ChevronLeft className="h-4 w-4" />
            </span>
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border-subtle bg-surface text-ink-muted">
              <ChevronRight className="h-4 w-4" />
            </span>
          </div>
        </div>
      </div>

      {mode === '3day' ? (
        <div
          className="overflow-x-auto rounded-[16px] border border-border-subtle bg-surface"
          style={{ boxShadow: 'var(--shadow-card)' }}
        >
          <div className="min-w-[600px]">
            {/* Day headers */}
            <div className="grid grid-cols-[64px_repeat(3,1fr)] border-b border-border-subtle">
              <div className="p-3" />
              {THREE_DAYS.map((day) => (
                <div
                  key={day.key}
                  className="flex items-center gap-2 border-l border-border-subtle px-4 py-3"
                >
                  <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-ink-muted">
                    {day.dayName}
                  </span>
                  <span
                    className={`tabular-nums inline-flex h-7 w-7 items-center justify-center rounded-full text-[13px] font-semibold ${
                      day.isToday
                        ? 'bg-warm text-ink-inverse'
                        : 'text-ink-primary'
                    }`}
                  >
                    {day.dateNum}
                  </span>
                </div>
              ))}
            </div>

            {/* All-day row */}
            <div className="grid grid-cols-[64px_repeat(3,1fr)] border-b border-border-subtle bg-surface-subtle/35">
              <div className="flex items-center justify-end px-2.5 py-2 font-mono text-[10px] uppercase tracking-[0.08em] text-ink-muted">
                All day
              </div>
              {THREE_DAYS.map((day) => (
                <div key={day.key} className="min-h-[36px] border-l border-border-subtle p-1.5" />
              ))}
            </div>

            {/* Hourly rows */}
            <div className="relative divide-y divide-border-subtle/60">
              {HOURS.map((hour) => (
                <div key={hour} className="grid h-12 grid-cols-[64px_repeat(3,1fr)]">
                  <div className="tabular-nums -mt-2 pr-2.5 text-right font-mono text-[10.5px] text-ink-muted">
                    {hour}
                  </div>
                  {THREE_DAYS.map((day) => {
                    const match = datedTasks.find(
                      (t) => t.dueLabel === day.label && t.timeLabel === hour,
                    )
                    return (
                      <div key={day.key} className="relative border-l border-border-subtle px-1.5 py-1">
                        {match && (
                          <div className="flex h-full items-center gap-1.5 rounded-lg bg-surface-subtle px-2.5 py-1 text-[12px] font-medium text-ink-primary">
                            <span
                              className="h-2 w-2 shrink-0 rounded-full"
                              style={{ backgroundColor: getSwatchColor(match.color) }}
                            />
                            <span className="truncate">{match.title}</span>
                          </div>
                        )}
                      </div>
                    )
                  })}
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div
          className="overflow-hidden rounded-[16px] border border-border-subtle bg-surface"
          style={{ boxShadow: 'var(--shadow-card)' }}
        >
          <div className="grid grid-cols-7 border-b border-border-subtle bg-surface-subtle/40">
            {WEEKDAYS.map((day) => (
              <div
                key={day}
                className="px-2 py-2.5 text-center font-mono text-[10.5px] font-medium uppercase tracking-[0.08em] text-ink-muted"
              >
                {day}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7 divide-x divide-y divide-border-subtle/60">
            {DEC_2026_CELLS.map((cell, index) => {
              const isToday = cell.day === 27
              return (
                <div
                  key={index}
                  className={`min-h-[76px] p-2 sm:min-h-[96px] sm:p-2.5 ${
                    cell.day === null ? 'bg-surface-subtle/20' : ''
                  }`}
                >
                  {cell.day !== null && (
                    <div className="flex flex-col gap-1.5">
                      <span
                        className={`tabular-nums inline-flex h-6 w-6 items-center justify-center rounded-full text-[12px] font-medium ${
                          isToday ? 'bg-warm font-semibold text-ink-inverse' : 'text-ink-secondary'
                        }`}
                      >
                        {cell.day}
                      </span>
                      {cell.markers && cell.markers.length > 0 && (
                        <div className="flex flex-wrap gap-1">
                          {cell.markers.map((color, idx) => (
                            <span
                              key={idx}
                              className="h-1.5 w-1.5 rounded-full sm:h-2 sm:w-2"
                              style={{ backgroundColor: `var(--swatch-${color})` }}
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      )}
    </section>
  )
}
