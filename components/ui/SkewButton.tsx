import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "accent" | "navy" | "outlineLight" | "outlineDark";

const variantClasses: Record<Variant, string> = {
  // accent fill, turns white on hover
  accent: "bg-accent hover:bg-white",
  // brand-blue fill, darkens on hover
  navy: "bg-navy-700 hover:bg-navy-900",
  // transparent with light border (used on dark backgrounds)
  outlineLight:
    "border border-white/35 hover:border-white hover:bg-white/[0.07]",
  // transparent with pale border (used on light backgrounds)
  outlineDark: "border border-[#c3d0e4] hover:border-navy-700",
};

type SkewButtonProps = {
  href: string;
  variant: Variant;
  /** Outer classes — padding, etc. */
  className?: string;
  /** Inner (counter-skewed) classes — text color, size, weight. */
  innerClassName?: string;
  children: ReactNode;
};

/**
 * Parallelogram button matching the design's skewX(-14deg) shape, with the
 * label counter-skewed back to upright.
 */
export function SkewButton({
  href,
  variant,
  className = "",
  innerClassName = "",
  children,
}: SkewButtonProps) {
  const outerClass = `inline-block -skew-x-[14deg] rounded-[4px] transition-colors ${variantClasses[variant]} ${className}`;
  const inner = (
    <span className={`inline-block skew-x-[14deg] ${innerClassName}`}>
      {children}
    </span>
  );

  // Internal routes use next/link; tel:/mailto:/external use a plain anchor.
  const isInternal = href.startsWith("/");
  if (!isInternal) {
    return (
      <a href={href} className={outerClass}>
        {inner}
      </a>
    );
  }

  return (
    <Link href={href} className={outerClass}>
      {inner}
    </Link>
  );
}
