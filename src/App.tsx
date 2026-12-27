import { useCallback, useEffect, useState } from 'react'
import { BoardShell } from './components/BoardShell'
import { CalendarShell } from './components/CalendarShell'
import { GoalsShell } from './components/GoalsShell'
import { LibraryShell } from './components/LibraryShell'
import { NavDrawer } from './components/NavDrawer'
import { NewProjectModal } from './components/NewProjectModal'
import { TimelineShell } from './components/TimelineShell'
import { TopNav } from './components/TopNav'
import { PREVIEW_PROJECTS } from './data/previewData'
import { useTheme } from './hooks/useTheme'
import type { AppView, PreviewProject, ProjectColor } from './types/app'

export function App() {
  const { theme, toggleTheme } = useTheme()
  const [activeView, setActiveView] = useState<AppView>('board')
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [projectModalOpen, setProjectModalOpen] = useState(false)
  const [projects, setProjects] = useState<PreviewProject[]>(PREVIEW_PROJECTS)
  const [toast, setToast] = useState<string | null>(null)

  const notify = useCallback((message: string) => {
    setToast(message)
  }, [])

  useEffect(() => {
    if (!toast) return
    const timer = window.setTimeout(() => setToast(null), 3200)
    return () => window.clearTimeout(timer)
  }, [toast])

  const handleToggleTask = useCallback((projectId: string, taskId: string) => {
    setProjects((prev) =>
      prev.map((project) =>
        project.id !== projectId
          ? project
          : {
              ...project,
              tasks: project.tasks.map((task) =>
                task.id === taskId ? { ...task, completed: !task.completed } : task,
              ),
            },
      ),
    )
  }, [])

  const handleCreateProject = useCallback(
    (name: string, color: ProjectColor) => {
      const id = `preview-${Date.now()}`
      setProjects((prev) => [...prev, { id, name, color, tasks: [] }])
      setActiveView('board')
      notify(`Added "${name}" to the preview board.`)
    },
    [notify],
  )

  return (
    <div className="min-h-screen bg-canvas text-ink-primary transition-colors duration-200">
      <TopNav
        activeView={activeView}
        theme={theme}
        onSelectView={setActiveView}
        onOpenDrawer={() => setDrawerOpen(true)}
        onToggleTheme={toggleTheme}
        onNewProject={() => setProjectModalOpen(true)}
      />

      <main>
        {activeView === 'board' && (
          <BoardShell
            projects={projects}
            onNewProject={() => setProjectModalOpen(true)}
            onToggleTask={handleToggleTask}
            onNotify={notify}
          />
        )}
        {activeView === 'calendar' && <CalendarShell projects={projects} />}
        {activeView === 'timeline' && <TimelineShell projects={projects} />}
        {activeView === 'goals' && <GoalsShell />}
        {activeView === 'library' && <LibraryShell onNotify={notify} />}
      </main>

      <NavDrawer
        open={drawerOpen}
        activeView={activeView}
        theme={theme}
        onClose={() => setDrawerOpen(false)}
        onSelectView={setActiveView}
        onToggleTheme={toggleTheme}
      />

      <NewProjectModal
        open={projectModalOpen}
        onClose={() => setProjectModalOpen(false)}
        onCreate={handleCreateProject}
      />

      {/* Non-blocking status toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-4 bottom-5 left-4 z-40 mx-auto w-fit max-w-[calc(100vw-2rem)] rounded-full border border-border-strong bg-surface-elevated px-4 py-2.5 text-center text-[13px] font-medium text-ink-primary"
          style={{ boxShadow: 'var(--shadow-elevated)' }}
        >
          {toast}
        </div>
      )}
    </div>
  )
}

export default App
