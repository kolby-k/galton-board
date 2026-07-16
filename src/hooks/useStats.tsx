import { useEffect, useState } from "react";
import { useBoard } from "../context/BoardContext";
import type { Stats } from "../types";

function useStats() {
  const [stats, setStats] = useState<Stats | null>(null);
  const { state } = useBoard();

  useEffect(() => {
    if (!stats)
      return setStats({ completed: 0, remaining: state.initalBalls } as Stats);

    setStats({
      completed: state.completed.length,
      remaining: state.idle.length,
    } as Stats);
  }, [state]);

  return stats;
}

export default useStats;
