import { ToggleSwitch } from "@/components/ui/ToggleSwitch";

type SimulatorControlsProps = {
  count: number;
  memoEnabled: boolean;
  renderCycle: number;
  onIncrement: () => void;
  onMemoChange: (checked: boolean) => void;
  onReset: () => void;
};

export function SimulatorControls({
  count,
  memoEnabled,
  renderCycle,
  onIncrement,
  onMemoChange,
  onReset,
}: SimulatorControlsProps) {
  return (
    <section
      aria-label="Simulator controls"
      className="rounded-lg border border-white/10 bg-atlas-panel/80 p-4 sm:p-5"
    >
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-atlas-accent">
            Render cycle {renderCycle}
          </p>
          <h1 className="mt-1 text-2xl font-bold text-atlas-text">
            React Rendering Simulator
          </h1>
          <p className="mt-2 text-sm text-atlas-muted">
            Click the state update and watch how rendering propagates through
            the tree.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={onIncrement}
            className="rounded-md bg-atlas-green px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-emerald-300 focus:outline-none focus:ring-2 focus:ring-atlas-green focus:ring-offset-2 focus:ring-offset-atlas-bg"
          >
            Increment count
          </button>
          <button
            type="button"
            onClick={onReset}
            className="rounded-md border border-white/10 px-4 py-2.5 text-sm font-semibold text-atlas-text transition hover:border-atlas-accent/70 focus:outline-none focus:ring-2 focus:ring-atlas-accent"
          >
            Reset
          </button>
        </div>
      </div>

      <div className="mt-5 grid gap-4 border-t border-white/10 pt-5 md:grid-cols-[1fr_auto] md:items-center">
        <ToggleSwitch
          id="memo-toggle"
          label="Enable React.memo for Header and Footer"
          checked={memoEnabled}
          onChange={onMemoChange}
        />
        <p className="text-sm text-atlas-muted" aria-live="polite">
          Current count: <span className="font-semibold text-atlas-text">{count}</span>
        </p>
      </div>
    </section>
  );
}
