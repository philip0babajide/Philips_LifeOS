import { useEffect, useRef } from 'react'
import {
  Archive,
  Clock3,
  LayoutGrid,
  Moon,
  Sun,
  Target,
  X,
} from 'lucide-react'
import type { AppView, Theme } from '../types/app'

interface NavDrawerProps {
  open: boolean
  activeView: AppView
  theme: Theme
  onClose: () => void
  onSelectView: (view: AppView) => void
  onToggleTheme: () => void
}

const DRAWER_ITEMS: {
  id: AppView
  label: string
  description: string
  icon: typeof LayoutGrid
}[] = [
  {
    id: 'board',
    label: 'Board',
    description: 'Active projects at a glance',
    icon: LayoutGrid,
  },
  {
    id: 'timeline',
    label: 'Timeline',
    description: 'Dated items across projects',
    icon: Clock3,
  },
  {
    id: 'goals',
    label: 'Goals',
    description: 'Targets & steady progress',
    icon: Target,
  },
  {
    id: 'library',
    label: 'Library',
    description: 'Shelf, accomplished & archived',
    icon: Archive,
  },
]

export function NavDrawer({
  open,
  activeView,
  theme,
  onClose,
  onSelectView,
  onToggleTheme,
}: NavDrawerProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [open, onClose])

  return (
    <div
      className={`fixed inset-0 z-50 transition-[visibility] duration-200 ${
        open ? 'pointer-events-auto visible' : 'pointer-events-none invisible'
      }`}
      aria-hidden={!open}
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className={`absolute inset-0 transition-opacity duration-200 ${
          open ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ backgroundColor: 'var(--bg-overlay)' }}
      />

      {/* Drawer panel */}
      <aside
        id="nav-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Workspace navigation"
        className={`relative flex h-full w-[min(304px,86vw)] flex-col border-r border-border-subtle bg-drawer transition-transform duration-[250ms] ease-out ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
        style={{ boxShadow: open ? 'var(--shadow-drawer)' : 'none' }}
      >
        {/* Drawer header */}
        <div className="flex h-16 items-center justify-between border-b border-border-subtle px-4">
          <div className="flex items-center gap-2.5">
            <span
              className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent"
              aria-hidden="true"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
                <rect x="4" y="5" width="4" height="14" rx="1.5" fill="var(--text-inverse)" />
                <rect x="10" y="5" width="4" height="9.5" rx="1.5" fill="var(--accent-warm)" />
                <rect x="16" y="5" width="4" height="12" rx="1.5" fill="var(--text-inverse)" fillOpacity="0.65" />
              </svg>
            </span>
            <div className="flex flex-col">
              <span className="text-[15px] font-semibold leading-tight tracking-[-0.02em] text-ink-primary">
                Life OS
              </span>
              <span className="text-[11px] text-ink-muted">Personal workspace</span>
            </div>
          </div>

          <button
            ref={closeButtonRef}
            id="nav-drawer-close-btn"
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-[10px] text-ink-secondary transition-colors hover:bg-surface-subtle hover:text-ink-primary"
          >
            <X className="h-[18px] w-[18px]" strokeWidth={1.85} />
          </button>
        </div>

        {/* Navigation links (intentionally no Spaces per spec.md) */}
        <nav className="flex-1 overflow-y-auto px-3 py-4" aria-label="Drawer sections">
          <p className="mb-2 px-3 font-mono text-[10px] font-medium uppercase tracking-[0.12em] text-ink-muted">
            Views
          </p>
          <ul className="space-y-1">
            {DRAWER_ITEMS.map((item) => {
              const Icon = item.icon
              const active = activeView === item.id

              return (
                <li key={item.id}>
                  <button
                    id={`drawer-item-${item.id}`}
                    type="button"
                    onClick={() => {
                      onSelectView(item.id)
                      onClose()
                    }}
                    aria-current={active ? 'page' : undefined}
                    className={`group flex w-full cursor-pointer items-center gap-3 rounded-xl px-3 py-2.5 text-left transition-all duration-150 ${
                      active
                        ? 'bg-surface-elevated text-ink-primary shadow-card'
                        : 'text-ink-secondary hover:bg-surface-subtle/80 hover:text-ink-primary'
                    }`}
                  >
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] transition-colors ${
                        active
                          ? 'bg-warm-soft text-warm'
                          : 'bg-surface-subtle/80 text-ink-secondary group-hover:text-ink-primary'
                      }`}
                    >
                      <Icon className="h-[18px] w-[18px]" strokeWidth={1.85} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[14px] font-medium leading-tight">
                        {item.label}
                      </span>
                      <span className="mt-0.5 block truncate text-[12px] text-ink-muted">
                        {item.description}
                      </span>
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        </nav>

        {/* Drawer footer */}
        <div className="border-t border-border-subtle p-3">
          <button
            id="drawer-theme-toggle-btn"
            type="button"
            onClick={onToggleTheme}
            className="mb-3 flex w-full cursor-pointer items-center justify-between rounded-xl border border-border-subtle bg-surface px-3.5 py-2.5 text-[13px] font-medium text-ink-primary transition-colors hover:bg-surface-elevated"
          >
            <span className="flex items-center gap-2.5">
              {theme === 'dark' ? (
                <Sun className="h-4 w-4 text-warm" strokeWidth={1.9} />
              ) : (
                <Moon className="h-4 w-4 text-ink-secondary" strokeWidth={1.9} />
              )}
              <span>{theme === 'dark' ? 'Light appearance' : 'Dark appearance'}</span>
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-ink-muted">
              {theme}
            </span>
          </button>

          <div className="flex items-center justify-between px-1.5">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-medium uppercase tracking-[0.1em] text-ink-muted">
              <span
                className="h-1.5 w-1.5 rounded-full bg-sage"
                aria-hidden="true"
              />
              CLOUD · V1
            </span>
            <span className="font-mono text-[10px] text-ink-muted">Shell M1</span>
          </div>
        </div>
      </aside>
    </div>
  )
}
