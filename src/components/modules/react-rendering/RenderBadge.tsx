type RenderBadgeProps = {
  count: number;
  active: boolean;
};

export function RenderBadge({ count, active }: RenderBadgeProps) {
  return (
    <span
      className={`inline-flex min-w-14 items-center justify-center rounded-full border px-2.5 py-1 text-xs font-semibold transition ${
        active
          ? "border-atlas-green/70 bg-atlas-green/15 text-atlas-green"
          : "border-white/10 bg-white/5 text-atlas-muted"
      }`}
      aria-label={`${count} renders`}
    >
      {count}x
    </span>
  );
}
