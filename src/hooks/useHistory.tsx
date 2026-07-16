import { useEffect, useState } from "react";
import type { History } from "../types";
import { useBoard } from "../context/BoardContext";

function useHistory(slotCount: number) {
  const [history, setHistory] = useState<History>(
    initalizeSlotHistory(slotCount),
  );
  const { state } = useBoard();

  useEffect(() => {
    if (!history) return;
    setHistory((prev) =>
      prev.map((result) => ({
        ...result,
        total: state.completed.reduce(
          (a, c) => (c.slot === result.slot ? a + 1 : a),
          0,
        ),
      })),
    );
  }, [state]);

  return history;
}

export default useHistory;

function initalizeSlotHistory(slotCount: number) {
  return Array.from({ length: slotCount }, (_, i) => ({
    slot: i,
    total: 0,
  })) as History;
}
