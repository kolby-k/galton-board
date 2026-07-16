import { useBoard } from "../../../context/BoardContext";
import styles from "../controls.module.css";

function ActionButtons() {
  const { state, start, pause, reset } = useBoard();

  return (
    <div className={styles.actionButtons}>
      {state.status === "paused" ? (
        <button
          className={`${styles.start} button`}
          title="start"
          onClick={start}
        >
          {state.active.length > 0 ? "Resume" : "Start"}
        </button>
      ) : (
        <>
          {state.status !== "completed" && (
            <>
              <button
                className={`${styles.pause} button`}
                title="pause"
                onClick={pause}
              >
                Pause
              </button>
            </>
          )}
          <button
            className={`${styles.reset} button`}
            title="reset"
            onClick={reset}
          >
            Reset
          </button>
        </>
      )}
    </div>
  );
}

export default ActionButtons;
