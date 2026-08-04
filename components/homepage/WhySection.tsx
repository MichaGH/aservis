import { features } from "@/data/features";
import { Eyebrow } from "@/components/ui/Eyebrow";

export function WhySection() {
  return (
    <section className="relative overflow-hidden bg-sky-50 pt-[100px] pb-[96px]">
      {/* Giant watermark "A" */}
      <div className="pointer-events-none absolute right-[-120px] top-[-40px] font-condensed text-[340px] font-bold uppercase leading-none text-transparent [-webkit-text-stroke:1px_#d3deee]">
        A
      </div>

      <div className="relative mx-auto max-w-[1220px] px-8">
        <Eyebrow label="Prečo A-SERVIS" className="mb-4" />

        <div className="mb-5 flex flex-wrap items-baseline gap-[22px]">
          <h2 className="font-condensed text-[76px] font-bold uppercase leading-none text-navy-900">
            Náš zákazník,
          </h2>
          <div className="inline-block -skew-x-[14deg] rounded-[4px] bg-navy-700 px-5 pt-[2px] pb-2">
            <div className="skew-x-[14deg] font-condensed text-[76px] font-bold uppercase leading-none text-white">
              náš pán.
            </div>
          </div>
        </div>

        <p className="mb-14 max-w-[560px] text-base leading-[1.65] text-mute text-pretty">
          Heslo, ktorým sa riadime od začiatku. Každému klientovi sa venujeme
          individuálne — od cenovej ponuky vzájomnou dohodou po dennú komunikáciu
          s colnými úradmi.
        </p>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="flex items-start gap-[18px] rounded-md bg-white px-7 py-[26px] shadow-[0_2px_10px_rgba(22,48,90,0.05)]"
            >
              <span className="w-2 shrink-0 self-stretch rounded-[2px] bg-[repeating-linear-gradient(135deg,var(--color-navy-700)_0_6px,transparent_6px_12px)]" />
              <div>
                <div className="mb-[6px] text-base font-bold text-navy-900">
                  {feature.title}
                </div>
                <div className="text-sm leading-[1.6] text-mute">
                  {feature.description}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
