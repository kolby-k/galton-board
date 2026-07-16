import { useBoard } from "../../../context/BoardContext";
import { SPEED_OPTIONS, type SpeedOption } from "../../../types";
import { proper } from "../../../utils";
import styles from "../controls.module.css";

function SpeedButtons() {
  const { state, setSpeed } = useBoard();

  return (
    <div className={styles.speedButtons}>
      {Object.entries(SPEED_OPTIONS).map(([label, multiplier]) => {
        const speedLabel = label as SpeedOption;
        const isActive = multiplier === state.speed;
        return (
          <button
            key={label}
            title={label}
            onClick={() => setSpeed(speedLabel)}
            className={`${styles.speedButton} ${isActive ? styles.active : ""} ${styles[speedLabel]} button`}
          >
            {proper(speedLabel)}
          </button>
        );
      })}
    </div>
  );
}

export default SpeedButtons;
