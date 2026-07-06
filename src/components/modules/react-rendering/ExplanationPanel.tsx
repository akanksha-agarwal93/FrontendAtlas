type ExplanationPanelProps = {
  memoEnabled: boolean;
};

export function ExplanationPanel({ memoEnabled }: ExplanationPanelProps) {
  return (
    <section
      aria-labelledby="explanation-title"
      className="rounded-lg border border-white/10 bg-atlas-panel/80 p-4 sm:p-5"
    >
      <h2 id="explanation-title" className="text-lg font-semibold text-atlas-text">
        What just happened?
      </h2>
      <div className="mt-4 rounded-lg border border-white/10 bg-atlas-panelSoft p-4">
        {memoEnabled ? (
          <p className="text-sm leading-6 text-atlas-muted">
            The count state lives in <span className="text-atlas-text">App</span>,
            so updating it still re-renders App and the counter branch. Header
            and Footer are wrapped in <span className="text-atlas-text">React.memo</span>,
            and their props did not change, so React can reuse their previous
            output and skip those renders.
          </p>
        ) : (
          <p className="text-sm leading-6 text-atlas-muted">
            When App state changes, App re-renders. By default React then calls
            the child components in that subtree again, even if their visual
            output does not change. That is why Header, CounterPanel,
            CountDisplay, IncrementButton, and Footer all light up.
          </p>
        )}
      </div>
      <div className="mt-4 rounded-lg border border-white/10 bg-white/[0.03] p-4">
        <h3 className="text-sm font-semibold text-atlas-text">Mental model</h3>
        <p className="mt-2 text-sm leading-6 text-atlas-muted">
          Rendering means React is asking components what UI they want for the
          latest state and props. It is separate from committing actual DOM
          changes.
        </p>
      </div>
    </section>
  );
}
