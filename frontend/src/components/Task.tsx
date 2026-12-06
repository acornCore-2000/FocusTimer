import styles from "./Task.module.css";
import { useEffect, useRef, useState } from "react";
import { IoEllipseOutline, IoCheckmarkCircle } from "react-icons/io5";
import { MdEdit } from "react-icons/md";
import { MdDelete } from "react-icons/md";
import Timer from "./Timer";
import ImageExport from "./ImageExport";
import { IoIosShareAlt } from "react-icons/io";

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
});

export interface TaskDetails {
  id: number;
  name: string;
  priority: "" | "High" | "Medium" | "Low";
  description: string;
  time: string;
  estimatedDuration: string;
  duration: string;
  done: boolean;
}

interface TaskType {
  task: TaskDetails;
  changeStatus: (taskId: number) => void;
  deleteTask: (taskId: number) => void;
}

export default function Task({ task, changeStatus, deleteTask }: TaskType) {
  const [isEditing, setIsEditing] = useState(false);
  const [taskName, setTaskName] = useState(task.name);
  const [description, setDescription] = useState(task.description);
  const [priority, setPriority] = useState(task.priority);
  const [estimatedDuration, setEstimatedDuration] = useState(
    task.estimatedDuration,
  );
  const [time, setTime] = useState("");
  const [duration, setDuration] = useState(task.duration);
  const [showImageExport, setShowImageExport] = useState(false);
  const [showActions, setShowActions] = useState(false);
  const longPressTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const longPressTriggered = useRef(false);

  const clearLongPress = () => {
    if (longPressTimer.current !== null) {
      clearTimeout(longPressTimer.current);
      longPressTimer.current = null;
    }
  };

  useEffect(
    () => () => {
      if (longPressTimer.current !== null) {
        clearTimeout(longPressTimer.current);
      }
    },
    [],
  );

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse") {
      return;
    }

    longPressTriggered.current = false;
    clearLongPress();
    longPressTimer.current = setTimeout(() => {
      longPressTriggered.current = true;
      setShowActions(true);
    }, 500);
  };

  const handleClickCapture = (event: React.MouseEvent<HTMLDivElement>) => {
    if (longPressTriggered.current) {
      event.preventDefault();
      event.stopPropagation();
      longPressTriggered.current = false;
      return;
    }

    if (
      showActions &&
      !(event.target instanceof Element &&
        event.target.closest("[data-task-actions]"))
    ) {
      setShowActions(false);
    }
  };

  const handlePointerCancel = () => {
    clearLongPress();
  };

  const handleContextMenu = (event: React.MouseEvent<HTMLDivElement>) => {
    if (longPressTimer.current !== null || longPressTriggered.current) {
      event.preventDefault();
      longPressTriggered.current = true;
      setShowActions(true);
      clearLongPress();
    }
  };

  const estimatedHours = Math.floor(Number(estimatedDuration) / 60);
  const estimatedMinutes = Number(estimatedDuration) % 60;

  const editTask = (taskId: number) => {
    if (task.id === taskId) {
      task.name = taskName;
      task.description = description;
      task.priority = priority;
      task.time = time;
      task.estimatedDuration = estimatedDuration;
      setIsEditing(false);
    } else {
      return;
    }
  };

  const changeDuration = (data: { id: number; focused: number }) => {
    if (task.id === data.id) {
      setDuration(String(data.focused));
    }
  };

  return (
    <>
      {!isEditing ? (
        <div
          className={styles.taskWrapper}
          data-actions-visible={showActions}
          onPointerDown={handlePointerDown}
          onPointerUp={clearLongPress}
          onPointerCancel={handlePointerCancel}
          onClickCapture={handleClickCapture}
          onContextMenu={handleContextMenu}
        >
          <div
            className={styles.taskContainer}
            data-priority={task.priority || "none"}
            data-done={task.done}
          >
            <button
              type="button"
              onClick={() => changeStatus(task.id)}
              className={styles.checkBox}
            >
              {task.done ? (
                <IoCheckmarkCircle size={30} />
              ) : (
                <IoEllipseOutline size={30} />
              )}
            </button>

            <div className={styles.taskInfo}>
              {!task.done ? (
                <p className={styles.taskName}>{task.name}</p>
              ) : (
                <del className={styles.compeletedTaskName}>{task.name}</del>
              )}
              {(Number(estimatedDuration) > 0 || Number(duration) > 0) && (
                <span className={styles.durationInfo}>
                  {Number(duration) / 60 >= 1 &&
                    Math.floor(Number(duration) / 60) + "h "}
                  {Number(duration) % 60 >= 0 &&
                    Math.floor(Number(duration) % 60) + "m"}{" "}
                  /{estimatedHours >= 1 && " " + estimatedHours + "h "}
                  {estimatedMinutes > 0 && Math.floor(estimatedMinutes) + "m"}
                </span>
              )}

              <p className={styles.description}>{task.description}</p>
            </div>

            <div className={styles.meta}>
              {!task.done && task.priority.length !== 0 && (
                <span className={styles[task.priority]}>{task.priority}</span>
              )}
              {!task.done && (
                <span className={styles.day}>
                  {dateFormatter.format(new Date())}
                </span>
              )}
              {!task.done && task.time.length !== 0 && (
                <span className={styles.time}>{String(task.time)}</span>
              )}
            </div>

            <div className={styles.actions}>
              {!task.done && (
                <div className={styles.timerSlot}>
                  <Timer
                    taskName={task.name}
                    changeDuration={(data) =>
                      changeDuration({ id: task.id, ...data })
                    }
                  />
                </div>
              )}
            </div>
          </div>

          <div className={styles.buttons} data-task-actions>
            {!task.done ? (
              <button
                type="button"
                onClick={() => setIsEditing(true)}
                className={styles.editButton}
              >
                <MdEdit />
              </button>
            ) : (
              <button
                type="button"
                className={styles.editButton}
                onClick={() => {
                  setShowImageExport(true);
                }}
              >
                <IoIosShareAlt />
              </button>
            )}

            <button
              type="button"
              className={styles.deleteButton}
              onClick={() => {
                deleteTask(task.id);
              }}
            >
              <MdDelete />
            </button>
          </div>
        </div>
      ) : (
        <div className={styles.editContainer}>
          <form
            className={styles.editForm}
            onSubmit={(e: React.FormEvent<HTMLFormElement>) => {
              e.preventDefault();
              editTask(task.id);
            }}
          >
            <input
              className={styles.editInput}
              type="text"
              placeholder="name"
              value={taskName}
              onChange={(e) => {
                setTaskName(e.target.value);
              }}
              required
            />
            <input
              className={styles.description}
              type="text"
              placeholder="description"
              value={description.length > 50 ? description.slice(0, 50): description}
              onChange={(e) => {
                setDescription(e.target.value.slice(0, 50));
              }}
            />
            <div className={styles.estimatedField}>
              <input
                className={styles.estimatedInput}
                placeholder="Estimated Duration (mins)"
                type="number"
                value={estimatedDuration}
                onChange={(e) => {
                  const value = e.target.value;
                  if (Number(value) < 0) {
                    setEstimatedDuration("0");
                  } else {
                    setEstimatedDuration(value);
                  }
                }}
              />
              {Number(estimatedDuration) > 0 && (
                <span className={styles.estimatedText}>
                  {estimatedHours >= 1 && estimatedHours + "h "}
                  {estimatedMinutes > 0 && Math.floor(estimatedMinutes) + "m"}
                </span>
              )}
            </div>
            <label className={styles.timeField}>
              Select time
              <input
                className={styles.time}
                type="time"
                value={time}
                onChange={(e) => {
                  setTime(String(e.target.value));
                }}
              />
            </label>
            <select
              className={styles.prioritySelect}
              value={priority}
              onChange={(e) => {
                setPriority(e.target.value as "" | "High" | "Medium" | "Low");
              }}
            >
              <option value="" disabled>
                Priority
              </option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
            <button type="submit" className={styles.submitButton}>
              Submit
            </button>
          </form>
        </div>
      )}

      <div
        onClick={() => {
          setTimeout(() => {
            setShowImageExport(false);
          }, 100);
        }}
      >
        {showImageExport && (
          <div>
            <ImageExport
              task={{
                name: task.name,
                priority: task.priority,
                description: task.description,
                estimatedDuration: task.estimatedDuration,
                duration: duration,
                time: task.time,
                done: task.done,
              }}
            />
          </div>
        )}
      </div>
    </>
  );
}