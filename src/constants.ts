export const ROW_ANIMATION_DURATION_MS = 100;
export const ROW_COUNT = 14;
export const SLOT_COUNT = ROW_COUNT + 1;
export const BALL_ANIMATION_DURATION = ROW_COUNT * ROW_ANIMATION_DURATION_MS;

export const PEG_SIZE = 12;
export const BALL_SIZE = 10;

export const PEG_GAP_X = 24;
export const PEG_ROW_HEIGHT = 32;

export const STEP_X = PEG_SIZE + PEG_GAP_X;
export const STEP_Y = PEG_ROW_HEIGHT;

export const STARTING_ROW_HEIGHT = STEP_Y;

export const BALL_DROP_HEIGHT = 100;
export const RESULT_HEIGHT = 200;

export const BOARD = {
  sidePadding: 32,
  topPadding: 24,
};

export const BOARD_WIDTH = ROW_COUNT * STEP_X + BOARD.sidePadding * 2;

export const PEG_FIELD_HEIGHT = ROW_COUNT * STEP_Y + STARTING_ROW_HEIGHT;

export const BOARD_HEIGHT =
  BOARD.topPadding + BALL_DROP_HEIGHT + PEG_FIELD_HEIGHT;

export const START_Y = STARTING_ROW_HEIGHT;
export const START_X = BOARD_WIDTH / 2;

export const MAX_ACTIVE_BALLS = 3;
export const BALL_STAGGER_MS = BALL_ANIMATION_DURATION / MAX_ACTIVE_BALLS;
