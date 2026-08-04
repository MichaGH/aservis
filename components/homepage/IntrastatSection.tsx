import Image from "next/image";
import { INTRASTAT_BG_IMAGE } from "@/constants";
import { intrastatTakeover } from "@/data/intrastat";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SkewButton } from "@/components/ui/SkewButton";

export function IntrastatSection() {
  return (
    <section className="relative my-[-10px] overflow-hidden bg-navy-900 pt-[150px] pb-[160px] [clip-path:polygon(0_70px,100%_0,100%_calc(100%_-_70px),0_100%)]">
      {/* Background photo — kept as the original design link */}
      <Image
        src={INTRASTAT_BG_IMAGE}
        alt="Vozový park"
        fill
        sizes="100vw"
        className="object-cover [filter:saturate(0.5)]"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(15,34,64,0.97)_0%,rgba(15,34,64,0.9)_50%,rgba(22,48,90,0.72)_100%)]" />

      <div className="relative mx-auto grid max-w-[1220px] grid-cols-1 items-center gap-20 px-8 lg:grid-cols-2">
        {/* Text */}
        <div>
          <Eyebrow
            label="INTRASTAT-SK"
            labelClassName="text-[#8fa5c8]"
            className="mb-[18px]"
          />
          <h2 className="mb-[22px] font-condensed text-[52px] font-bold uppercase leading-[1.02] text-white text-pretty">
            Vznikla vám spravodajská povinnosť?
          </h2>
          <p className="mb-4 text-base leading-[1.65] text-[#b6c5df] text-pretty">
            Platitelia DPH, ktorí prijali alebo odoslali tovar v rámci EÚ nad
            stanovené prahy, musia podávať hlásenia INTRASTAT-SK. Za nesplnenie
            povinnosti hrozí pokuta.
          </p>
          <p className="mb-[34px] text-base leading-[1.65] text-[#b6c5df] text-pretty">
            Povinnosť si nemusíte strážiť sami — posúdime ju za vás a prevezmeme
            celé vykazovanie.
          </p>
          <SkewButton
            href="/intrastat"
            variant="accent"
            className="px-[30px] py-4"
            innerClassName="text-base font-bold text-navy-950"
          >
            Overiť povinnosť — bezplatne
          </SkewButton>
        </div>

        {/* Takeover card */}
        <div className="rounded-md border border-white/[0.16] bg-white/[0.06] px-9 pt-[34px] pb-[28px] backdrop-blur-[6px] [clip-path:polygon(0_0,calc(100%_-_34px)_0,100%_34px,100%_100%,0_100%)]">
          <div className="mb-[22px] border-b border-dashed border-white/[0.22] pb-4 font-mono text-xs uppercase tracking-[0.14em] text-[#8fa5c8]">
            Prevezmeme za vás
          </div>
          <div className="flex flex-col gap-[13px]">
            {intrastatTakeover.map((item, i) => (
              <div key={item} className="flex items-baseline gap-[14px]">
                <div className="w-6 shrink-0 font-condensed text-lg font-bold text-accent">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div className="text-base leading-normal text-[#e8eef8]">
                  {item}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
