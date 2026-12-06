import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import { useRef } from "react";
import { domToPng } from "modern-screenshot";
import styles from "./ImageExport.module.css";

export interface TaskDetailsImg {
  name: string;
  priority: "" | "High" | "Medium" | "Low";
  description: string;
  estimatedDuration: string;
  duration: string;
  time: string;
  done: boolean;
}

interface ImageExportProps {
  task: TaskDetailsImg;
}

export default function ImageExport({ task }: ImageExportProps) {
  const estimatedTime = Number(task.estimatedDuration);
  const elapsedTime = Number(task.duration);
  const cardRef = useRef<HTMLDivElement>(null);
  const progress =
    estimatedTime > 0
      ? Math.min(100, Math.round((elapsedTime / estimatedTime) * 100))
      : 0;

  const downloadImage = async () => {
    if (!cardRef.current) return;
    try {
const dataUrl = await domToPng(cardRef.current, {
  scale: 3,
  height: cardRef.current.scrollHeight,
});      const link = document.createElement("a");
      link.download = `${Date.now()}.png`;
      link.href = dataUrl;
      link.click();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.card} ref={cardRef}>
        <div className={styles.header}>
          <img
            className={styles.headerIcon}
            src="https://cdn.creazilla.com/emojis/52927/watch-emoji-clipart-lg.png"
            alt="Watch icon"
            width="50"
            height="50"
          />
          <span className={styles.headerText}>
            {Math.floor(Number(task.duration))} mins
          </span>
        </div>
        <div className={styles.body}>
          <div className={styles.left}>
            <div className={styles.info}>
              <h1 className={styles.name}>{task.name}</h1>
              <p className={styles.description}>{task.description}</p>
            </div>
            <p className={styles.time}>{task.time}</p>
            <div className={styles.stats}>
              <div className={styles.stat}>
                <span
                  className={styles.statDot}
                  style={{ background: "#0a84ff" }}
                ></span>
                <p className={styles.statText}>{`Actual: ${Math.floor(Number(task.duration))}m`}</p>
              </div>
              <div className={styles.stat}>
                <span className={styles.statDot}></span>
                <p className={styles.statText}>{`Estimated: ${task.estimatedDuration}m`}</p>
              </div>
            </div>
          </div>
          <div className={styles.chart}>
            <CircularProgressbar
              value={progress}
              text={`${Math.round(progress)}%`}
              strokeWidth={30}
              styles={buildStyles({
                textColor: "#f5f5f7",
                textSize: "13px",
                pathColor: "#0a84ff",
                trailColor: "rgba(255, 255, 255, 0.16)",
                strokeLinecap: "butt",
              })}
            />
          </div>
        </div>
      </div>
      <button className={styles.downloadButton} type="button" onClick={downloadImage}>
        Download as an image
      </button>
    </div>
  );
}