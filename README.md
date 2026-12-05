# FocusTimer

<p align="center">
  <img src="https://img.shields.io/badge/React-61DAFB?logo=react&logoColor=black" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white" />
  <img src="https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white" />
  <img src="https://img.shields.io/badge/Express-000000?logo=express&logoColor=white" />
<img src="https://img.shields.io/badge/License-MIT-green" />
</p>

<p align="center">
  A lightweight task manager with individual Pomodoro timers, focus tracking, and PNG image export.
</p>

## Preview

<table align="center">
  <tr>
    <td align="center">
      <img src="screenshots/tasks.png" width="180" alt="Task list" />
      <br />
      <sub>Task List</sub>
    </td>
    <td align="center">
      <img src="screenshots/addtask.png" width="180" alt="Add task" />
      <br />
      <sub>Add Task</sub>
    </td>
    <td align="center">
      <img src="screenshots/timer.png" width="180" alt="Focus timer" />
      <br />
      <sub>Focus Timer</sub>
    </td>
    <td align="center">
      <img src="screenshots/exportimage.png" width="180" alt="Image export" />
      <br />
      <sub>Image Export</sub>
    </td>
  </tr>
</table>

## Features

- **Task Management** — Create, edit, delete, and complete tasks.
- **Task Details** — Set priorities, descriptions, scheduled times, and estimated durations.
- **Pomodoro Timer** — Individual focus and break sessions for each task.
- **Timer Controls** — Pause, resume, stop, and skip timer phases.
- **Focus Tracking** — Track focused time and compare it with estimates.
- **PNG Export** — Export completed tasks as images.
- **Responsive UI** — Dark glass interface with desktop hover and touch long-press controls.

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

```bash
git clone https://github.com/acornCore-2000/FocusTimer.git
cd FocusTimer/frontend
npm install
npm run dev
```

Open the development URL shown in your terminal (typically `http://localhost:5173`).

## Usage

1. Create a task with a title and estimated duration.
2. Add optional details such as priority, description, and scheduled time.
3. Hover over a task or long-press it to access edit and delete controls.
4. Open its focus control and configure focus and break durations.
5. Pause, resume, stop, or skip timer phases.
6. Complete a task and export it as a PNG image.

## Available Scripts

Run from the `frontend` directory.

| Command | Description |
| --- | --- |
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run lint` | Run ESLint |

## Optional Backend

A standalone Express server is included in the repository.

```bash
cd backend
npm install
npm run dev
```

The server runs on port `5000`.

**Note:** The frontend does not currently use the backend. Tasks are stored in memory and are cleared when the page is reloaded.

---

<p align="center">
  Built with React, TypeScript, and Vite.
</p>


