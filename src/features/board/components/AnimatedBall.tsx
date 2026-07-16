import styles from "../board.module.css";
import type { BallState } from "../../../types";
import { useLayoutEffect, useMemo, useRef } from "react";
import { createArcKeyframes, getBallPosition } from "../../../lib/position";
import { BALL_SIZE, ROW_ANIMATION_DURATION_MS } from "../../../constants";

function AnimatedBall({ ball }: { ball: BallState }) {
  const elementRef = useRef<HTMLDivElement>(null);

  const position = useMemo(
    () => getBallPosition(ball.row, ball.slot, ball.phase),
    [ball.row, ball.slot, ball.phase],
  );

  const previousPositionRef = useRef(position);

  useLayoutEffect(() => {
    const element = elementRef.current;
    const previousPosition = previousPositionRef.current;

    previousPositionRef.current = position;
    if (!element) return;

    const didMove =
      previousPosition.x !== position.x || previousPosition.y !== position.y;

    if (!didMove) return;

    const keyframes = createArcKeyframes(previousPosition, position, 8);

    const animation = element.animate(keyframes, {
      duration: ROW_ANIMATION_DURATION_MS,
      easing: "linear",
    });

    return () => animation.cancel();
  }, [position]);

  return (
    <div
      ref={elementRef}
      className={styles.activeBall}
      style={{
        width: BALL_SIZE,
        height: BALL_SIZE,
        marginLeft: -BALL_SIZE / 3,
        marginTop: -BALL_SIZE / 3,
        transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
      }}
    ></div>
  );
}

export default AnimatedBall;
