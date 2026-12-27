# Life OS — Product Specification

> Product teardown, requirements document (PRD), and technical breakdown for building an offline-first Life OS PWA in Antigravity.

## Contents

1. [Product Teardown](#1-product-teardown)
2. [Product Requirements Document (PRD)](#2-product-requirements-document-prd)
3. [Technical Breakdown](#3-technical-breakdown)

---

## 1. Product Teardown

### Core Value Proposition

Life OS combines a visual multi-project Kanban/card board with lightweight time-blocking and archive drawers (**Shelf**, **Accomplished**, **Archived tasks**) in a warm, low-noise UI (`CLOUD · V1`).

Its biggest strength is **simultaneous visibility**—seeing active projects and their checklists at once without digging through nested folders.

### Observed UX & Layout Breakdown

- **Top Chrome:** App identity (`Life OS`), view switcher (`Board | Calendar`), light/dark theme toggle, and primary `+ Project` CTA.
- **Board View:** Horizontal/multi-column project cards (e.g., *MIT Level competence from Nigeria*, *Books in Progress*, *Learning how to Learn*, *Portfolio Website Project*, *Learning how to use AI*, *Africa*, plus the *Gemini* card you added) featuring:
  - Collapsible bodies
  - Completion ratios (e.g., `0/1`, `0/3`)
  - Inline `+ Add a task` inputs
  - `+ New column` / `+ Project` creation with color swatches
- **Task Detail Modal:**
  - Quick-complete toggle and editable title
  - `Notes...` area
  - `DUE` date & time (e.g., `09:00`), `REPEAT`, and `PROJECT` dropdown
  - `Add to calendar` toggle and reminder selector (e.g., `15 minutes before`)
  - Subtasks (`+ Add a subtask`)
  - `In focus` toggle
  - `Archive` / `Delete` actions
- **Calendar View *(Current Limitation)*:** Shows a narrow multi-day (3-day) hourly grid (`ALL DAY` + time slots). Useful for micro-scheduling, but lacks a month overview for macro planning.
- **Navigation Drawer:** `Board`, `Timeline` (dated items across projects), `Goals` (progress slider), `Library` (*"OUT OF SIGHT, NOT OUT OF REACH"* with **Shelf**, **Accomplished**, and **Archived tasks**), `Spaces`, `Sign out`, and footer metadata (`CLOUD · V1`).

### Strengths vs. Gaps (Antigravity Target Delta)

| Area | Life OS Today | Antigravity Target |
| :--- | :--- | :--- |
| **Offline & Reliability** | Web-first; weak when connectivity drops | Offline-first PWA with local persistence & background sync queue |
| **Calendar** | 3-day hourly view only | 3-day/week hourly view plus full Google-style month view |
| **Hierarchy** | Includes Spaces | Drop Spaces; keep `Projects → Tasks/Subtasks` + Library archives |
| **Auth & Sync** | Account/cloud present | Google Sign-In onboarding + optional Google Calendar sync |
| **Storage & Cost** | — | Free-tier friendly, generous text/task capacity |

---

## 2. Product Requirements Document (PRD)

### Scope & Personas

- **Primary User:** A student/builder juggling parallel projects, reading lists, and research threads across unreliable network conditions.
- **Non-Goals (v1):** Team collaboration/permissions, heavy file/media attachments, and the **Spaces** module.

### Functional Requirements

#### Authentication & Onboarding
- Continue with Google on first launch.
- Persist session and map user data to a `userId`.

#### Board & Project Management
- Create, rename, recolor, reorder, collapse, shelve (**Shelf**), complete (**Accomplished**), and delete projects.
- Inline `+ Add a task` inside any project card.
- Display `completed/total` task counts.

#### Task Editor
- Title and markdown/plain notes.
- Subtasks.
- Due date + time, recurrence, and reminder offset.
- Project reassignment.
- `In focus` flag.
- `Archive` (moves to **Archived tasks**) and `Delete`.

#### Calendar Module
- **Month View:** Multi-week grid with task/due-date indicators and click-to-inspect day drawer.
- **3-Day / Day Hourly View:** All-day strip + timed blocks.
- **Google Calendar Sync:** Opt-in export/import or two-way sync. Start with action/interval-triggered sync + manual refresh to avoid webhook loops and protect free-tier quotas.

#### Drawer Views
- `Board`
- `Timeline` (chronological view of all dated tasks)
- `Goals` (target + slider/progress update)
- `Library` (**Shelf**, **Accomplished**, **Archived tasks**)
- Light/Dark theme toggle

#### PWA & Offline-First Behavior
- Installable web manifest and precached app shell via Service Worker.
- Full CRUD while offline with queued sync on reconnect.
- Visible sync status indicator (`Synced`, `Offline · Pending`, `Conflict`).

### Acceptance Criteria (MVP)

- [ ] Creating, editing, or checking off a task in Airplane Mode survives a hard reload and syncs once back online.
- [ ] Switching between **Board**, **Calendar (3-Day)**, and **Calendar (Month)** preserves active filters and theme.
- [ ] Shelving a project removes it from **Board** and surfaces it in **Library → Shelf** with one-tap restore.

---

## 3. Technical Breakdown

### Recommended Free-Tier Stack

| Layer | Technology |
| :--- | :--- |
| **Frontend** | React/Next.js or Vite + TypeScript, Tailwind CSS, `vite-plugin-pwa` (Workbox service worker) |
| **Local Storage** | IndexedDB (via Dexie or `idb`) for `projects`, `tasks`, `subtasks`, `goals`, and a `syncQueue` outbox |
| **Backend / Auth / DB** | Firebase (Authentication with Google, Cloud Firestore for text/task documents—very cheap for text-heavy workloads—or Supabase for Postgres) |
| **Calendar Integration** | Google Calendar API via OAuth scopes (tokens stored/refreshed safely on a lightweight backend function or Firebase Cloud Functions) |

### Suggested Data Model

| Entity | Fields |
| :--- | :--- |
| **`projects`** | `id`, `ownerId`, `name`, `color`, `status` (`'active' \| 'shelved' \| 'accomplished'`), `sortOrder`, `updatedAt`, `deletedAt` |
| **`tasks`** | `id`, `ownerId`, `projectId`, `title`, `notes`, `dueAt`, `allDay`, `repeatRule`, `reminderMinutes`, `inFocus`, `completed`, `status` (`'active' \| 'archived'`), `googleEventId`, `updatedAt`, `version` |
| **`subtasks`** | `id`, `taskId`, `title`, `completed`, `sortOrder`, `updatedAt` |
| **`goals`** | `id`, `ownerId`, `title`, `progress` (`0–100`), `targetDate`, `updatedAt` |
| **`syncQueue`** | `opId`, `entityType`, `entityId`, `op` (`'upsert' \| 'delete'`), `payload`, `createdAt`, `attempts` |

### Sync & Conflict Rules (Simple, Reliable v1)

1. **Write Path:** Every user edit writes to IndexedDB first (instant UI) and appends an operation to `syncQueue`.
2. **Flush Path:** On the `online` event, app launch, or manual sync, drain `syncQueue` in order using idempotent `opId`s.
3. **Conflict Resolution:** Use Last-Write-Wins (LWW) per field/document based on server/client `updatedAt` timestamps, plus a non-blocking *"Kept local/remote version"* toast for calendar-linked tasks. Avoid over-engineering full CRDTs on day one.

### Suggested Build Sequence

1. **Scaffold & Theme:** App shell, Light/Dark tokens, Board + Calendar switcher, navigation drawer (without Spaces).
2. **Local-First CRUD:** IndexedDB stores, Board columns, Task modal, and Library tabs.
3. **Calendar Views:** Month grid, 3-day hourly grid, Timeline, and Goals.
4. **Auth & Cloud Sync:** Google Sign-In, Firestore rules, and `syncQueue` worker.
5. **PWA & Calendar Sync:** Manifest, offline fallback, and opt-in Google Calendar sync.
