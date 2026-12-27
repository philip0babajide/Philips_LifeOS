import type { LibraryEntry, PreviewGoal, PreviewProject } from '../types/app'

/**
 * Static preview fixtures matching the project names described in spec.md.
 * IndexedDB persistence and full CRUD will replace these in Milestone 2.
 */
export const PREVIEW_PROJECTS: PreviewProject[] = [
  {
    id: 'mit-competence',
    name: 'MIT Level competence from Nigeria',
    color: 'terracotta',
    tasks: [
      {
        id: 't-1',
        title: 'Linear Algebra problem set 01',
        completed: false,
        dueLabel: 'Mon, Dec 28',
        timeLabel: '09:00',
        inFocus: true,
        projectId: 'mit-competence',
        projectName: 'MIT Level competence from Nigeria',
        color: 'terracotta',
      },
      {
        id: 't-2',
        title: 'Review lecture notes on eigenvalues',
        completed: false,
        dueLabel: 'Wed, Dec 30',
        timeLabel: '14:00',
        projectId: 'mit-competence',
        projectName: 'MIT Level competence from Nigeria',
        color: 'terracotta',
      },
      {
        id: 't-3',
        title: 'Bookmark OCW syllabus & reading list',
        completed: true,
        projectId: 'mit-competence',
        projectName: 'MIT Level competence from Nigeria',
        color: 'terracotta',
      },
    ],
  },
  {
    id: 'books',
    name: 'Books in Progress',
    color: 'ochre',
    tasks: [
      {
        id: 't-4',
        title: 'Deep Work — Chapter 2 summary',
        completed: false,
        dueLabel: 'Tue, Dec 29',
        timeLabel: '20:00',
        projectId: 'books',
        projectName: 'Books in Progress',
        color: 'ochre',
      },
      {
        id: 't-5',
        title: 'How to Take Smart Notes (pp. 45–80)',
        completed: false,
        projectId: 'books',
        projectName: 'Books in Progress',
        color: 'ochre',
      },
    ],
  },
  {
    id: 'learning-how-to-learn',
    name: 'Learning how to Learn',
    color: 'sage',
    tasks: [
      {
        id: 't-6',
        title: 'Set up spaced-repetition review cadence',
        completed: false,
        dueLabel: 'Thu, Dec 31',
        timeLabel: '10:30',
        projectId: 'learning-how-to-learn',
        projectName: 'Learning how to Learn',
        color: 'sage',
      },
      {
        id: 't-7',
        title: 'Practice Feynman recall on one concept',
        completed: true,
        projectId: 'learning-how-to-learn',
        projectName: 'Learning how to Learn',
        color: 'sage',
      },
    ],
  },
  {
    id: 'portfolio',
    name: 'Portfolio Website Project',
    color: 'slate',
    tasks: [
      {
        id: 't-8',
        title: 'Draft concise hero copy & selected work',
        completed: false,
        dueLabel: 'Mon, Dec 28',
        timeLabel: '16:00',
        projectId: 'portfolio',
        projectName: 'Portfolio Website Project',
        color: 'slate',
      },
      {
        id: 't-9',
        title: 'Audit mobile spacing & contrast',
        completed: false,
        projectId: 'portfolio',
        projectName: 'Portfolio Website Project',
        color: 'slate',
      },
    ],
  },
  {
    id: 'learning-ai',
    name: 'Learning how to use AI',
    color: 'clay',
    tasks: [
      {
        id: 't-10',
        title: 'Document repeatable prompt templates',
        completed: false,
        dueLabel: 'Wed, Dec 30',
        timeLabel: '11:00',
        projectId: 'learning-ai',
        projectName: 'Learning how to use AI',
        color: 'clay',
      },
    ],
  },
  {
    id: 'africa',
    name: 'Africa',
    color: 'olive',
    tasks: [
      {
        id: 't-11',
        title: 'Collect essays on infrastructure & growth',
        completed: false,
        projectId: 'africa',
        projectName: 'Africa',
        color: 'olive',
      },
    ],
  },
]

export const PREVIEW_GOALS: PreviewGoal[] = [
  {
    id: 'g-1',
    title: 'Complete MIT 18.06 Linear Algebra',
    subtitle: 'Lectures, problem sets, and final synthesis notes',
    progress: 34,
    targetDate: 'Mar 2027',
    color: 'terracotta',
  },
  {
    id: 'g-2',
    title: 'Ship personal portfolio v1',
    subtitle: 'Minimal site with 3 documented case studies',
    progress: 55,
    targetDate: 'Jan 2027',
    color: 'slate',
  },
  {
    id: 'g-3',
    title: 'Read 12 foundational books',
    subtitle: 'Active reading notes kept inside Books in Progress',
    progress: 25,
    targetDate: 'Dec 2027',
    color: 'ochre',
  },
]

export const PREVIEW_LIBRARY: LibraryEntry[] = [
  {
    id: 'l-1',
    title: 'Systems Thinking Notes',
    meta: 'Shelved · 4 tasks',
    color: 'stone',
    tab: 'shelf',
  },
  {
    id: 'l-2',
    title: 'First-principles writing sprint',
    meta: 'Completed Dec 2026',
    color: 'sage',
    tab: 'accomplished',
  },
  {
    id: 'l-3',
    title: 'Compare offline storage libraries',
    meta: 'Archived from Portfolio Website Project',
    color: 'slate',
    tab: 'archived',
  },
]
