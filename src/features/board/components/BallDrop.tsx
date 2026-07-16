import { useBoard } from "../../../context/BoardContext";
import styles from "../board.module.css";

function BallDrop() {
  const { state } = useBoard();
  if (!state.idle) return;

  return (
    <div className={styles.ballDrop}>
      {state.idle.map((ball) => {
        return <div key={ball.id} className={styles.idleBall} />;
      })}
    </div>
  );
}

export default BallDrop;
