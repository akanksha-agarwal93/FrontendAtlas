type ToggleSwitchProps = {
  id: string;
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
};

export function ToggleSwitch({
  id,
  label,
  checked,
  onChange,
}: ToggleSwitchProps) {
  return (
    <label
      htmlFor={id}
      className="flex cursor-pointer items-center gap-3 text-sm font-medium text-atlas-text"
    >
      <span
        className={`relative inline-flex h-7 w-12 items-center rounded-full border transition ${
          checked
            ? "border-atlas-accent bg-atlas-accent/25"
            : "border-white/15 bg-white/5"
        }`}
        aria-hidden="true"
      >
        <span
          className={`absolute h-5 w-5 rounded-full bg-white transition ${
            checked ? "translate-x-6" : "translate-x-1"
          }`}
        />
      </span>
      <span>{label}</span>
      <input
        id={id}
        type="checkbox"
        className="sr-only"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
      />
    </label>
  );
}
