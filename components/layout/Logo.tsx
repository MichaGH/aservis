import Link from "next/link";

/**
 * A-SERVIS logo mark. The "navbar" variant is the full lockup (badge + wordmark
 * + subtitle + accent arrow); the "footer" variant is the compact white lockup.
 */
export function Logo({ variant = "navbar" }: { variant?: "navbar" | "footer" }) {
  if (variant === "footer") {
    return (
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-[46px] -skew-x-[14deg] items-center justify-center rounded-[6px] bg-navy-700">
          <span className="skew-x-[14deg] font-condensed text-[22px] font-bold italic text-white">
            A
          </span>
        </div>
        <span className="font-condensed text-[22px] font-bold tracking-[0.14em] text-white">
          SERVIS
        </span>
      </div>
    );
  }

  return (
    <Link href="/" className="flex items-center gap-[14px]">
      <div className="relative flex h-[42px] w-[54px] -skew-x-[14deg] items-center justify-center rounded-lg bg-navy-700">
        <span className="skew-x-[14deg] font-condensed text-[27px] font-bold italic text-white">
          A
        </span>
        <span className="absolute -right-[12px] bottom-[9px] h-0 w-0 border-y-[7px] border-l-[12px] border-y-transparent border-l-accent" />
      </div>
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
