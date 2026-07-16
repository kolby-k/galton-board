import ActionButtons from "./components/ActionButtons";
import SpeedButtons from "./components/SpeedButtons";
import Stats from "./components/Stats";
import styles from "./controls.module.css";

function Controls() {
  return (
    <div className={styles.controls}>
      <SpeedButtons />
      <hr />
      <ActionButtons />
      <Stats />
    </div>
  );
}

export default Controls;
