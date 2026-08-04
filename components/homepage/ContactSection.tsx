import { COMPANY } from "@/constants";
import { contactRows } from "@/data/contact";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SkewButton } from "@/components/ui/SkewButton";

export function ContactSection() {
  return (
    <section className="bg-white py-[100px]">
      <div className="mx-auto grid max-w-[1220px] grid-cols-1 gap-20 px-8 lg:grid-cols-2">
        {/* Left — copy + CTAs */}
        <div>
          <Eyebrow label="Kontakt" className="mb-4" />
          <h2 className="mb-5 font-condensed text-[54px] font-bold uppercase leading-none text-navy-900">
            Sme na príjme
            <br />
            24 hodín denne.
          </h2>
          <p className="mb-[34px] max-w-[420px] text-base leading-[1.65] text-mute text-pretty">
            Zavolajte, napíšte, alebo nám rovno zašlite doklady a údaje potrebné
            na zastúpenie. Ozveme sa obratom s ďalším postupom.
          </p>
          <div className="flex flex-wrap gap-4">
            <SkewButton
              href="/kontakt"
              variant="navy"
              className="px-[30px] py-4"
              innerClassName="text-base font-bold text-white"
            >
              Aké doklady potrebujete?
            </SkewButton>
            <SkewButton
              href={COMPANY.emailHref}
              variant="outlineDark"
              className="px-[26px] py-[15px]"
              innerClassName="font-mono text-sm font-medium text-navy-700"
            >
              {COMPANY.email}
            </SkewButton>
          </div>
        </div>

        {/* Right — detail card */}
        <div className="relative self-start rounded-md bg-sky-50 px-[38px] py-[14px] [clip-path:polygon(0_0,calc(100%_-_34px)_0,100%_34px,100%_100%,0_100%)]">
          <span className="absolute right-0 top-0 h-[34px] w-[34px] bg-accent" />
          {contactRows.map((row, i) => (
            <div
              key={row.label}
              className={`flex items-baseline gap-[22px] py-[22px] ${
                i < contactRows.length - 1
                  ? "border-b border-dashed border-[#c3d0e4]"
                  : ""
              }`}
            >
              <div className="w-[92px] shrink-0 font-mono text-xs uppercase tracking-[0.14em] text-mute-light">
                {row.label}
              </div>
              {row.href ? (
                <a
                  href={row.href}
                  className={`text-base text-navy-700 hover:text-navy-900 ${
                    row.strong ? "font-bold" : ""
                  }`}
                >
                  {row.value}
                </a>
              ) : (
                <div
                  className={`text-base ${
                    row.strong ? "font-bold text-navy-900" : "text-ink"
                  }`}
                >
                  {row.value}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
