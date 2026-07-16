import { SLOT_COUNT } from "../../../constants";
import useHistory from "../../../hooks/useHistory";
import { slotProbability, sortHistory } from "../../../utils";
import styles from "../board.module.css";

function ResultContainer({
  numberOfSlots = SLOT_COUNT,
}: {
  numberOfSlots?: number;
}) {
  const history = useHistory(numberOfSlots);

  if (!history) return;

  const maxTotal = sortHistory(history)[0].total;

  // always the first and last slot when even which this board is
  const lowestSlots = [0, SLOT_COUNT];
  const lowestProbability = slotProbability(lowestSlots[0], 0.5, 3);

  // always the middle slot since 50% chance of left/right at each peg
  const highestSlot = Math.floor(SLOT_COUNT / 2);
  const highestProbability = slotProbability(highestSlot, 0.5, 3);

  return (
    <div className={styles.resultContainer}>
      <div className={styles.results}>
        {history.map((slot) => {
          const relativeHeight =
            maxTotal > 0 ? (slot.total / maxTotal) * 100 : 0;
          return (
            <div
              key={slot.slot}
              id={`slot-${slot.slot}`}
              className={styles.slotResult}
            >
              <p className={styles.slotLabel}>{slot.slot}</p>

              <div className={styles.barArea}>
                <div
                  className={styles.bar}
                  style={{
                    height: `${relativeHeight}%`,
                    minHeight: slot.total > 0 ? "15px" : "0",
                  }}
                >
                  {slot.total > 0 ? slot.total : ""}
                </div>
              </div>
              <p className={styles.slotProbability}>
                {slotProbability(slot.slot, 0.5, 2).toFixed(2) + "%"}
              </p>
            </div>
          );
        })}
      </div>
      <div className={styles.tooltipSection}>
        <span>
          <p>
            - Slot {highestSlot} has the greatest probability of ~{" "}
            {highestProbability}%
          </p>
          <p>
            - Slots {lowestSlots.join(" and ")} tie for the lowest probability
            of ~ {lowestProbability}%
          </p>
        </span>
        Each ball has a 50% chance of falling left or right at every peg.
      </div>
    </div>
  );
}

export default ResultContainer;
