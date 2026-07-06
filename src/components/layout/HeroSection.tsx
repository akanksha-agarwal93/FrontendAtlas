import Link from "next/link";
import { ModuleCard } from "@/components/ui/ModuleCard";

export function HeroSection() {
  return (
    <section className="mx-auto grid w-full max-w-7xl gap-10 px-5 py-16 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:py-24">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-atlas-accent">
          Interactive frontend learning
        </p>
        <h1 className="mt-4 max-w-3xl text-4xl font-bold tracking-tight text-atlas-text sm:text-6xl">
          Frontend Atlas
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-atlas-muted text-balance">
          Master frontend engineering concepts through visual simulations,
          guided challenges, and clear explanations that connect code to what
          actually happens on screen.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href="/modules/react-rendering"
            className="inline-flex justify-center rounded-md bg-atlas-accent px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-300 focus:outline-none focus:ring-2 focus:ring-atlas-accent focus:ring-offset-2 focus:ring-offset-atlas-bg"
          >
            Start React Rendering Simulator
          </Link>
          <a
            href="#modules"
            className="inline-flex justify-center rounded-md border border-white/10 px-5 py-3 text-sm font-semibold text-atlas-text transition hover:border-atlas-accent/70 focus:outline-none focus:ring-2 focus:ring-atlas-accent"
          >
            View modules
          </a>
        </div>
      </div>

      <div id="modules" className="lg:justify-self-end">
        <ModuleCard
          title="React Rendering Simulator"
          description="Explore how state updates move through a component tree, which components re-render, and how memoization changes the result."
          href="/modules/react-rendering"
          status="V1 module"
        />
      </div>
    </section>
  );
}
