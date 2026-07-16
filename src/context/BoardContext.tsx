import {
  createContext,
  useCallback,
  useContext,
  useReducer,
  type PropsWithChildren,
} from "react";
import {
  SPEED_OPTIONS,
  type BoardContextValue,
  type Direction,
  type SpeedMultiplier,
  type SpeedOption,
} from "../types";
import { createBoardState } from "../lib/setup";
import { boardReducer } from "../reducers/board";

const BoardContext = createContext<BoardContextValue | null>(null);
const DEFAULT_BALL_COUNT = 100;

export function BoardProvider({
  children,
  numBalls = DEFAULT_BALL_COUNT,
}: PropsWithChildren<{ numBalls?: number }>) {
  const [board, dispatch] = useReducer(
    boardReducer,
    numBalls,
    createBoardState,
  );

  const start = useCallback(() => {
    dispatch({ type: "START" });
  }, []);
  const pause = useCallback(() => {
    dispatch({ type: "PAUSE" });
  }, []);
  const reset = useCallback(() => {
    dispatch({ type: "RESET", ballCount: numBalls });
  }, []);
  const end = useCallback(() => {
    dispatch({ type: "END" });
  }, []);

  const activateBall = useCallback((ballId: number) => {
    dispatch({ type: "START_BALL", ballId });
  }, []);

  const completeBall = useCallback((ballId: number) => {
    dispatch({ type: "COMPLETE_BALL", ballId });
  }, []);

  const ballStep = useCallback((ballId: number, direction: Direction) => {
    dispatch({
      type: "MOVE_BALL",
      ballId,
      direction,
    });
  }, []);

  const setSpeedLevel = useCallback(
    (newSpeed: SpeedOption) => {
      const speed: SpeedMultiplier = SPEED_OPTIONS[newSpeed];
      dispatch({ type: "SET_SPEED", speed });
    },
    [SPEED_OPTIONS],
  );

  return (
    <BoardContext
      value={{
        state: board,
        start,
        activateBall,
        ballStep,
        completeBall,
        end,
        pause,
        reset,
        setSpeed: setSpeedLevel,
      }}
    >
      {children}
    </BoardContext>
  );
}

export function useBoard() {
  const context = useContext(BoardContext);

  if (!context) {
    throw new Error("useBoard must be used within a BoardProvider.");
  }

  return context;
}
