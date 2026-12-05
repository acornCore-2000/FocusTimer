
import Task, { type TaskDetails } from "./components/Task";
import { useState } from "react";
import styles from "./App.module.css";
import TaskForm from "./components/TaskForm";

export default function App() {
  const [tasks, setTasks] = useState<TaskDetails[]>([]);

  const changeStatus = (taskId: number) => {
    setTasks((tasks) => {
      return tasks.map((task) => {
        return task.id === taskId ? { ...task, done: !task.done } : task;
      });
    });
  };

  const handleAdd = (data: Omit<TaskDetails, "id" | "done">) => {
    setTasks((tasks) => [...tasks, { ...data, id: Date.now(), done: false }]);
   
  };

  const deleteTask = (taskId:number)=>{
    setTasks((prev)=>{
      return prev.filter((task)=>task.id !== taskId)
    });
  }
  return (
    <>
      {tasks.length === 0 && (
        <div className={styles.emptyState}>
          <p>No tasks yet.</p>
        </div>
      )}
      <div className={styles.todoListContainer}>
        <TaskForm handleAdd={handleAdd} />
        {tasks.map((task) => {
          return (
            <div key={task.id} className={styles.taskRow}>
              <Task task={task} changeStatus={changeStatus} deleteTask={deleteTask} /> 
              
            </div>
          );
          
        })}
        
      </div>
    </>
  );
}
