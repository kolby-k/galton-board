import { ROW_COUNT } from "../../../constants";
import styles from "../board.module.css";
import ActiveBallLayer from "./ActiveBallLayer";

function PegField() {
  return (
    <div className={styles.pegField}>
      <ActiveBallLayer />

      {Array.from({ length: ROW_COUNT + 1 }, (_, i) => {
        return (
          <div key={`row-${i}`} className={styles.row} data-row={`row-${i}`}>
            {Array.from({ length: i }, (_, j) => {
              return (
                <div
                  key={`${i}:slot-${j}`}
                  className={styles.peg}
                  data-slot={`row-${j}`}
                ></div>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}

export default PegField;
