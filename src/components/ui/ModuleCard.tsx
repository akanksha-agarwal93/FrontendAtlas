import Link from "next/link";

type ModuleCardProps = {
  title: string;
  description: string;
  href: string;
  status: string;
};

export function ModuleCard({
  title,
  description,
  href,
  status,
}: ModuleCardProps) {
  return (
    <article className="rounded-lg border border-white/10 bg-atlas-panel/80 p-5 shadow-glow">
      <div className="mb-4 inline-flex rounded-full bg-atlas-accent/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-atlas-accent">
        {status}
      </div>
      <h2 className="text-xl font-semibold text-atlas-text">{title}</h2>
      <p className="mt-2 text-sm leading-6 text-atlas-muted">{description}</p>
      <Link
        href={href}
        className="mt-5 inline-flex rounded-md bg-atlas-accent px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-sky-300 focus:outline-none focus:ring-2 focus:ring-atlas-accent focus:ring-offset-2 focus:ring-offset-atlas-bg"
      >
        Start module
      </Link>
    </article>
  );
}
