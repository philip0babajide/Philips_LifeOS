export type AppView = 'board' | 'calendar' | 'timeline' | 'goals' | 'library'

export type CalendarMode = '3day' | 'month'

export type LibraryTab = 'shelf' | 'accomplished' | 'archived'

export type Theme = 'light' | 'dark'

export type ProjectColor =
  | 'terracotta'
  | 'sage'
  | 'ochre'
  | 'slate'
  | 'clay'
  | 'olive'
  | 'stone'

export interface PreviewTask {
  id: string
  title: string
  completed: boolean
  dueLabel?: string
  timeLabel?: string
  inFocus?: boolean
  projectId: string
  projectName: string
  color: ProjectColor
}

export interface PreviewProject {
  id: string
  name: string
  color: ProjectColor
  collapsed?: boolean
  tasks: PreviewTask[]
}

export interface PreviewGoal {
  id: string
  title: string
  subtitle: string
  progress: number
  targetDate: string
  color: ProjectColor
}

export interface LibraryEntry {
  id: string
  title: string
  meta: string
  color: ProjectColor
  tab: LibraryTab
}

export const PROJECT_COLOR_OPTIONS: { id: ProjectColor; label: string; varName: string }[] = [
  { id: 'terracotta', label: 'Terracotta', varName: 'var(--swatch-terracotta)' },
  { id: 'sage', label: 'Sage', varName: 'var(--swatch-sage)' },
  { id: 'ochre', label: 'Ochre', varName: 'var(--swatch-ochre)' },
  { id: 'slate', label: 'Slate', varName: 'var(--swatch-slate)' },
  { id: 'clay', label: 'Clay', varName: 'var(--swatch-clay)' },
  { id: 'olive', label: 'Olive', varName: 'var(--swatch-olive)' },
  { id: 'stone', label: 'Stone', varName: 'var(--swatch-stone)' },
]

export function getSwatchColor(color: ProjectColor): string {
  return `var(--swatch-${color})`
}
