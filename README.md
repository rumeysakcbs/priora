
# PRIORA

### Personal Priority Journal

*Make space for what matters.*

PRIORA is a personal task and priority management application
built around the Eisenhower Matrix. It helps users organize
their responsibilities, identify priorities, and focus on
meaningful work through a calm and intuitive interface.

The application is developed as an independent frontend
using React, TypeScript, Vite, and Tailwind CSS.

---

## Project Overview

PRIORA combines traditional task management with visual
priority planning.

Instead of maintaining a single task list, users can organize
their tasks into four priority categories based on the
Eisenhower Matrix.

The project focuses on:

- Component-based frontend architecture
- Predictable state management
- Type safety and runtime data validation
- Intuitive drag-and-drop interactions
- Persistent local data storage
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

### Eisenhower Matrix

| Category | Priority | Purpose |
| --- | --- | --- |
| Do First | Important & Urgent | Immediate attention |
| Schedule | Important & Not Urgent | Planned activities |
| Delegate | Not Important & Urgent | Lower-importance urgent tasks |
| Eliminate | Not Important & Not Urgent | Low-priority activities |

New tasks are initially added to the Inbox.

Users can move tasks between the Inbox and matrix categories
using drag-and-drop interactions.

### Deadline Management

- Optional task deadlines
- Upcoming deadline indicators
- Due today notifications
- Overdue indicators
- Visual warnings starting three days before the deadline

Deadline status does not automatically change a task's
priority labels or matrix position.

### Data Persistence

- Automatic LocalStorage persistence
- Runtime task schema validation
- Recovery of valid tasks from corrupted data
- Backup of corrupted storage content
- Storage failure notifications
- Manual retry mechanism

If a save operation fails, tasks remain available in the
application's current memory state.

The user is notified that changes have not been saved and
can retry the persistence operation.

### User Experience

- Soft Personal Journal visual identity
- Light and Dark Mode
- Persistent theme preference
- Independent scrolling within desktop task containers
- Collapsible completed tasks section
- Keyboard navigation
- Keyboard-based drag and drop
- Automatic initial focus in task modals
- Form validation with contextual error messages
- Responsive layout implementation

---

## Technology Stack

| Technology | Version | Purpose |
| --- | --- | --- |
| React | 19.3.1 | User interface |
| TypeScript | 6.0.3 | Type-safe development |
| Vite | 8.4.0 | Build tool and development server |
| Tailwind CSS | 4.3.5 | Styling |
| dnd-kit | 0.5.3 | Drag-and-drop interactions |
| Lucide React | 1.89.0 | Interface icons |
| Vitest | 5.1.2 | Automated testing |
| React Testing Library | 16.3.3 | Component testing |
| jsdom | 29.1.1 | Simulated DOM environment |
| ESLint | 10.15.0 | Static code analysis |

Versions reflect the dependency declarations in package.json.
The verified production build used Vite 8.4.2.

---

## Software Architecture

PRIORA follows a modular, component-based architecture
with separation of concerns.

The application is organized into presentation, state
management, persistence, validation, and utility layers.

```mermaid
flowchart TD
    User[User Interaction]
    UI[React Components]
    App[Application Layer]
    Hooks[Custom Hooks]
    Reducer[Task Reducer]
    State[Application State]
    Validation[Validation and Recovery]
    Storage[Storage Service]
    LocalStorage[(Browser LocalStorage)]

    User --> UI
    UI --> App
    App --> Hooks
    Hooks --> Reducer
    Reducer --> State
    State --> UI
    Hooks --> Validation
    State --> Storage
    Storage <--> LocalStorage
    LocalStorage --> Validation
    Validation --> State
```

### Presentation Layer

React components are responsible for displaying tasks,
priority categories, forms, notifications, and user
interaction controls.

### State Management

Task state is managed using React's useReducer hook.

The reducer handles task-related actions, including:

- Task creation and updates
- Task deletion and undo
- Task movement
- Priority label changes
- Task completion and restoration

Custom hooks coordinate application behavior and persistence
while keeping presentation components focused on rendering.

### Persistence Layer

A dedicated storage service handles LocalStorage operations.

Runtime validation and recovery mechanisms help protect
the application from malformed or inconsistent stored data.

### Validation Layer

Task input and stored task objects are validated before
being accepted by the relevant application workflows.

---

## Project Structure

```text
priora/
├── public/
│   ├── favicon.svg
│   └── robots.txt
├── src/
│   ├── components/
│   │   ├── dnd/
│   │   ├── layout/
│   │   ├── matrix/
│   │   ├── tasks/
│   │   └── ui/
│   ├── constants/
│   ├── hooks/
│   ├── interfaces/
│   ├── pages/
│   │   └── Dashboard.tsx
│   ├── reducers/
│   │   └── taskReducer.ts
│   ├── services/
│   │   └── taskStorage.ts
│   ├── tests/
│   ├── utils/
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── package-lock.json
├── vite.config.ts
└── README.md
```

### Directory Responsibilities

| Directory | Responsibility |
| --- | --- |
| components | Reusable UI components |
| constants | Quadrant definitions and timing configuration |
| hooks | Application logic and reusable React hooks |
| interfaces | TypeScript data models and type definitions |
| pages | Page-level layout and composition |
| reducers | Predictable task state transitions |
| services | Browser storage operations |
| tests | Automated component and integration tests |
| utils | Validation, recovery, date and movement utilities |

---

## Getting Started

### Prerequisites

- Node.js
- npm

The development environment was verified using
Node.js 24.1.0 and npm 11.3.0.

### Installation

After obtaining the project source code, navigate to
the project directory and install the dependencies.

```bash
npm ci
```

### Development Server

```bash
npm run dev
```

Open the local URL displayed in the terminal.

The default development address is:

http://localhost:5173

### Production Build

```bash
npm run build
```

The production output is generated in the `dist` directory.

### Production Preview

```bash
npm run preview
```

The default preview address is:

http://localhost:4173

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
| npm run test:coverage | Generate a coverage report |

---

## Testing and Code Quality

PRIORA includes an automated testing suite covering
application logic, components, state transitions,
data persistence, and error handling.

### Test Results

Verified on December 10, 2026.

| Metric | Result |
| --- | --- |
| Test Files | 31 |
| Total Tests | 294 |
| Passed Tests | 294 |
| Failed Tests | 0 |
| Final Manual Acceptance Checks | 8 / 8 |
| Production Build | Passed |
| ESLint | Passed |

### Code Coverage

| Coverage Metric | Result |
| --- | ---: |
| Statements | 97.75% |
| Branches | 91.97% |
| Functions | 99.09% |
| Lines | 97.74% |

### Testing Scope

- Task reducer operations
- Task input validation
- Runtime schema validation
- UI component rendering
- Task movement
- Priority label independence
- Deadline calculations
- Undo lifecycle
- Theme management
- LocalStorage persistence
- Corrupted data recovery
- Storage failure handling
- Retry and recovery mechanisms
- Application-level integration

### Run the Test Suite

```bash
npm run test
```

### Generate Coverage Reports

```bash
npm run test:coverage
```

The coverage report can be viewed at:

`coverage/index.html`

---

## Lighthouse Results

The application was evaluated using Chrome Lighthouse
against the local production preview.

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

These results represent a local desktop measurement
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

Changing a label does not automatically move a task.

Similarly, moving a task between categories does not
automatically modify its priority labels.

This approach gives users direct control over their
organization preferences.

### Local-First Storage

The current version operates without a backend or database.

Task data is stored locally in the user's browser.

This reduces infrastructure requirements and allows
task management without server-side operations.

### Predictable State Transitions

The useReducer architecture separates task state
transitions from presentation components.

This makes application behavior easier to test,
understand, and maintain.

### Non-Destructive Error Handling

Existing corrupted storage content is backed up before
being replaced.

If backup fails, the application avoids overwriting
the existing storage content.

Storage failures are communicated through a persistent
error banner rather than being silently ignored.

### Visual Identity

PRIORA uses a warm, muted color palette inspired by
personal journals and mindful productivity.

The interface is designed to minimize visual noise
while maintaining clear information hierarchy.

---

## Known Limitations

- Data is stored in the current browser and origin.
- Browser data removal may result in task data loss.
- Cross-device synchronization is not available.
- Multiple browser tabs are not synchronized.
- User authentication is not implemented.
- Backend integration is not implemented.
- Initial storage read failures do not have a dedicated
  user-facing error notification.
- Only the most recent deletion can be undone.
- Mobile touch-based drag and drop has not been fully verified.
- Comprehensive responsive and screen reader testing
  has been deferred.
- Automated browser-level end-to-end testing
  has not been implemented.

---

## Future Improvements

Potential extensions include:

- DIVILAB backend integration
- User authentication
- Cloud-based task persistence
- Cross-device synchronization
- Task search and filtering
- Data import and export
- Alternative task movement controls
- Improved mobile interaction support
- Expanded accessibility verification
- Browser-level end-to-end testing

---

## Project Status

The core frontend MVP and its scoped testing phase
are complete.

Documentation and public deployment are in progress.

---

## Author

**Rümeysa Kocabaş**

Computer Engineer

---

PRIORA — Make space for what matters.
