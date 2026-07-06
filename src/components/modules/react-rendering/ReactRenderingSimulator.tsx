"use client";

import { CodePanel } from "@/components/modules/react-rendering/CodePanel";
import { ComponentTree } from "@/components/modules/react-rendering/ComponentTree";
import { ExplanationPanel } from "@/components/modules/react-rendering/ExplanationPanel";
import { SimulatorControls } from "@/components/modules/react-rendering/SimulatorControls";
import { useReactRenderingSimulator } from "@/hooks/useReactRenderingSimulator";

export function ReactRenderingSimulator() {
  const simulator = useReactRenderingSimulator();

  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-5 px-5 py-6 sm:px-8 lg:py-8">
      <SimulatorControls
        count={simulator.count}
        memoEnabled={simulator.memoEnabled}
        renderCycle={simulator.renderCycle}
        onIncrement={simulator.incrementCount}
        onMemoChange={simulator.setMemoEnabled}
        onReset={simulator.resetSimulator}
      />

      <div className="grid gap-5 xl:grid-cols-[0.95fr_1.25fr]">
        <ComponentTree
          count={simulator.count}
          renderCounts={simulator.renderCounts}
          renderEvents={simulator.renderEvents}
        />

        <div className="grid gap-5 lg:grid-cols-2 xl:grid-cols-1">
          <CodePanel memoEnabled={simulator.memoEnabled} />
          <ExplanationPanel memoEnabled={simulator.memoEnabled} />
        </div>
      </div>
    </div>
  );
}
