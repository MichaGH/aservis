import { features, type FeatureIcon } from "@/data/features";

function FeatureGlyph({ icon }: { icon: FeatureIcon }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  switch (icon) {
    case "shield":
      return (
        <svg viewBox="0 0 24 24" className="h-8 w-8" {...common}>
          <path d="M12 3l7 3v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z" />
          <path d="M9 12l2 2 4-4" />
        </svg>
      );
    case "bolt":
      return (
        <svg viewBox="0 0 24 24" className="h-8 w-8" {...common}>
          <path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z" />
        </svg>
      );
    case "package":
      return (
        <svg viewBox="0 0 24 24" className="h-8 w-8" {...common}>
          <path d="M21 8l-9-5-9 5 9 5 9-5z" />
          <path d="M3 8v8l9 5 9-5V8" />
          <path d="M12 13v8" />
        </svg>
      );
  }
}

export function WhySection() {
  return (
    <section className="relative overflow-hidden bg-sky-50 pt-[100px] pb-[96px]">
      {/* Giant watermark "A" */}
      <div className="pointer-events-none absolute right-[-120px] top-[-40px] font-condensed text-[340px] font-bold uppercase leading-none text-transparent [-webkit-text-stroke:1px_#d3deee]">
        A
      </div>

      <div className="relative mx-auto max-w-[1220px] px-8">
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

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="flex flex-col items-center rounded-md bg-navy-900 px-7 pt-10 pb-9 text-center transition-colors hover:bg-navy-700"
            >
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-white/[0.08] text-accent">
                <FeatureGlyph icon={feature.icon} />
              </div>
              <h3 className="mb-3 font-condensed text-2xl font-bold uppercase leading-[1.1] tracking-[0.01em] text-white">
                {feature.title}
              </h3>
              <p className="text-[15px] leading-[1.6] text-[#b6c5df]">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
