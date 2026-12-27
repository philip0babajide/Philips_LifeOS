import { CalendarDays, LayoutGrid, Menu, Moon, Plus, Sun } from 'lucide-react'
import type { AppView, Theme } from '../types/app'

interface TopNavProps {
  activeView: AppView
  theme: Theme
  onSelectView: (view: AppView) => void
  onOpenDrawer: () => void
  onToggleTheme: () => void
  onNewProject: () => void
}

export function TopNav({
  activeView,
  theme,
  onSelectView,
  onOpenDrawer,
  onToggleTheme,
  onNewProject,
}: TopNavProps) {
  const isBoard = activeView === 'board'
  const isCalendar = activeView === 'calendar'

  return (
    <header
      className="header-blur sticky top-0 z-30 border-b border-border-subtle transition-colors duration-200"
      aria-label="Primary header"
    >
      <div className="mx-auto flex h-14 max-w-[1600px] items-center justify-between gap-2 px-3 sm:h-16 sm:px-5">
        {/* Left: Drawer trigger + App identity */}
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
          <button
            id="nav-drawer-open-btn"
            type="button"
            onClick={onOpenDrawer}
            aria-label="Open navigation menu"
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-[10px] text-ink-secondary transition-colors hover:bg-surface-subtle hover:text-ink-primary active:scale-[0.97]"
          >
            <Menu className="h-[19px] w-[19px]" strokeWidth={1.85} />
          </button>

          <button
            id="nav-brand-btn"
            type="button"
            onClick={() => onSelectView('board')}
            className="flex cursor-pointer items-center gap-2.5 rounded-[10px] px-1 py-1 text-left transition-opacity hover:opacity-80"
          >
            <span
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-accent shadow-sm"
              aria-hidden="true"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none">
                <rect x="4" y="5" width="4" height="14" rx="1.5" fill="var(--text-inverse)" />
                <rect x="10" y="5" width="4" height="9.5" rx="1.5" fill="var(--accent-warm)" />
                <rect x="16" y="5" width="4" height="12" rx="1.5" fill="var(--text-inverse)" fillOpacity="0.65" />
              </svg>
            </span>
            <span className="truncate text-[16px] font-semibold tracking-[-0.02em] text-ink-primary">
              Life OS
            </span>
          </button>
        </div>

        {/* Center: Desktop Board | Calendar switcher */}
        <nav
          aria-label="Primary view switcher"
          className="hidden items-center rounded-full border border-border-subtle bg-surface-subtle/90 p-1 sm:inline-flex"
        >
          <button
            id="switcher-board-btn"
            type="button"
            onClick={() => onSelectView('board')}
            aria-pressed={isBoard}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-1.5 text-[13px] font-medium transition-all duration-150 ${
              isBoard
                ? 'bg-surface-elevated text-ink-primary shadow-pill'
                : 'text-ink-secondary hover:text-ink-primary'
            }`}
          >
            <LayoutGrid className="h-3.5 w-3.5" strokeWidth={1.9} />
            Board
          </button>
          <button
            id="switcher-calendar-btn"
            type="button"
            onClick={() => onSelectView('calendar')}
            aria-pressed={isCalendar}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-1.5 text-[13px] font-medium transition-all duration-150 ${
              isCalendar
                ? 'bg-surface-elevated text-ink-primary shadow-pill'
                : 'text-ink-secondary hover:text-ink-primary'
            }`}
          >
            <CalendarDays className="h-3.5 w-3.5" strokeWidth={1.9} />
            Calendar
          </button>
        </nav>

        {/* Right: Theme toggle + primary + Project CTA */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            id="theme-toggle-btn"
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-[10px] border border-border-subtle bg-surface text-ink-secondary transition-all duration-150 hover:border-border-strong hover:bg-surface-elevated hover:text-ink-primary active:scale-[0.97]"
          >
            {theme === 'dark' ? (
              <Sun className="h-[17px] w-[17px]" strokeWidth={1.85} />
            ) : (
              <Moon className="h-[17px] w-[17px]" strokeWidth={1.85} />
            )}
          </button>

          <button
            id="new-project-btn"
            type="button"
            onClick={onNewProject}
            className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-[10px] bg-accent px-3 text-[13px] font-medium text-ink-inverse shadow-sm transition-all duration-150 hover:bg-accent-hover active:scale-[0.98] sm:px-3.5"
          >
            <Plus className="h-4 w-4" strokeWidth={2.2} />
            <span>Project</span>
          </button>
        </div>
      </div>

      {/* Mobile Board | Calendar switcher strip */}
      <div className="flex justify-center border-t border-border-subtle/70 px-3 py-2 sm:hidden">
        <nav
          aria-label="Mobile view switcher"
          className="grid w-full max-w-xs grid-cols-2 rounded-full border border-border-subtle bg-surface-subtle/90 p-1"
        >
          <button
            id="mobile-switcher-board-btn"
            type="button"
            onClick={() => onSelectView('board')}
            aria-pressed={isBoard}
            className={`inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] font-medium transition-all duration-150 ${
              isBoard
                ? 'bg-surface-elevated text-ink-primary shadow-pill'
                : 'text-ink-secondary hover:text-ink-primary'
            }`}
          >
            <LayoutGrid className="h-3.5 w-3.5" strokeWidth={1.9} />
            Board
          </button>
          <button
            id="mobile-switcher-calendar-btn"
            type="button"
            onClick={() => onSelectView('calendar')}
            aria-pressed={isCalendar}
            className={`inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full px-3 py-1.5 text-[13px] font-medium transition-all duration-150 ${
              isCalendar
                ? 'bg-surface-elevated text-ink-primary shadow-pill'
                : 'text-ink-secondary hover:text-ink-primary'
            }`}
          >
            <CalendarDays className="h-3.5 w-3.5" strokeWidth={1.9} />
            Calendar
          </button>
        </nav>
      </div>
    </header>
  )
}
