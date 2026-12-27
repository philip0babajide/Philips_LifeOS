import { useEffect, useRef, useState, type FormEvent } from 'react'
import { X } from 'lucide-react'
import { PROJECT_COLOR_OPTIONS, type ProjectColor } from '../types/app'

interface NewProjectModalProps {
  open: boolean
  onClose: () => void
  onCreate: (name: string, color: ProjectColor) => void
}

export function NewProjectModal({ open, onClose, onCreate }: NewProjectModalProps) {
  const [name, setName] = useState('')
  const [color, setColor] = useState<ProjectColor>('terracotta')
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (!open) return
    const timer = window.setTimeout(() => inputRef.current?.focus(), 40)
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.clearTimeout(timer)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [open, onClose])

  if (!open) return null

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    const trimmed = name.trim()
    if (!trimmed) return
    onCreate(trimmed, color)
    setName('')
    setColor('terracotta')
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="new-project-modal-title"
    >
      <div
        onClick={onClose}
        className="absolute inset-0"
        style={{ backgroundColor: 'var(--bg-overlay)' }}
      />

      <form
        onSubmit={handleSubmit}
        className="relative w-full max-w-[400px] rounded-[18px] border border-border-subtle bg-surface-elevated p-5"
        style={{ boxShadow: 'var(--shadow-elevated)' }}
      >
        <div className="mb-4 flex items-center justify-between">
          <h2
            id="new-project-modal-title"
            className="text-[16px] font-semibold tracking-[-0.02em] text-ink-primary"
          >
            New project
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-surface-subtle hover:text-ink-primary"
          >
            <X className="h-4 w-4" strokeWidth={2} />
          </button>
        </div>

        <label
          htmlFor="new-project-name"
          className="mb-1.5 block font-mono text-[10.5px] font-medium uppercase tracking-[0.1em] text-ink-muted"
        >
          Project name
        </label>
        <input
          ref={inputRef}
          id="new-project-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g., Systems Engineering"
          className="w-full rounded-[10px] border border-border-strong bg-surface px-3.5 py-2.5 text-[14px] text-ink-primary placeholder:text-ink-muted focus:border-warm focus:outline-none"
        />

        <div className="mt-4">
          <span className="mb-2 block font-mono text-[10.5px] font-medium uppercase tracking-[0.1em] text-ink-muted">
            Color
          </span>
          <div className="flex flex-wrap gap-2">
            {PROJECT_COLOR_OPTIONS.map((option) => {
              const selected = color === option.id
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setColor(option.id)}
                  aria-label={option.label}
                  aria-pressed={selected}
                  title={option.label}
                  className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border-2 transition-transform hover:scale-105 ${
                    selected ? 'border-ink-primary' : 'border-transparent'
                  }`}
                >
                  <span
                    className="h-5 w-5 rounded-full"
                    style={{ backgroundColor: option.varName }}
                  />
                </button>
              )
            })}
          </div>
        </div>

        <p className="mt-4 text-[12px] text-ink-muted">
          Preview only — changes reset on reload until IndexedDB lands in Milestone 2.
        </p>

        <div className="mt-5 flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-[10px] px-3.5 py-2 text-[13px] font-medium text-ink-secondary transition-colors hover:bg-surface-subtle hover:text-ink-primary"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={!name.trim()}
            className="cursor-pointer rounded-[10px] bg-accent px-4 py-2 text-[13px] font-medium text-ink-inverse transition-all hover:bg-accent-hover disabled:cursor-not-allowed disabled:opacity-45"
          >
            Create project
          </button>
        </div>
      </form>
    </div>
  )
}
