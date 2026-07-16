import useStats from "../../../hooks/useStats";
import styles from "../controls.module.css";

function Stats() {
  const stats = useStats();

  if (!stats) return;
  const { completed, remaining } = stats;

  return (
    <div className={styles.stats}>
      <span className={styles.stat}>
        <p>Remaining</p>
        <p>{remaining}</p>
      </span>
      <span className={styles.stat}>
        <p>Completed</p>
        <p>{completed}</p>
      </span>
    </div>
  );
}

export default Stats;
