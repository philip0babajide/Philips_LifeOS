import { useState } from 'react'
import { RotateCcw } from 'lucide-react'
import { PREVIEW_LIBRARY } from '../data/previewData'
import { getSwatchColor, type LibraryTab } from '../types/app'

interface LibraryShellProps {
  onNotify: (message: string) => void
}

const TABS: { id: LibraryTab; label: string }[] = [
  { id: 'shelf', label: 'Shelf' },
  { id: 'accomplished', label: 'Accomplished' },
  { id: 'archived', label: 'Archived tasks' },
]

export function LibraryShell({ onNotify }: LibraryShellProps) {
  const [activeTab, setActiveTab] = useState<LibraryTab>('shelf')
  const entries = PREVIEW_LIBRARY.filter((entry) => entry.tab === activeTab)

  return (
    <section
      id="view-library"
      aria-label="Library view"
      className="mx-auto flex w-full max-w-[820px] flex-col px-4 pt-5 pb-12 sm:px-6 sm:pt-6"
    >
      <div className="mb-5">
        <p className="font-mono text-[10.5px] font-medium uppercase tracking-[0.14em] text-ink-muted">
          Out of sight, not out of reach
        </p>
        <h1 className="mt-1 text-[20px] font-semibold tracking-[-0.025em] text-ink-primary sm:text-[22px]">
          Library
        </h1>
      </div>

      {/* Tabs */}
      <div
        role="tablist"
        aria-label="Library sections"
        className="mb-5 inline-flex w-fit max-w-full items-center overflow-x-auto rounded-full border border-border-subtle bg-surface-subtle/90 p-1"
      >
        {TABS.map((tab) => {
          const active = activeTab === tab.id
          return (
            <button
              key={tab.id}
              id={`library-tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveTab(tab.id)}
              className={`shrink-0 cursor-pointer rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-all ${
                active
                  ? 'bg-surface-elevated text-ink-primary shadow-pill'
                  : 'text-ink-secondary hover:text-ink-primary'
              }`}
            >
              {tab.label}
            </button>
          )
        })}
      </div>

      {/* Entries */}
      <div
        className="overflow-hidden rounded-[16px] border border-border-subtle bg-surface"
        style={{ boxShadow: 'var(--shadow-card)' }}
      >
        {entries.length === 0 ? (
          <p className="px-6 py-10 text-center text-[13.5px] text-ink-muted">
            Nothing here yet.
          </p>
        ) : (
          <ul className="divide-y divide-border-subtle/70">
            {entries.map((entry) => (
              <li
                key={entry.id}
                className="flex items-center justify-between gap-3 px-4 py-4 sm:px-5"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: getSwatchColor(entry.color) }}
                  />
                  <div className="min-w-0">
                    <p className="truncate text-[14px] font-medium text-ink-primary">
                      {entry.title}
                    </p>
                    <p className="mt-0.5 text-[12px] text-ink-muted">{entry.meta}</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onNotify('Restore actions will be wired to IndexedDB in Milestone 2.')
                  }
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border border-border-subtle bg-surface-subtle/70 px-3 py-1.5 text-[12px] font-medium text-ink-secondary transition-colors hover:bg-surface-hover hover:text-ink-primary"
                >
                  <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.9} />
                  Restore
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}
