import Link from "next/link";

/** A-SERVIS badge mark: blue rounded badge, white ring, "A" and forward arrow. */
function LogoMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 96"
      className={className}
      role="img"
      aria-label="A-SERVIS"
    >
      <rect x="1" y="1" width="118" height="94" rx="16" fill="#2b5b9a" />
      <circle
        cx="52"
        cy="50"
        r="30"
        fill="none"
        stroke="#ffffff"
        strokeWidth="4.5"
      />
      <text
        x="52"
        y="67"
        textAnchor="middle"
        fontFamily="var(--font-condensed), sans-serif"
        fontWeight="700"
        fontStyle="italic"
        fontSize="46"
        fill="#ffffff"
      >
        A
      </text>
      <path
        d="M38 66 L78 28"
        fill="none"
        stroke="#ffffff"
        strokeWidth="5.5"
        strokeLinecap="round"
      />
      <path
        d="M63 28 H78 V43"
        fill="none"
        stroke="#ffffff"
        strokeWidth="5.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * A-SERVIS logo lockup. "navbar" = badge + navy wordmark + subtitle;
 * "footer" = compact badge + white wordmark.
 */
export function Logo({ variant = "navbar" }: { variant?: "navbar" | "footer" }) {
  if (variant === "footer") {
    return (
      <div className="flex items-center gap-3">
        <LogoMark className="h-9 w-[45px]" />
        <span className="font-condensed text-[22px] font-bold tracking-[0.14em] text-white">
          SERVIS
        </span>
      </div>
    );
  }

  return (
    <Link href="/" className="flex items-center gap-[14px]">
      <LogoMark className="h-[46px] w-[58px]" />
      <div className="flex flex-col">
        <span className="font-condensed text-[26px] font-bold leading-none tracking-[0.14em] text-navy-900">
          SERVIS
        </span>
        <span className="mt-[3px] font-mono text-[9.5px] uppercase tracking-[0.16em] text-mute-light">
          Clo · Intrastat · Zastupovanie
        </span>
      </div>
    </Link>
  );
}
