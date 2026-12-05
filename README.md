# FocusTimer

A lightweight task manager with per-task Pomodoro timers, a responsive dark glass interface, and image export.

## Features

- Create tasks with a title, description, priority, scheduled time, and estimated duration.
- Edit, delete, and mark tasks as complete.
- Reveal edit and delete controls by hovering over a task on desktop or long-pressing it on touch devices.
- Run a focus and break timer for each task, with pause, resume, stop, and skip controls.
- Track focused time and compare it with the task's estimate.
- Export completed tasks as PNG images.

## Screenshots

| Task list | Add a task |
| --- | --- |
| ![Task list](screenshots/tasks.png) | ![Add task form](screenshots/addtask.png) |

| Focus timer | Image export |
| --- | --- |
| ![Focus timer](screenshots/timer.png) | ![Task image export](screenshots/exportimage.png) |

## Getting Started

### Prerequisites

- Node.js
- npm

### Run the frontend

```bash
cd frontend
npm install
npm run dev
```

Open the development URL shown in the terminal (typically `http://localhost:5173`).

### Use the app

1. Select the add button and enter a task title and estimated duration. Description, time, and priority are optional.
2. Hover over a task on desktop, or long-press it on a touch device, to show its edit and delete controls.
3. Select the task's focus control, choose focus and break settings, and submit the timer form.
4. Pause, resume, stop, or skip a timer phase as needed.
5. Mark a task complete, select its share button, and download the PNG export.

## Available Scripts

Run these commands from the `frontend` directory:

```bash
npm run build
npm run lint
```

## Optional Backend

The repository includes a standalone Express server in `backend`. Start it with:

```bash
cd backend
npm install
npm run dev
```

The server listens on port `5000`. The frontend does not currently use it; tasks are held in memory and are cleared when the page is reloaded.
