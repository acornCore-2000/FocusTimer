import { useState } from "react";
import { IoIosAddCircle } from "react-icons/io";
import styles from "./TaskForm.module.css";

interface HandleAdd {
  handleAdd: (data: Omit<TaskDetails, "id" | "done">) => void;
}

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

export default function TaskForm({ handleAdd }: HandleAdd) {
  const [priority, setPriority] = useState<"" | "High" | "Medium" | "Low">("");
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [time, setTime] = useState("");
  const [estimatedDuration, setEstimatedDuration] = useState("");
  const [estimatedHours, setEstimatedHours] = useState("0");
  const [estimatedMinutes, setEstimatedMinutes] = useState("0");
  const [duration] = useState("0");
  const [isAdding, setIsAdding] = useState(false);

  return (
    <div className={styles.formContainer}>
      {!isAdding ? (
        <div className={styles.addWrapper}>
          <button
            type="button"
            className={styles.addButton}
            onClick={() => setIsAdding(true)}
          >
            <IoIosAddCircle />
          </button>
        </div>
      ) : (
        <form
          className={styles.form}
          onSubmit={(e) => {
            e.preventDefault();
            handleAdd({
              name,
              priority,
              description,
              time,
              duration,
              estimatedDuration,
            });
            setName("");
            setDescription("");
            setTime("");
            setIsAdding(false);
            setEstimatedDuration("");
            setEstimatedHours("0");
            setEstimatedMinutes("0");
            setPriority("");
          }}
        >
          <input
            className={styles.input}
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
            }}
            placeholder="Title"
            required
          />
          <input
            className={styles.input}
            type="text"
            value={description.length > 50 ? description.slice(0, 50): description}
            onChange={(e) => {
              setDescription(e.target.value.slice(0, 50));
            }}
            placeholder="Description"
          />
          <div className={styles.estimatedField}>
            <input
              placeholder="Estimated Duration (mins)"
              type="number"
              value={estimatedDuration}
              onChange={(e) => {
                const value = e.target.value;
                if (Number(value) < 0) {
                  setEstimatedDuration("");
                } else {
                  setEstimatedDuration(String(value));
                }
                const hours = Number(value) / 60;
                const minutes = Number(value) % 60;
                setEstimatedHours(String(hours));
                setEstimatedMinutes(String(minutes));
              }}
              required
            />
            {Number(estimatedDuration) > 0 && (
              <span className={styles.estimatedText}>
                {Number(estimatedHours) >= 1 &&
                  Math.floor(Number(estimatedHours)) + "h "}
                {Number(estimatedMinutes) > 0 &&
                  Math.floor(Number(estimatedMinutes)) + "m"}
              </span>
            )}
          </div>
          <label className={styles.timeField}>
            Select time
            <input
              className={styles.input}
              type="time"
              onChange={(e) => {
                setTime(e.target.value);
              }}
            />
          </label>
          <select
            className={styles.select}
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
          <div className={styles.buttons}>
            <button
              type="button"
              className={styles.cancelButton}
              onClick={() => {
                setIsAdding(false);
              }}
            >
              Cancel
            </button>
            <button type="submit" className={styles.addSubmitButton}>
              Add
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
