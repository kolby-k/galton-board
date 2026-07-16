import styles from "./board.module.css";
import PegField from "./components/PegField";
import BallDrop from "./components/BallDrop";
import useAnimation from "../../hooks/useAnimation";
import { BOARD_HEIGHT, BOARD_WIDTH } from "../../constants";

function GaltonBoard() {
  useAnimation();

  return (
    <div
      className={styles.board}
      style={{
        width: BOARD_WIDTH,
        height: BOARD_HEIGHT,
      }}
    >
      <BallDrop />
      <PegField />
    </div>
  );
}

export default GaltonBoard;
