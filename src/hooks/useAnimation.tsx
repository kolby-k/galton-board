import { useEffect, useRef } from "react";
import { useBoard } from "../context/BoardContext";
import { delay } from "../utils";
import {
  BALL_STAGGER_MS,
  MAX_ACTIVE_BALLS,
  ROW_ANIMATION_DURATION_MS,
  ROW_COUNT,
} from "../constants";

function useAnimation() {
  const { state, end, activateBall, completeBall, ballStep } = useBoard();

  const stateRef = useRef(state);

  useEffect(() => {
    stateRef.current = state;
  }, [state]);

  useEffect(() => {
    if (state.status !== "active") return;

    const controller = new AbortController();
    void runAnimationLoop(controller.signal).catch((error) => {
      if (!controller.signal.aborted) {
        console.error("Animation loop failed:", error);
      }
    });

    return () => controller.abort();
  }, [state.status]);

  async function runAnimationLoop(signal: AbortSignal) {
    const running = new Map<number, Promise<void>>();

    while (!signal.aborted) {
      const current = stateRef.current;

      if (current.status !== "active") return;
      /*
       * First handle balls that are already active but do not
       * currently have an animation running.
       *
       * This matters when resuming after a pause.
       */
      const activeBall = current.active.find((ball) => !running.has(ball.id));

      if (activeBall && running.size < MAX_ACTIVE_BALLS) {
        startAnimation(activeBall.id, activeBall.row, false, signal);
        continue;
      }
      /*
       * If there is room for another concurrent ball,
       * activate the next idle ball.
       */
      const nextBall = current.idle.find((ball) => !running.has(ball.id));
      if (nextBall && running.size < MAX_ACTIVE_BALLS) {
        startAnimation(nextBall.id, 0, true, signal);
        // speed is denominator to ensure dynamic stagger
        await delay(BALL_STAGGER_MS / stateRef.current.speed, signal);
        continue;
      }

      /*
       * Nothing left to animate.
       */
      if (
        running.size === 0 &&
        current.active.length === 0 &&
        current.idle.length === 0
      ) {
        end();
        return;
      }

      /*
       * All animation slots are occupied.
       * Wait until any one ball finishes.
       */
      if (running.size > 0) {
        await Promise.race(running.values());
      }
    }

    function startAnimation(
      ballId: number,
      startingRow: number,
      shouldActivate: boolean,
      signal: AbortSignal,
    ) {
      const task = animateBall(ballId, startingRow, shouldActivate, signal)
        .catch((error) => {
          if (!signal.aborted) {
            console.error(`Ball ${ballId} animation failed:`, error);
          }
        })
        .finally(() => {
          running.delete(ballId);
        });

      running.set(ballId, task);
    }

    async function animateBall(
      ballId: number,
      startingRow: number,
      shouldActivate: boolean,
      signal: AbortSignal,
    ) {
      if (shouldActivate) {
        activateBall(ballId);
        await delay(ROW_ANIMATION_DURATION_MS / stateRef.current.speed, signal);
      }

      for (let row = startingRow; row < ROW_COUNT; row++) {
        if (signal.aborted) return;
        if (stateRef.current.status !== "active") return;

        const direction = Math.random() < 0.5 ? "left" : "right";

        ballStep(ballId, direction);

        const speed = stateRef.current.speed;
        await delay(ROW_ANIMATION_DURATION_MS / speed, signal);
      }

      // Pause/reset could happen during the final delay.
      if (signal.aborted) return;
      if (stateRef.current.status !== "active") return;

      completeBall(ballId);

      // Allow React to commit the state update before the
      // outer while-loop reads stateRef.current again.
      await new Promise<void>((resolve) => {
        requestAnimationFrame(() => resolve());
      });
    }
  }
}

export default useAnimation;
