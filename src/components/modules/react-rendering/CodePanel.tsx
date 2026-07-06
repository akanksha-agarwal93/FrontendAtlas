type CodePanelProps = {
  memoEnabled: boolean;
};

const baseCode = `function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Header />
      <CounterPanel
        count={count}
        onIncrement={() => setCount(count + 1)}
      />
      <Footer />
    </>
  );
}`;

const memoCode = `const Header = React.memo(function Header() {
  return <header>Frontend Atlas</header>;
});

const Footer = React.memo(function Footer() {
  return <footer>Keep learning</footer>;
});

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Header />
      <CounterPanel
        count={count}
        onIncrement={() => setCount(count + 1)}
      />
      <Footer />
    </>
  );
}`;

export function CodePanel({ memoEnabled }: CodePanelProps) {
  return (
    <section
      aria-labelledby="code-title"
      className="rounded-lg border border-white/10 bg-atlas-panel/80 p-4 sm:p-5"
    >
      <div className="flex items-center justify-between gap-3">
        <h2 id="code-title" className="text-lg font-semibold text-atlas-text">
          Simplified code
        </h2>
        <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-atlas-muted">
          {memoEnabled ? "React.memo enabled" : "Default rendering"}
        </span>
      </div>
      <pre className="mt-4 overflow-x-auto rounded-lg border border-white/10 bg-slate-950/80 p-4 text-sm leading-6 text-sky-100">
        <code>{memoEnabled ? memoCode : baseCode}</code>
      </pre>
    </section>
  );
}
