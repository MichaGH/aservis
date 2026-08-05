/** Small solid accent bar used across sections as a decorative element. */
export function AccentStripe({ className = "" }: { className?: string }) {
  return (
    <span
      className={`block h-[4px] w-[28px] shrink-0 rounded-full bg-accent ${className}`}
    />
  );
}

type EyebrowProps = {
  label: string;
  /** Tailwind color class for the label text. */
  labelClassName?: string;
  className?: string;
};

/** Striped accent bar + monospace uppercase section label. */
export function Eyebrow({
  label,
  labelClassName = "text-navy-700",
  className = "",
}: EyebrowProps) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <AccentStripe />
      <span
        className={`font-mono text-xs uppercase tracking-[0.16em] ${labelClassName}`}
      >
        {label}
      </span>
    </div>
  );
}
