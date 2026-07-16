import { BALL_SIZE, START_X, START_Y, STEP_X, STEP_Y } from "../constants";
import type { BallPhase, Position } from "../types";

export function getBallPosition(row: number, slot: number, phase: BallPhase) {
  if (phase === "starting") {
    return { x: START_X, y: START_Y - 20 };
  }
  const y = START_Y + row * STEP_Y + BALL_SIZE / 2;

  const rowStartX = START_X - (row * STEP_X) / 2;
  const x = rowStartX + slot * STEP_X;

  return { x, y };
}

export function createArcKeyframes(
  from: Position,
  to: Position,
  bounceHeight: number,
): Keyframe[] {
  const controlPoint = {
    x: (from.x + to.x) / 2,
    y: from.y - bounceHeight,
  };

  const sampleCount = 8;

  return Array.from({ length: sampleCount + 1 }, (_, index) => {
    const progress = index / sampleCount;

    const position = getQuadraticBezierPoint(from, controlPoint, to, progress);

    return {
      transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
      offset: progress,
    };
  });
}

export function getQuadraticBezierPoint(
  start: Position,
  control: Position,
  end: Position,
  progress: number,
): Position {
  const inverse = 1 - progress;

  return {
    x:
      inverse ** 2 * start.x +
      2 * inverse * progress * control.x +
      progress ** 2 * end.x,

    y:
      inverse ** 2 * start.y +
      2 * inverse * progress * control.y +
      progress ** 2 * end.y,
  };
}
