import Link from "next/link";
import { COMPANY } from "@/constants";
import { footerColumns } from "@/data/navigation";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="relative bg-navy-950 text-[#8fa5c8]">
      <div className="h-2 bg-[repeating-linear-gradient(135deg,var(--color-accent)_0_14px,var(--color-navy-700)_14px_28px)]" />

      <div className="mx-auto grid max-w-[1220px] grid-cols-1 gap-12 px-8 pt-[60px] sm:grid-cols-2 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        {/* Brand */}
        <div className="flex flex-col gap-4">
          <Logo variant="footer" />
          <p className="max-w-[300px] text-sm leading-[1.6]">
            Colné deklarácie, hlásenia INTRASTAT-SK a zastupovanie v colnom
            konaní. Bratislava.
          </p>
        </div>

        {/* Link columns */}
        {footerColumns.map((col) => (
          <div key={col.title} className="flex flex-col gap-3">
            <div className="mb-1 font-mono text-xs uppercase tracking-[0.14em] text-[#566d94]">
              {col.title}
            </div>
            {col.links.map((link) => (
              <Link
                key={link.href + link.label}
                href={link.href}
                className="text-sm text-[#c2cfe6] hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </div>
        ))}

        {/* Contact column */}
        <div className="flex flex-col gap-3">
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

      <div className="mx-auto mt-[44px] flex max-w-[1220px] flex-wrap justify-between gap-2 border-t border-white/10 px-8 py-[18px] font-mono text-xs text-[#566d94]">
        <div>
          © {COMPANY.year} A-SERVIS, {COMPANY.owner}
        </div>
        <div>JCD · CMR · TIR · ATA · EUR 1 · T1/T2 · INTRASTAT-SK</div>
      </div>
    </footer>
  );
}
