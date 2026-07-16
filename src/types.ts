export const SPEED_OPTIONS = {
  slow: 0.5,
  normal: 1,
  fast: 2,
  fastest: 4,
} as const;

export type SpeedOption = keyof typeof SPEED_OPTIONS;
// "slow" | "normal" | "fast" | "fastest"

export type SpeedMultiplier =
  (typeof SPEED_OPTIONS)[keyof typeof SPEED_OPTIONS];

export type Direction = "left" | "right";

export type BoardContextValue = {
  state: BoardState;
  start: () => void;
  activateBall: (ballId: number) => void;
  completeBall: (ballId: number) => void;
  ballStep: (ballId: number, direction: Direction) => void;
  end: () => void;
  pause: () => void;
  reset: () => void;
  setSpeed: (speed: SpeedOption) => void;
};

export type Stats = {
  completed: number;
  remaining: number;
};
export type SlotResult = { slot: number; total: number };
export type History = SlotResult[];
export type BallPhase = "idle" | "starting" | "active" | "settling";
export type BallState = {
  row: number;
  slot: number;
  id: number;
  phase: BallPhase;
};

export type BoardState = {
  status: "paused" | "active" | "completed";
  initalBalls: number;
  speed: SpeedMultiplier; // multiplier value
  idle: BallState[];
  active: BallState[];
  completed: BallState[];
};

export type BoardAction =
  | { type: "START" }
  | { type: "PAUSE" }
  | { type: "RESET"; ballCount: number }
  | { type: "START_BALL"; ballId: number }
  | { type: "MOVE_BALL"; ballId: number; direction: Direction }
  | { type: "COMPLETE_BALL"; ballId: number }
  | { type: "SET_SPEED"; speed: SpeedMultiplier }
  | { type: "END" };

export type ResultColumn = {
  label: string;
  slot: number;
  count: number;
  probability: number;
};

// Hard coding 14 rows / slots (0 index)
export type Slot = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 | 13;
export type Position = { x: number; y: number };
