import { useState, useLayoutEffect, useEffect, useRef } from "react";
import styles from "./Timer.module.css";
import { useTimer } from "react-timer-hook";
import { IoIosSkipForward } from "react-icons/io";
import { FaPause } from "react-icons/fa6";
import { FaPlay, FaExpand, FaCompress } from "react-icons/fa";
import { FaStop } from "react-icons/fa";
import { createPortal } from "react-dom";

interface DataType {
  id: number;
  focused: number;
}

type ChangeDurationType = (data: Omit<DataType, "id">) => void;

type TimerProps = {
  changeDuration: ChangeDurationType;
  taskName?: string;
};

export default function Timer({ changeDuration, taskName }: TimerProps) {
  const [focusDuration, setFocusDuration] = useState(1);
  const [breakDuration, setBreakDuration] = useState(0.01);
  const [session, setSession] = useState(1);
  const [sessions, setSessions] = useState(4);
  const [phase, setPhase] = useState<"focus" | "break">("focus");
  const [isExpired, setIsExpired] = useState(false);
  const [showMessage, setShowMessage] = useState(false);
  const [message, setMessage] = useState("");
  const [isFinished, setIsFinished] = useState(true);
  const [isTimer, setIsTimer] = useState(false);
  const [focusedMinutes, setFocusedMinutes] = useState(0);
  const [isExpanded, setIsExpanded] = useState(false);
  const messageTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);


  const breakSound = new Audio ("https://cdn.pixabay.com/audio/2026/03/02/audio_8ca591e3c0.mp3");
  const focusSound = new Audio("https://cdn.pixabay.com/audio/2025/05/31/audio_cdd0c87bc3.mp3");
  const finishedSound = new Audio("https://cdn.pixabay.com/audio/2025/06/23/audio_104bf5d43d.mp3");
  const { totalSeconds, seconds, isRunning, start, pause, resume, restart } =
    useTimer({
      expiryTimestamp: new Date(Date.now() + focusDuration * 60 * 1000),
      autoStart: false,
      onExpire: () => setIsExpired(true),
    });

  useEffect(
    () => () => {
      if (messageTimeoutRef.current !== null) {
        clearTimeout(messageTimeoutRef.current);
      }
    },
    [],
  );

  useLayoutEffect(() => {
    if (!isExpired) {
      return;
    }

    const showTimedMessage = (nextMessage: string) => {
      if (messageTimeoutRef.current !== null) {
        clearTimeout(messageTimeoutRef.current);
      }

      setMessage(nextMessage);
      setShowMessage(true);
      messageTimeoutRef.current = setTimeout(() => {
        setShowMessage(false);
        messageTimeoutRef.current = null;
      }, 3000);
    };

    if (phase === "focus") {
      setPhase("break");
      breakSound.play();
      showTimedMessage("Time to take a short break!");
      const focused = focusDuration - totalSeconds / 60;
        const newTotal = focusedMinutes + focused;
      setFocusedMinutes(newTotal);
        changeDuration({ focused: newTotal });
        restart(new Date(Date.now() + breakDuration * 60 * 1000), false);
    } else if (session < sessions) {
      setSession((s) => s + 1);
      setPhase("focus");
      focusSound.play();
      
      showTimedMessage("Break is over, back to work!");
        restart(new Date(Date.now() + focusDuration * 60 * 1000), false);
    } else {
      setIsFinished(true);
      setIsExpanded(false);
finishedSound.play();
    setIsTimer(false);
    setPhase("focus");
    setSession(1);
    setIsExpired(false);
    showTimedMessage("Pomodoro complete!");
    restart(new Date(Date.now() + focusDuration * 60 * 1000), false);
    }
  }, [isExpired]);

  const startPomodoro = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setIsExpanded(false);
    restart(new Date(Date.now() + focusDuration * 60 * 1000));
    setIsTimer(true);
  };

  const handleStop = () => {
    if(phase === "focus" && !isExpired){
            const focused = focusDuration - totalSeconds / 60;
        const newTotal = focusedMinutes + focused;
      setFocusedMinutes(newTotal);
        changeDuration({ focused: newTotal });
    } 
  

    restart(new Date(Date.now() + focusDuration * 60 * 1000), false);
    setIsFinished(true);
    setIsTimer(false);
    setIsExpanded(false);
    setPhase("focus");
    setIsExpired(false);
    setSession(1);
    setShowMessage(false);
    if (messageTimeoutRef.current !== null) {
      clearTimeout(messageTimeoutRef.current);
      messageTimeoutRef.current = null;
    }
  };

  const handleStart = () => {
   setIsExpired(false);
   start();
  };

  const handleSkip = () => {
    pause();
    setIsExpired(true);
  };

  const activeTimer = (
    <div
      className={`${styles.timer} ${isExpanded ? styles.fullscreen : ""}`}
      data-phase={phase}
      data-timer-active="true"
    >
      <p className={styles.phase}>
        {phase === "focus" ? "Focus" : "Break"}
      </p>
      <p className={styles.time}>
        {String(Math.floor(totalSeconds / 60)).padStart(2, "0")}:
        {String(seconds).padStart(2, "0")}
      </p>
      <p className={styles.sessionCount}>
        {session}/{sessions}
      </p>
      {taskName && <p className={styles.taskTitle}>{taskName}</p>}
      {!isExpired && !isFinished && (
        <button
          className={styles.pauseButton}
          type="button"
          onClick={isRunning ? pause : resume}
          aria-label={isRunning ? "Pause timer" : "Resume timer"}
        >
          {isRunning ? <FaPause /> : <FaPlay />}
        </button>
      )}

      <button
        className={styles.stopButton}
        type="button"
        onClick={handleStop}
        aria-label="Stop timer"
      >
        <FaStop />
      </button>
      {!isFinished && isExpired && (
        <button
          className={styles.startButton}
          type="button"
          onClick={handleStart}
          aria-label="Start timer"
        >
          <FaPlay />
        </button>
      )}
      {!isFinished && !isExpired && (
        <button
          className={styles.skipButton}
          type="button"
          onClick={handleSkip}
          aria-label="Skip timer phase"
        >
          <IoIosSkipForward size={10} />
        </button>
      )}
      <button
        className={styles.expandButton}
        type="button"
        onClick={() => setIsExpanded((expanded) => !expanded)}
        aria-label={isExpanded ? "Minimize timer" : "Expand timer"}
        title={isExpanded ? "Minimize timer" : "Expand timer"}
      >
        {isExpanded ? <FaCompress /> : <FaExpand />}
      </button>
    </div>
  );

  const timerMessage = (
    <div
      className={`${styles.messageWrapper} ${isExpanded ? styles.fullscreenMessage : ""}`}
    >
      {showMessage && !isFinished && isExpired && (
        <div className={styles.messageBox}>
          <p className={styles.message}>{message}</p>
        </div>
      )}
    </div>
  );

  return (
    <>
      {!isTimer && isFinished && (
        <div className={styles.summary}>
          {showMessage && <p className={styles.summaryMessage}>{message}</p>}
          <p className={styles.focusedText}>
            {String(Math.floor(focusedMinutes)).padStart(2, "0")} mins
          </p>
          <button
            className={styles.focusButton}
            type="submit"
            onClick={() => {
              setIsTimer(false);
              setIsFinished(false);
              setShowMessage(false);
            }}
          >
            focus
          </button>
        </div>
      )}
      {isTimer &&
        (isExpanded
          ? createPortal(
              <>
                {activeTimer}
                {timerMessage}
              </>,
              document.body,
            )
          : (
              <>
                {activeTimer}
                {timerMessage}
              </>
            ))}
      {!isTimer && !isFinished && (
          <div className={styles.setup}>
            <form className={styles.form} onSubmit={startPomodoro}>
              <label className={styles.label} htmlFor="focus">
                Focus
              </label>
              <select
                className={styles.select}
                id="focus"
                value={focusDuration}
                onChange={(e) => setFocusDuration(Number(e.target.value))}
              >
                <option value="5">25 mins</option>
                <option value="40">40 mins</option>
                <option value="50">50 mins</option>
                <option value="90">90 mins</option>
              </select>
              <label className={styles.label} htmlFor="break">
                Break
              </label>
              <select
                className={styles.select}
                id="break"
                value={breakDuration}
                onChange={(e) => setBreakDuration(Number(e.target.value))}
              >
                <option value="5">5 mins</option>
                <option value="10">10 mins</option>
                <option value="30">30 mins</option>
              </select>
              <label className={styles.label} htmlFor="sessions">
                Sessions
              </label>
              <input
                className={styles.input}
                type="number"
                value={sessions}
                onChange={(e) => {
                  const value = Number(e.target.value);
                  if (value > 4) {
                    setSessions(4);
                  } else if (value < 1) {
                    setSessions(1);
                  } else {
                    setSessions(value);
                  }
                }}
              />

              <button className={styles.submitButton} type="submit">
                Submit
              </button>
            </form>
          </div>
      )}
    </>
  );
}