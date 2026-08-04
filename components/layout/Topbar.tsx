import { COMPANY } from "@/constants";

export function Topbar() {
  return (
    <div className="bg-navy-950 text-white">
      <div className="mx-auto flex max-w-[1220px] items-center justify-between gap-4 px-8 py-2 font-mono text-xs">
        <div className="flex items-center gap-[10px]">
          <span className="h-2 w-[34px] shrink-0 bg-[repeating-linear-gradient(135deg,var(--color-accent)_0_6px,transparent_6px_12px)]" />
          <span className="text-[#8fa5c8]">{COMPANY.tagline}</span>
        </div>
        <div className="flex items-center gap-[26px]">
          <a
            href={COMPANY.phoneHref}
            className="whitespace-nowrap text-white hover:text-white"
          >
            {COMPANY.phone}
          </a>
          <a
            href={COMPANY.emailHref}
            className="hidden text-white hover:text-white sm:inline"
          >
            {COMPANY.email}
          </a>
          <span className="whitespace-nowrap font-semibold text-accent">
            {COMPANY.availability}
          </span>
        </div>
      </div>
    </div>
  );
}
