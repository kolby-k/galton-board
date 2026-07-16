import type { BallState, BoardState } from "../types";

export function createBoardState(numBalls: number) {
  return {
    status: "paused",
    initalBalls: numBalls,
    speed: 1,
    idle: createIdleBalls(numBalls),
    active: [],
    completed: [],
  } as BoardState;
}

// Create ball state for each ball, storing in state.idle list
function createIdleBalls(numBalls: number) {
  return Array.from({ length: numBalls }, (_, i) => ({
    id: i,
    slot: 0,
    row: 0,
    phase: "idle",
  })) as BallState[];
}
