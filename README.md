
# PRIORA

### Personal Priority Journal

*Make space for what matters.*

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![Tests](https://img.shields.io/badge/Tests-294%20Passed-success)
![Coverage](https://img.shields.io/badge/Coverage-97.75%25-success)
![Lighthouse](https://img.shields.io/badge/Lighthouse-100%2F100-success)


## Live Demo

**[Launch PRIORA](https://priora-journal.netlify.app)**

PRIORA is publicly available and hosted on Netlify.

No installation, account registration, or backend
configuration is required.

Task data is stored locally in each user's browser.

**Source Code:** [GitHub Repository](https://github.com/rumeysakcbs/priora)

---


PRIORA is a personal task and priority management application
built around the Eisenhower Matrix.

It helps users organize their responsibilities, manage
priorities, and focus on meaningful work through a calm,
intuitive, and visually consistent interface.

The application is developed as an independent frontend
using React, TypeScript, Vite, and Tailwind CSS.

---

## Screenshots

### Light Mode

![PRIORA Light Mode Dashboard](docs/screenshots/01-dashboard-light.png)

### Dark Mode

![PRIORA Dark Mode Dashboard](docs/screenshots/02-dashboard-dark.png)

<details>
<summary><strong>View more application screenshots</strong></summary>

### Empty Dashboard

![PRIORA Empty Dashboard](docs/screenshots/03-empty-dashboard.png)

### Task Creation and Editing

<p align="center">
  <img src="docs/screenshots/04-create-task.png" width="48%" alt="Create Task Modal" />
  <img src="docs/screenshots/05-edit-task.png" width="48%" alt="Edit Task Modal" />
</p>

### Completed Tasks

![Completed Tasks](docs/screenshots/06-completed-tasks.png)

### Storage Error Handling

![Storage Error and Retry Mechanism](docs/screenshots/07-storage-error.png)

The application displays a persistent error notification
when browser storage operations fail, allowing users
to retry saving their changes.

</details>

---

## Table of Contents

- [Project Overview](#project-overview)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Software Architecture](#software-architecture)
- [Data Model](#data-model)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Available Scripts](#available-scripts)
- [Testing and Code Quality](#testing-and-code-quality)
- [Lighthouse Results](#lighthouse-results)
- [Design Decisions](#design-decisions)
- [Known Limitations](#known-limitations)
- [Future Improvements](#future-improvements)
- [Project Documentation](#project-documentation)
- [Project Status](#project-status)
- [Author](#author)

---

## Project Overview

Traditional task management applications often present
responsibilities as a single list, making it difficult
to distinguish between urgent and important activities.

PRIORA addresses this problem by combining task management
with visual priority planning through the Eisenhower Matrix.

The application allows users to organize tasks into four
priority categories while maintaining an independent Inbox
for newly created tasks.

The project was developed with a focus on:

- Component-based frontend architecture
- Separation of concerns
- Predictable state management
- Type-safe software development
- Runtime data validation
- Intuitive drag-and-drop interactions
- Persistent browser-based storage
- Error handling and recovery
- Automated software testing
- Accessible and consistent user interfaces

---

## Features

### Task Management

- Create, view, update, and delete tasks.
- Add optional descriptions and deadlines.
- Manage Important and Urgent labels independently.
- Complete tasks and restore completed tasks.
- Undo the most recent deletion within 8 seconds.
- Validate task input before accepting changes.

### Eisenhower Matrix

PRIORA organizes tasks into four priority categories:

| Category | Priority | Purpose |
| --- | --- | --- |
| Do First | Important & Urgent | Tasks requiring immediate attention |
| Schedule | Important & Not Urgent | Important activities that can be planned |
| Delegate | Not Important & Urgent | Urgent activities with lower importance |
| Eliminate | Not Important & Not Urgent | Low-priority activities |

New tasks are initially added to the Inbox.

Users can move tasks between the Inbox and the four
matrix categories using drag-and-drop interactions.

Priority labels and matrix placement remain independent,
allowing users to organize tasks according to their
personal preferences.

### Drag and Drop

- Move tasks between priority categories.
- Move tasks from the Inbox to the matrix.
- Return tasks from the matrix to the Inbox.
- Preserve task labels during movement.
- Validate movement operations.
- Display visual movement feedback.
- Support keyboard-based task movement.

### Deadline Management

- Optional task deadlines
- Upcoming deadline indicators
- Due today notifications
- Overdue indicators
- Visual warnings starting three days before the deadline

Deadline status does not automatically change a task's
priority labels or matrix position.

### Completed Tasks

- Separate collapsible completed tasks section
- Task completion tracking
- Restore completed tasks to the Inbox
- Delete completed tasks
- Display completed task counts

### Data Persistence

- Automatic LocalStorage persistence
- Runtime task schema validation
- Recovery of valid tasks from corrupted data
- Detection of malformed and duplicate task records
- Backup of corrupted storage content
- Storage failure notifications
- Manual retry mechanism

If a save operation fails, tasks remain available in
the application's current memory state.

The user is notified that changes have not been saved
and can retry the persistence operation before refreshing
the page.

### User Experience

- Soft Personal Journal visual identity
- Light and Dark Mode
- Persistent theme preference
- Responsive layout implementation
- Independent scrolling within desktop task containers
- Collapsible completed tasks section
- Keyboard navigation
- Visible keyboard focus indicators
- Automatic initial focus in task modals
- Contextual form validation messages
- Accessible form labels and controls
- Persistent storage error notifications

---

## Technology Stack

| Technology | Version | Purpose |
| --- | --- | --- |
| React | 19.3.1 | User interface development |
| TypeScript | 6.0.3 | Type-safe development |
| Vite | 8.4.2 | Build tool and development server |
| Tailwind CSS | 4.3.5 | Styling and responsive layout |
| @dnd-kit/react | 0.5.3 | Drag-and-drop interactions |
| Lucide React | 1.89.0 | Interface icons |
| Vitest | 5.1.2 | Automated testing |
| React Testing Library | 16.3.3 | Component and integration testing |
| jsdom | 29.1.1 | Simulated DOM environment |
| ESLint | 10.15.0 | Static code analysis |
| LocalStorage | Browser API | Local data persistence |

Versions reflect the dependency declarations in
`package.json`, except Vite, which reflects the verified
production build version.

---

## Software Architecture

PRIORA follows a modular, component-based frontend
architecture with separation of concerns.

The application is organized into presentation,
application coordination, state management,
persistence, validation, and utility layers.

```mermaid
flowchart TD
    User[User Interaction]
    UI[React Components]
    App[Application Layer]
    Hooks[Custom Hooks]
    Reducer[Task Reducer]
    State[Application State]
    Validation[Input Validation]
    Recovery[Schema Validation and Recovery]
    Storage[Storage Service]
    LocalStorage[(Browser LocalStorage)]

    User --> UI
    UI --> App
    App --> Hooks
    Hooks --> Validation
    Validation --> Reducer
    Hooks --> Reducer
    Reducer --> State
    State --> UI
    State --> Storage
    Storage --> LocalStorage
    LocalStorage --> Recovery
    Recovery --> State
```

### Presentation Layer

React components are responsible for displaying:

- Task cards
- Priority categories
- Task forms
- Completed tasks
- Theme controls
- Notifications
- Validation messages
- Interaction controls

The presentation layer receives application data and
event handlers through component properties.

### Application Layer

`App.tsx` coordinates the main application components,
task operations, theme management, modal state,
drag-and-drop interactions, and notifications.

### State Management

Task state is managed using React's `useReducer` hook.

The reducer handles predictable state transitions
for task-related operations.

| Action | Responsibility |
| --- | --- |
| ADD_TASK | Create a new task |
| UPDATE_TASK | Update task information |
| DELETE_TASK | Remove a task |
| UNDO_DELETE | Restore the most recently deleted task |
| CLEAR_DELETED_TASK | Clear temporary undo state |
| MOVE_TASK | Change task position |
| TOGGLE_IMPORTANT | Change importance label |
| TOGGLE_URGENT | Change urgency label |
| COMPLETE_TASK | Mark a task as completed |
| RESTORE_TASK | Restore a completed task to the Inbox |

Keeping state transitions separate from presentation
components improves maintainability and testability.

### Custom Hooks

| Hook | Responsibility |
| --- | --- |
| useTasks | Task operations, state and persistence |
| useTheme | Theme preference management |
| useToast | Temporary movement notifications |
| useUndoTimeout | Undo lifecycle and timeout management |

### Persistence Layer

A dedicated storage service handles reading, writing,
and backing up task data.

The application uses the following LocalStorage keys:

| Key | Purpose |
| --- | --- |
| priora.tasks.v1 | Main task data |
| priora.tasks.backup.v1 | Backup of corrupted task data |
| priora.theme | User theme preference |

The application validates stored data during initialization
and recovers valid task records where possible.

Before replacing corrupted storage content, the
persistence mechanism attempts to back it up.

If backup fails, the existing storage content is not
overwritten.

### Storage Error Handling

```mermaid
flowchart TD
    A[Task State Updated]
    B[Validate Existing Storage]
    C{Stored Data Valid?}
    D[Back Up Existing Data]
    E{Backup Successful?}
    F[Save Current Tasks]
    G{Save Successful?}
    H[Clear Storage Error]
    I[Show Backup Error]
    J[Show Save Error]
    K[User Selects Retry]

    A --> B
    B --> C
    C -->|Yes| F
    C -->|No| D
    D --> E
    E -->|Yes| F
    E -->|No| I
    F --> G
    G -->|Yes| H
    G -->|No| J
    I --> K
    J --> K
    K --> B
```

This mechanism prevents storage failures from being
silently ignored and allows users to retry saving
their current task state.

---

## Data Model

The application uses a TypeScript task model to represent
task information, priority labels, position, completion
status, and timestamps.

```typescript
type TaskPosition =
  | 'inbox'
  | 'q1'
  | 'q2'
  | 'q3'
  | 'q4'

interface Task {
  id: string
  title: string
  description?: string
  deadline?: string

  isImportant: boolean
  isUrgent: boolean

  position: TaskPosition
  isCompleted: boolean

  createdAt: string
  updatedAt: string
  completedAt?: string
}
```

### Data Validation

The application validates both user input and stored data.

Validation includes:

- Required task titles
- Maximum title length of 100 characters
- Maximum description length of 500 characters
- Valid deadline format
- Boolean priority labels
- Valid task positions
- Valid task identifiers
- Valid timestamps
- Consistent completion metadata
- Unique task identifiers in stored task collections

Optional deadlines may represent past or future dates.

---

## Project Structure

```text
priora/
├── docs/
│   ├── PRIORA_Project_Report_EN.docx
│   └── screenshots/
│       ├── 01-dashboard-light.png
│       ├── 02-dashboard-dark.png
│       ├── 03-empty-dashboard.png
│       ├── 04-create-task.png
│       ├── 05-edit-task.png
│       ├── 06-completed-tasks.png
│       ├── 07-storage-error.png
│       └── 08-lighthouse-results.png
│
├── public/
│   ├── favicon.svg
│   └── robots.txt
│
├── src/
│   ├── components/
│   │   ├── dnd/
│   │   │   ├── DraggableTaskCard.tsx
│   │   │   └── TaskDragProvider.tsx
│   │   ├── layout/
│   │   │   ├── Header.tsx
│   │   │   └── ThemeToggle.tsx
│   │   ├── matrix/
│   │   │   ├── PriorityMatrix.tsx
│   │   │   └── Quadrant.tsx
│   │   ├── tasks/
│   │   │   ├── CompletedTasks.tsx
│   │   │   ├── DeadlineIndicator.tsx
│   │   │   ├── TaskActions.tsx
│   │   │   ├── TaskCard.tsx
│   │   │   ├── TaskForm.tsx
│   │   │   ├── TaskInbox.tsx
│   │   │   ├── TaskLabels.tsx
│   │   │   └── TaskModal.tsx
│   │   └── ui/
│   │       ├── Modal.tsx
│   │       ├── StorageErrorBanner.tsx
│   │       └── Toast.tsx
│   │
│   ├── constants/
│   │   ├── quadrants.ts
│   │   └── timing.ts
│   │
│   ├── hooks/
│   │   ├── useTasks.ts
│   │   ├── useTheme.ts
│   │   ├── useToast.ts
│   │   └── useUndoTimeout.ts
│   │
│   ├── interfaces/
│   │   ├── storage.ts
│   │   └── task.ts
│   │
│   ├── pages/
│   │   └── Dashboard.tsx
│   │
│   ├── reducers/
│   │   └── taskReducer.ts
│   │
│   ├── services/
│   │   └── taskStorage.ts
│   │
│   ├── tests/
│   │
│   ├── utils/
│   │   ├── dateUtils.ts
│   │   ├── dragUtils.ts
│   │   ├── taskRecovery.ts
│   │   ├── taskSchema.ts
│   │   ├── taskStateInitializer.ts
│   │   └── validation.ts
│   │
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
│
├── .gitignore
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

### Directory Responsibilities

| Directory | Responsibility |
| --- | --- |
| components | Reusable user interface components |
| constants | Priority categories and timing configuration |
| hooks | Reusable application logic |
| interfaces | TypeScript data models |
| pages | Page-level layout and composition |
| reducers | Predictable state transitions |
| services | Browser storage operations |
| tests | Automated software testing |
| utils | Validation, recovery, date and movement utilities |
| docs | Project reports and screenshots |
| public | Static application assets |

---

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

The development environment was verified using:

| Tool | Version |
| --- | --- |
| Node.js | 24.1.0 |
| npm | 11.3.0 |
| Git | 2.56.1 |

### Installation

After obtaining the project source code, navigate
to the project directory and install the dependencies.

```bash
npm ci
```

### Start Development Server

```bash
npm run dev
```

Open the local URL displayed in the terminal.

Default development address:

http://localhost:5173

### Production Build

```bash
npm run build
```

The production output is generated in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

Default preview address:

http://localhost:4173

No backend server, database configuration, API keys,
or environment variables are required for the current
frontend version.

---

## Available Scripts

| Command | Description |
| --- | --- |
| npm run dev | Start the development server |
| npm run build | Type-check and build the application |
| npm run preview | Preview the production build |
| npm run lint | Run ESLint |
| npm run test | Run automated tests |
| npm run test:watch | Run tests in watch mode |
| npm run test:coverage | Generate a code coverage report |

---

## Testing and Code Quality

PRIORA includes an automated testing suite covering
application logic, user interface components,
state transitions, data persistence, and error handling.

Testing was performed throughout the development process
to verify application behavior and detect regressions.

### Test Results

Verified on December 10, 2026.

| Metric | Result |
| --- | --- |
| Test Files | 31 |
| Total Automated Tests | 294 |
| Passed Tests | 294 |
| Failed Tests | 0 |
| Test Success Rate | 100% |
| Final Manual Acceptance Checks | 8 / 8 |
| Production Build | Passed |
| ESLint Errors | 0 |
| ESLint Warnings | 0 |

### Code Coverage

| Coverage Metric | Target | Result |
| --- | ---: | ---: |
| Statements | 90% | 97.75% |
| Branches | 85% | 91.97% |
| Functions | 90% | 99.09% |
| Lines | 90% | 97.74% |

All measured coverage metrics exceeded the defined
project targets.

### Automated Testing Scope

- Task reducer operations
- Task input validation
- Runtime schema validation
- UI component rendering
- Application-level integration
- Task movement
- Priority label independence
- Deadline calculations
- Undo lifecycle
- Theme management
- LocalStorage persistence
- Corrupted data recovery
- Storage failure handling
- Backup failure protection
- Retry and recovery mechanisms

### Manual Verification

| Test Category | Result |
| --- | --- |
| Desktop Drag and Drop | 15 / 15 |
| Undo Mechanism | 10 / 10 |
| Layout and Scroll | 6 / 6 |
| Action Discoverability | 7 / 7 |
| Modal Focus Management | 8 / 8 |
| Keyboard Accessibility | 9 / 9 |
| Measured Dashboard Button Sizes | 31 / 31 |
| Final Production Acceptance | 8 / 8 |

Manual verification also confirmed that a simulated
storage save failure displays an error notification,
preserves the current task state, and allows successful
recovery through the retry mechanism.

### Run Automated Tests

```bash
npm run test
```

### Generate Coverage Reports

```bash
npm run test:coverage
```

The HTML coverage report is available at:

`coverage/index.html`

### Run Static Code Analysis

```bash
npm run lint
```

---

## Lighthouse Results

The application was evaluated using Chrome Lighthouse
against the local desktop production preview.

![PRIORA Lighthouse Results](docs/screenshots/08-lighthouse-results.png)

*Chrome Lighthouse — Local desktop production preview,
December 10, 2026.*

| Category | Score |
| --- | ---: |
| Performance | 100 / 100 |
| Accessibility | 100 / 100 |
| Best Practices | 100 / 100 |
| SEO | 100 / 100 |

### Production Bundle Size

| Asset | Original Size | Gzip Size |
| --- | ---: | ---: |
| JavaScript | 356.00 kB | 111.62 kB |
| CSS | 19.70 kB | 4.78 kB |
| HTML | 0.66 kB | 0.39 kB |
| Total | 376.36 kB | 116.79 kB |

These bundle measurements refer to the generated HTML,
JavaScript, and CSS assets reported by Vite.

Lighthouse results represent a local desktop measurement
of the empty dashboard.

They do not guarantee identical performance across
devices, network conditions, or deployment environments.

A Lighthouse Accessibility score of 100 does not
constitute full WCAG compliance.

---

## Design Decisions

### Independent Priority Labels

Important and Urgent labels are intentionally independent
from matrix placement.

Changing a priority label does not automatically move a task.

Similarly, moving a task between categories does not
automatically modify its priority labels.

This approach gives users direct control over their
organization preferences.

### Local-First Storage

The current version operates without a backend or
external database.

Task data is stored locally in the user's browser.

This reduces infrastructure requirements and allows
task management without server-side operations.

### Predictable State Transitions

The `useReducer` architecture separates task state
transitions from presentation components.

This makes application behavior easier to test,
understand, and maintain.

### Runtime Data Validation

TypeScript provides compile-time type safety, while
runtime validation protects the application from
unexpected or malformed stored data.

The two mechanisms address different categories of
software reliability problems.

### Non-Destructive Error Handling

Existing corrupted storage content is backed up before
being replaced.

If backup fails, the application avoids overwriting
the existing storage content.

Storage failures are communicated through a persistent
error banner rather than being silently ignored.

### Undo Instead of Delete Confirmation

PRIORA allows users to undo their most recent deletion
within an eight-second interval.

This provides a recovery opportunity without interrupting
every deletion operation with a confirmation dialog.

### Independent Scrolling

Desktop task containers use independent scrolling to
prevent growing task collections from continuously
expanding the matrix layout.

This helps preserve the visual structure of the dashboard
as additional tasks are created.

### Visual Identity

PRIORA uses a warm, muted color palette inspired by
personal journals and mindful productivity.

The interface is designed to minimize visual noise
while maintaining a clear information hierarchy.

The design supports both Light and Dark Mode through
shared CSS theme variables.

### Accessibility

Accessibility considerations include:

- Semantic HTML elements
- Accessible form labels
- Descriptive button labels
- Visible keyboard focus indicators
- Keyboard navigation
- Keyboard-based task movement
- Native dialog-based modal behavior
- Initial focus management
- Accessible alert semantics
- Improved form and text contrast

These improvements were implemented and partially verified
through automated and manual testing.

---

## Known Limitations

The current application is an independent frontend MVP.

Its known limitations include:

- Data is stored in the current browser and origin.
- Browser data removal may result in task data loss.
- Cross-device synchronization is not available.
- Multiple browser tabs are not synchronized.
- User authentication is not implemented.
- Backend integration is not implemented.
- Initial storage read failures do not have a dedicated
  user-facing error notification.
- Only the most recent deletion can be undone.
- Deadline indicators are recalculated during rendering;
  there is no dedicated midnight refresh mechanism.
- Mobile touch-based drag and drop has not been fully verified.
- Comprehensive responsive testing has been deferred.
- Screen reader testing has been deferred.
- Interaction target verification does not cover every
  modal and temporary notification control.
- Automated browser-level end-to-end testing
  has not been implemented.

---

## Future Improvements

Potential extensions include:

- DIVILAB backend integration
- User authentication and authorization
- Cloud-based task persistence
- Cross-device synchronization
- Multiple browser tab synchronization
- Task search and filtering
- Data import and export
- Task statistics and productivity insights
- Alternative task movement controls
- Improved mobile interaction support
- Expanded accessibility verification
- Browser-level end-to-end testing
- Continuous integration workflows

These features represent possible future development
directions and are not part of the current implementation.

---

## Project Documentation

The comprehensive project report provides detailed
information about the complete software development process.

It includes:

- Project overview and problem statement
- Project objectives
- Functional and non-functional requirements
- Technology selection
- Software architecture
- Data model and state management
- Implementation details
- User interface design
- Application screenshots
- Software testing and quality assurance
- Performance evaluation
- Technical limitations
- Future development opportunities

### Full Project Report

[Download the Full Project Report — English (DOCX)](docs/PRIORA_Project_Report_EN.docx)

---

## Project Status

| Development Phase | Status |
| --- | --- |
| Product Definition | Completed |
| Requirement Analysis | Completed |
| UI/UX Design | Completed |
| Software Architecture | Completed |
| Environment Setup | Completed |
| Core Development | Completed |
| Matrix & Drag and Drop | Completed within desktop scope |
| Persistence & Validation | Completed |
| Testing | Completed within agreed scope |
| Documentation | Prepared |
| GitHub & Deployment | Pending |
| Documentation | Completed |
| GitHub & Deployment | Published |



The frontend MVP has been completed and deployed to Netlify.

Public access has been verified. Comprehensive live
environment testing is deferred to a future iteration.


---

## Author

**Rümeysa Kocabaş**

Computer Engineer

Project Design, Software Architecture, Frontend Development,
Testing and Documentation.

---

<p align="center">
  <strong>PRIORA</strong>
  <br/>
  <em>Make space for what matters.</em>
</p>
