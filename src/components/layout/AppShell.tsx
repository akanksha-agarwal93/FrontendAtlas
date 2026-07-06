import Link from "next/link";

type AppShellProps = {
  children: React.ReactNode;
};

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="min-h-screen">
      <header className="border-b border-white/10 bg-atlas-bg/80 backdrop-blur">
        <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <Link
            href="/"
            className="text-lg font-semibold tracking-tight text-atlas-text"
          >
            Frontend Atlas
          </Link>
          <nav aria-label="Primary navigation">
            <Link
              href="/modules/react-rendering"
              className="rounded-full border border-white/10 px-4 py-2 text-sm font-medium text-atlas-muted transition hover:border-atlas-accent/60 hover:text-atlas-text focus:outline-none focus:ring-2 focus:ring-atlas-accent"
            >
              React Rendering
            </Link>
          </nav>
        </div>
      </header>
      <main>{children}</main>
    </div>
  );
}
