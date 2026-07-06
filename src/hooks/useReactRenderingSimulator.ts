"use client";

import { useMemo, useState } from "react";
import { initialRenderCounts } from "@/data/react-rendering-tree";
import type {
  ComponentId,
  RenderCounts,
  RenderEvent,
} from "@/types/react-rendering";
import { getRenderedComponentIds } from "@/utils/react-rendering";

export function useReactRenderingSimulator() {
  const [count, setCount] = useState(0);
  const [memoEnabled, setMemoEnabled] = useState(false);
  const [renderCycle, setRenderCycle] = useState(1);
  const [renderCounts, setRenderCounts] =
    useState<RenderCounts>(initialRenderCounts);
  const [lastRenderedIds, setLastRenderedIds] = useState<ComponentId[]>(
    Object.keys(initialRenderCounts) as ComponentId[],
  );

  const renderEvents = useMemo<RenderEvent[]>(
    () => lastRenderedIds.map((id) => ({ id, cycle: renderCycle })),
    [lastRenderedIds, renderCycle],
  );

  const incrementCount = () => {
    const renderedIds = getRenderedComponentIds(memoEnabled);

    setCount((current) => current + 1);
    setRenderCycle((cycle) => cycle + 1);
    setLastRenderedIds(renderedIds);
    setRenderCounts((current) =>
      renderedIds.reduce(
        (next, id) => ({
          ...next,
          [id]: next[id] + 1,
        }),
        { ...current },
      ),
    );
  };

  const resetSimulator = () => {
    setCount(0);
    setMemoEnabled(false);
    setRenderCycle(1);
    setRenderCounts(initialRenderCounts);
    setLastRenderedIds(Object.keys(initialRenderCounts) as ComponentId[]);
  };

  return {
    count,
    memoEnabled,
    renderCounts,
    renderEvents,
    renderCycle,
    incrementCount,
    resetSimulator,
    setMemoEnabled,
  };
}
