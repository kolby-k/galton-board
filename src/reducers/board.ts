import { createBoardState } from "../lib/setup";
import type { BoardAction, BoardState } from "../types";

export function boardReducer(
  state: BoardState,
  action: BoardAction,
): BoardState {
  console.log("DEBUG: ", JSON.stringify(action));
  console.log("DEBUG 2: ", JSON.stringify(state));
  switch (action.type) {
    case "START":
      return {
        ...state,
        status: "active",
      };
    case "PAUSE":
      return {
        ...state,
        status: "paused",
      };
    case "RESET":
      return createBoardState(action.ballCount);
    case "START_BALL":
      const ball = state.idle.find((ball) => ball.id === action.ballId);
      if (!ball) return state;
      return {
        ...state,
        idle: state.idle.filter((b) => b.id !== action.ballId),
        active: [...state.active, { ...ball, phase: "starting" }],
      };
    case "MOVE_BALL":
      const slotIncrement = action.direction === "right" ? 1 : 0;

      return {
        ...state,
        active: state.active.map((b) =>
          b.id === action.ballId
            ? {
                ...b,
                slot: b.slot + slotIncrement,
                row: b.row + 1,
                phase: "active",
              }
            : b,
        ),
      };
    case "COMPLETE_BALL":
      const completedBall = state.active.find(
        (ball) => ball.id === action.ballId,
      );

      if (!completedBall) return state;

      return {
        ...state,
        active: state.active.filter((ball) => ball.id !== action.ballId),
        completed: [
          ...state.completed,
          { ...completedBall, phase: "settling" },
        ],
      };
    case "SET_SPEED":
      return {
        ...state,
        speed: action.speed,
      };
    case "END":
      return {
        ...state,
        status: "completed",
      } as BoardState;
    default:
      console.warn("Unexpected action in board reducer");
      return state;
  }
}
