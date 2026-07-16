import { ROW_COUNT } from "./constants";
import type { SlotResult } from "./types";

export const sleep = async (durationMs: number) =>
  await new Promise((r) => setTimeout(r, durationMs));

export function delay(durationMs: number, signal: AbortSignal): Promise<void> {
  return new Promise((resolve) => {
    if (signal.aborted) {
      resolve();
      return;
    }

    const timeoutId = window.setTimeout(resolve, durationMs);

    signal.addEventListener(
      "abort",
      () => {
        window.clearTimeout(timeoutId);
        resolve();
      },
      { once: true },
    );
  });
}

export function sortHistory(history: SlotResult[], descending: Boolean = true) {
  const sortedHistory = [...history];

  return sortedHistory.sort((a, b) =>
    descending ? b.total - a.total : a.total - b.total,
  );
}

/* Slot probabilities */
function factorial(n: number): number {
  let result = 1;

  for (let i = 2; i <= n; i++) {
    result *= i;
  }

  return result;
}

function combinations(n: number, k: number): number {
  return factorial(n) / (factorial(k) * factorial(n - k));
}

export function slotProbability(
  slot: number,
  rightProbability = 0.5,
  decimalPlaces: number,
): number {
  const leftProbability = 1 - rightProbability;

  const probability =
    combinations(ROW_COUNT, slot) *
    rightProbability ** slot *
    leftProbability ** (ROW_COUNT - slot) *
    100;

  return parseFloat(probability.toFixed(decimalPlaces));
}

/* String formatting */
export function proper(str: String) {
  return [...str]
    .map((char, idx) =>
      idx === 0 || str[idx - 1] === " " ? char.toUpperCase() : char,
    )
    .join("");
}
