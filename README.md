# FocusTimer

<p align="center">
  <img src="https://img.shields.io/badge/React-2026-61DAFB?logo=react&logoColor=white" />
  <img src="https://img.shields.io/badge/TypeScript-Ready-3178C6?logo=typescript&logoColor=white" />
  <img src="https://img.shields.io/badge/Vite-Powered-646CFF?logo=vite&logoColor=white" />
  <img src="https://img.shields.io/badge/Node.js-Backend-339933?logo=nodedotjs&logoColor=white" />
  <img src="https://img.shields.io/badge/License-MIT-green" />
</p>

<p align="center">
  A lightweight task manager with per-task Pomodoro timers, a responsive dark glass interface, and image export.
</p>

---

## Preview

<p align="center">
  <img src="screenshots/tasks.png" width="48%" alt="Task list" />
  <img src="screenshots/addtask.png" width="48%" alt="Add task" />
</p>

<p align="center">
  <img src="screenshots/timer.png" width="48%" alt="Focus timer" />
  <img src="screenshots/exportimage.png" width="48%" alt="Image export" />
</p>

---

## Features

- **Task Management** — Create, edit, delete, and complete tasks.
- **Task Details** — Add descriptions, priorities, scheduled times, and estimated durations.
- **Pomodoro Timer** — Run individual focus and break sessions for each task.
- **Timer Controls** — Pause, resume, stop, and skip timer phases.
- **Focus Tracking** — Track focused time and compare it with task estimates.
- **Image Export** — Export completed tasks as PNG images.
- **Responsive Interface** — Dark glass design with hover controls on desktop and long-press controls on touch devices.

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

Clone the repository:

```bash
git clone YOUR_REPOSITORY_URL
```

Navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the development URL shown in your terminal (typically `http://localhost:5173`).

## Usage

1. Select the add button and enter a task title and estimated duration.
2. Add optional details such as description, priority, and scheduled time.
3. Hover over a task on desktop or long-press it on touch devices to access edit and delete controls.
4. Open the task's focus control and configure focus and break durations.
5. Control your timer using pause, resume, stop, and skip.
6. Mark a task as complete and use the share button to export it as a PNG image.

## Available Scripts

Run these commands from the `frontend` directory:

| Command | Description |
| --- | --- |
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run lint` | Run ESLint |

## Optional Backend

The repository also includes a standalone Express server.

```bash
cd backend
npm install
npm run dev
```

The server listens on port `5000`.

**Note:** The frontend does not currently use the backend. Tasks are stored in memory and are cleared when the page is reloaded.

---

<p align="center">
  Built with React, TypeScript, and Vite.
</p>
