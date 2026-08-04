import Image from "next/image";
import { COMPANY, HERO_IMAGE } from "@/constants";
import { heroStats } from "@/data/heroStats";
import { AccentStripe } from "@/components/ui/Eyebrow";
import { SkewButton } from "@/components/ui/SkewButton";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-navy-950">
      {/* Diagonal line texture */}
      <div className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(135deg,rgba(255,255,255,0.025)_0_2px,transparent_2px_90px)]" />

      <div className="relative mx-auto grid max-w-[1220px] grid-cols-1 gap-10 px-8 pt-[88px] lg:grid-cols-[1.02fr_0.98fr]">
        {/* Left column */}
        <div className="pb-16 lg:pb-[100px]">
          {/* Badge */}
          <div className="mb-[34px] inline-flex -skew-x-[14deg] items-center gap-3 rounded-[4px] border border-white/[0.14] bg-white/[0.06] px-4 py-2">
            <div className="flex skew-x-[14deg] items-center gap-3">
              <AccentStripe />
              <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#b9c9e4]">
                Colný úrad? Vybavíme za vás
              </span>
            </div>
          </div>

          <h1 className="mb-[10px] font-condensed text-[52px] font-bold uppercase leading-[0.95] tracking-[0.005em] text-white sm:text-[70px] lg:text-[88px]">
            Váš tovar cez hranice
          </h1>

          <div className="mb-[30px] inline-block -skew-x-[14deg] rounded-[4px] bg-accent px-[22px] pt-1 pb-[6px]">
            <div className="skew-x-[14deg] font-condensed text-[40px] font-bold uppercase leading-none text-navy-950 sm:text-[52px] lg:text-[62px]">
              Bez zdržania.
            </div>
          </div>

          <p className="mb-[38px] max-w-[470px] text-lg leading-[1.65] text-[#aebdd8] text-pretty">
            Colné deklarácie, hlásenia INTRASTAT-SK a priame zastupovanie v
            colnom konaní. Pracovníci s dlhoročnou praxou v colníctve — na vašej
            strane priehradky.
          </p>

          <div className="flex flex-wrap items-center gap-[18px]">
            <SkewButton
              href="/kontakt"
              variant="accent"
              className="px-[34px] py-[17px]"
              innerClassName="text-base font-bold tracking-[0.02em] text-navy-950"
            >
              Chcem konzultáciu
            </SkewButton>
            <SkewButton
              href={COMPANY.phoneHref}
              variant="outlineLight"
              className="px-[28px] py-4"
              innerClassName="font-mono text-base font-medium text-white"
            >
              {COMPANY.phone}
            </SkewButton>
          </div>
        </div>

        {/* Right column — image */}
        <div className="relative min-h-[420px] self-stretch lg:min-h-[560px]">
          {/* Accent stripe shadow behind the photo */}
          <div className="absolute bottom-[-1px] left-[6%] right-[-22%] top-[60px] translate-x-[-24px] translate-y-[24px] bg-[repeating-linear-gradient(135deg,var(--color-accent)_0_10px,transparent_10px_20px)] opacity-55 [clip-path:polygon(16%_0,100%_0,100%_100%,0_100%)]" />

          {/* Photo */}
          <div className="absolute bottom-[-1px] left-[6%] right-[-22%] top-[60px] overflow-hidden bg-navy-900 [clip-path:polygon(16%_0,100%_0,100%_100%,0_100%)]">
            <Image
              src={HERO_IMAGE}
              alt="Kamión na diaľnici"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover [filter:saturate(0.85)_contrast(1.05)]"
            />
            <div className="absolute inset-0 bg-[linear-gradient(205deg,rgba(15,34,64,0.05)_30%,rgba(15,34,64,0.6)_100%)]" />
          </div>

          {/* Floating JCD card */}
          <div className="absolute bottom-[46px] left-[-14px] -skew-x-[14deg] rounded-[4px] bg-white px-6 py-4 shadow-[0_18px_44px_rgba(8,18,38,0.45)]">
            <div className="flex skew-x-[14deg] items-center gap-[14px]">
              <div className="flex h-11 w-11 items-center justify-center rounded-[4px] bg-sky-50 font-condensed text-base font-bold text-navy-700">
                JCD
              </div>
              <div>
                <div className="text-base font-bold text-navy-900">
                  Colné vyhlásenie podané
                </div>
                <div className="mt-[2px] font-mono text-xs text-mute-light">
                  Tovar prepustený do voľného obehu
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats bar */}
      <div className="relative border-t border-white/[0.12] bg-white/[0.03]">
        <div className="mx-auto grid max-w-[1220px] grid-cols-1 gap-8 px-8 py-[22px] sm:grid-cols-3">
          {heroStats.map((stat) => (
            <div key={stat.value} className="flex items-center gap-[14px]">
              <div className="font-condensed text-[34px] font-bold leading-none text-accent">
                {stat.value}
              </div>
              <div className="text-sm leading-[1.4] text-[#aebdd8]">
                {stat.label.split("\n").map((line, i) => (
                  <span key={i} className="block">
                    {line}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
