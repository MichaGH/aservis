import { COMPANY } from "@/constants";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="relative bg-navy-950 text-[#8fa5c8]">
      <div className="h-1 bg-accent" />

      <div className="mx-auto flex max-w-[1220px] flex-col justify-between gap-10 px-6 py-12 sm:px-8 md:flex-row md:items-center">
        <div className="flex flex-col gap-5">
          <Logo variant="footer" />
          <p className="max-w-[300px] text-sm leading-[1.6]">
            Colné deklarácie, hlásenia INTRASTAT-SK a zastupovanie v colnom
            konaní. Bratislava.
          </p>
        </div>

        <div className="flex flex-col gap-3 md:items-end md:text-right">
          <div className="mb-1 font-mono text-xs uppercase tracking-[0.14em] text-[#566d94]">
            Kontakt
          </div>
          <a
            href={COMPANY.phoneHref}
            className="text-sm text-[#c2cfe6] hover:text-white"
          >
            {COMPANY.phone}
          </a>
          <a
            href={COMPANY.emailHref}
            className="text-sm text-[#c2cfe6] hover:text-white"
          >
            {COMPANY.email}
          </a>
          <div className="text-sm text-[#c2cfe6]">{COMPANY.addressShort}</div>
        </div>
      </div>

      <div className="mx-auto max-w-[1220px] border-t border-white/10 px-6 py-[18px] font-mono text-xs text-[#566d94] sm:px-8">
        © {COMPANY.year} A-SERVIS, {COMPANY.owner}
      </div>
    </footer>
  );
}
