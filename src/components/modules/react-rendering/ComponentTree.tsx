import { TreeNode } from "@/components/modules/react-rendering/TreeNode";
import { reactRenderingTree } from "@/data/react-rendering-tree";
import type { RenderCounts, RenderEvent } from "@/types/react-rendering";

type ComponentTreeProps = {
  renderCounts: RenderCounts;
  renderEvents: RenderEvent[];
  count: number;
};

export function ComponentTree({
  renderCounts,
  renderEvents,
  count,
}: ComponentTreeProps) {
  return (
    <section
      aria-labelledby="component-tree-title"
      className="rounded-lg border border-white/10 bg-atlas-panel/80 p-4 sm:p-5"
    >
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <h2
            id="component-tree-title"
            className="text-lg font-semibold text-atlas-text"
          >
            Component tree
          </h2>
          <p className="mt-1 text-sm text-atlas-muted">
            Green highlights show the most recent render path.
          </p>
        </div>
        <div className="rounded-md border border-white/10 bg-white/5 px-3 py-2 text-right">
          <p className="text-xs uppercase tracking-wide text-atlas-muted">
            count
          </p>
          <p className="text-xl font-bold text-atlas-text">{count}</p>
        </div>
      </div>

      <ol className="space-y-3">
        <TreeNode
          node={reactRenderingTree}
          renderCounts={renderCounts}
          renderEvents={renderEvents}
        />
      </ol>
    </section>
  );
}
