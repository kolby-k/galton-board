import { useBoard } from "../../../context/BoardContext";
import styles from "../board.module.css";
import AnimatedBall from "./AnimatedBall";

function ActiveBallLayer() {
  const { state } = useBoard();

  return (
    <div className={styles.ballLayer}>
      {state.active.map((ball) => (
        <AnimatedBall key={ball.id} ball={ball} />
      ))}
    </div>
  );
}

export default ActiveBallLayer;
