import { RenderBadge } from "@/components/modules/react-rendering/RenderBadge";
import type {
  ComponentNode,
  RenderCounts,
  RenderEvent,
} from "@/types/react-rendering";

type TreeNodeProps = {
  node: ComponentNode;
  renderCounts: RenderCounts;
  renderEvents: RenderEvent[];
  depth?: number;
};

export function TreeNode({
  node,
  renderCounts,
  renderEvents,
  depth = 0,
}: TreeNodeProps) {
  const renderEvent = renderEvents.find((event) => event.id === node.id);
  const isActive = Boolean(renderEvent);

  return (
    <li>
      <div
        className={`flex items-center justify-between gap-3 rounded-lg border px-4 py-3 transition ${
          isActive
            ? "animate-renderPulse border-atlas-green/70 bg-atlas-green/10"
            : "border-white/10 bg-white/[0.03]"
        }`}
        style={{ marginLeft: `${depth * 1.25}rem` }}
      >
        <div className="flex min-w-0 items-center gap-3">
          <span
            className={`h-2.5 w-2.5 rounded-full ${
              isActive ? "bg-atlas-green" : "bg-atlas-muted"
            }`}
            aria-hidden="true"
          />
          <span className="truncate font-mono text-sm text-atlas-text">
            {node.name}
          </span>
        </div>
        <RenderBadge count={renderCounts[node.id]} active={isActive} />
      </div>

      {node.children ? (
        <ol className="mt-3 space-y-3">
          {node.children.map((child) => (
            <TreeNode
              key={child.id}
              node={child}
              renderCounts={renderCounts}
              renderEvents={renderEvents}
              depth={depth + 1}
            />
          ))}
        </ol>
      ) : null}
    </li>
  );
}
