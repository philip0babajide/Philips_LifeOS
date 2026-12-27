import { useState } from 'react'
import { Check, ChevronDown, ChevronRight, Plus, Sparkles } from 'lucide-react'
import { getSwatchColor, type PreviewProject } from '../types/app'

interface BoardShellProps {
  projects: PreviewProject[]
  onNewProject: () => void
  onToggleTask: (projectId: string, taskId: string) => void
  onNotify: (message: string) => void
}

export function BoardShell({
  projects,
  onNewProject,
  onToggleTask,
  onNotify,
}: BoardShellProps) {
  const [collapsedIds, setCollapsedIds] = useState<Record<string, boolean>>({})

  const toggleCollapsed = (projectId: string) => {
    setCollapsedIds((prev) => ({ ...prev, [projectId]: !prev[projectId] }))
  }

  return (
    <section
      id="view-board"
      aria-label="Project board"
      className="flex min-h-[calc(100vh-4rem)] flex-col"
    >
      {/* Subtle section bar */}
      <div className="mx-auto flex w-full max-w-[1600px] items-baseline justify-between gap-4 px-4 pt-5 pb-3 sm:px-6 sm:pt-6">
        <div className="min-w-0">
          <h1 className="text-[20px] font-semibold tracking-[-0.025em] text-ink-primary sm:text-[22px]">
            Board
          </h1>
          <p className="mt-0.5 text-[13px] text-ink-muted">
            {projects.length} active projects · design system shell preview
          </p>
        </div>
      </div>

      {/* Horizontal project columns */}
      <div className="board-scroll flex flex-1 items-start gap-4 overflow-x-auto px-4 pt-2 pb-10 sm:px-6">
        {projects.map((project) => {
          const completedCount = project.tasks.filter((t) => t.completed).length
          const totalCount = project.tasks.length
          const isCollapsed = Boolean(collapsedIds[project.id])
          const swatch = getSwatchColor(project.color)

          return (
            <article
              key={project.id}
              data-project-id={project.id}
              className="board-column flex w-[min(86vw,308px)] shrink-0 flex-col rounded-[16px] border border-border-subtle bg-surface transition-shadow duration-200 hover:shadow-card sm:w-[308px]"
              style={{ boxShadow: 'var(--shadow-card)' }}
            >
              {/* Column Header */}
              <div className="flex items-start justify-between gap-2 px-4 pt-4 pb-3">
                <button
                  type="button"
                  onClick={() => toggleCollapsed(project.id)}
                  aria-expanded={!isCollapsed}
                  className="group flex min-w-0 flex-1 cursor-pointer items-start gap-2.5 text-left"
                >
                  <span
                    className="mt-[7px] h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: swatch }}
                    aria-hidden="true"
                  />
                  <span className="min-w-0 flex-1 text-[14px] font-semibold leading-snug tracking-[-0.01em] text-ink-primary">
                    {project.name}
                  </span>
                </button>

                <div className="flex shrink-0 items-center gap-1 pt-0.5">
                  <span className="tabular-nums font-mono text-[11px] font-medium text-ink-muted">
                    {completedCount}/{totalCount}
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleCollapsed(project.id)}
                    aria-label={isCollapsed ? `Expand ${project.name}` : `Collapse ${project.name}`}
                    className="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-md text-ink-muted transition-colors hover:bg-surface-subtle hover:text-ink-primary"
                  >
                    {isCollapsed ? (
                      <ChevronRight className="h-3.5 w-3.5" strokeWidth={2} />
                    ) : (
                      <ChevronDown className="h-3.5 w-3.5" strokeWidth={2} />
                    )}
                  </button>
                </div>
              </div>

              {/* Column Body */}
              {!isCollapsed && (
                <div className="flex flex-col px-2.5 pb-3">
                  <div className="h-px bg-border-subtle/70 mx-1.5 mb-2" />

                  {project.tasks.length === 0 ? (
                    <p className="px-2 py-4 text-center text-[13px] text-ink-muted">
                      No tasks yet
                    </p>
                  ) : (
                    <ul className="space-y-1">
                      {project.tasks.map((task) => (
                        <li key={task.id}>
                          <button
                            type="button"
                            onClick={() => onToggleTask(project.id, task.id)}
                            className="group flex w-full cursor-pointer items-start gap-2.5 rounded-[10px] px-2 py-2 text-left transition-colors hover:bg-surface-subtle/70"
                          >
                            <span
                              className={`mt-[2px] flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-all ${
                                task.completed
                                  ? 'border-sage bg-sage text-ink-inverse'
                                  : 'border-border-strong bg-transparent group-hover:border-ink-secondary'
                              }`}
                              aria-hidden="true"
                            >
                              {task.completed && <Check className="h-2.5 w-2.5" strokeWidth={3} />}
                            </span>
                            <span className="min-w-0 flex-1">
                              <span
                                className={`block text-[13.5px] leading-snug transition-colors ${
                                  task.completed
                                    ? 'text-ink-muted line-through'
                                    : 'text-ink-primary'
                                }`}
                              >
                                {task.title}
                              </span>
                              {(task.dueLabel || task.inFocus) && (
                                <span className="mt-1 flex flex-wrap items-center gap-2 text-[11.5px] text-ink-muted">
                                  {task.dueLabel && (
                                    <span className="tabular-nums">
                                      {task.dueLabel}
                                      {task.timeLabel ? ` · ${task.timeLabel}` : ''}
                                    </span>
                                  )}
                                  {task.inFocus && (
                                    <span className="inline-flex items-center gap-1 font-medium text-warm">
                                      <Sparkles className="h-3 w-3" strokeWidth={2} />
                                      Focus
                                    </span>
                                  )}
                                </span>
                              )}
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Inline + Add a task shell affordance */}
                  <button
                    type="button"
                    onClick={() =>
                      onNotify('Task creation and local storage arrive in Milestone 2.')
                    }
                    className="mt-2 flex w-full cursor-pointer items-center gap-2 rounded-[10px] px-2 py-2 text-[13px] text-ink-muted transition-colors hover:bg-surface-subtle/80 hover:text-ink-primary"
                  >
                    <Plus className="h-3.5 w-3.5" strokeWidth={2} />
                    <span>Add a task</span>
                  </button>
                </div>
              )}
            </article>
          )
        })}

        {/* + New column ghost card */}
        <button
          id="board-new-column-btn"
          type="button"
          onClick={onNewProject}
          className="board-column flex min-h-[120px] w-[min(86vw,260px)] shrink-0 cursor-pointer flex-col items-center justify-center gap-2 rounded-[16px] border border-dashed border-border-strong/90 bg-transparent px-4 py-8 text-[13.5px] font-medium text-ink-muted transition-all duration-150 hover:border-ink-secondary hover:bg-surface/60 hover:text-ink-primary sm:w-[260px]"
        >
          <Plus className="h-4 w-4" strokeWidth={2} />
          <span>New column</span>
        </button>
      </div>
    </section>
  )
}
