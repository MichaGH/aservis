import { processSteps, type ProcessStep } from "@/data/process";
import { Eyebrow } from "@/components/ui/Eyebrow";

const CHEVRON_RIGHT =
  "[clip-path:polygon(0_0,calc(100%_-_26px)_0,100%_50%,calc(100%_-_26px)_100%,0_100%)]";
const CHEVRON_NOTCH =
  "[clip-path:polygon(0_0,calc(100%_-_26px)_0,100%_50%,calc(100%_-_26px)_100%,0_100%,26px_50%)]";

const shadeBg: Record<ProcessStep["shade"], string> = {
  "sky-50": "bg-sky-50",
  "sky-100": "bg-sky-100",
  "navy-700": "bg-navy-700",
  "navy-950": "bg-navy-950",
};

function StepCard({ step, first }: { step: ProcessStep; first: boolean }) {
  return (
    <div className="relative">
      <div
        className={`flex items-center gap-[14px] py-[22px] pr-10 ${
          first ? "pl-[26px]" : "pl-10"
        } ${first ? CHEVRON_RIGHT : CHEVRON_NOTCH} ${shadeBg[step.shade]}`}
      >
        <div
          className={`font-condensed text-[40px] font-bold leading-none ${
            step.accentNumber ? "text-accent" : "text-navy-700"
          }`}
        >
          {step.number}
        </div>
        <div
          className={`font-condensed text-[21px] font-bold uppercase leading-[1.05] ${
            step.lightTitle ? "text-white" : "text-navy-900"
          }`}
        >
          {step.title.split("\n").map((line, i) => (
            <span key={i} className="block">
              {line}
            </span>
          ))}
        </div>
      </div>
      <p
        className={`mt-[18px] mr-[26px] text-sm leading-[1.6] text-mute ${
          first ? "ml-[26px]" : "ml-10"
        }`}
      >
        {step.description}
      </p>
    </div>
  );
}

export function ProcessSection() {
  return (
    <section className="bg-white pt-[130px] pb-[100px]">
      <div className="mx-auto max-w-[1220px] px-8">
        <div className="mb-[54px] flex flex-col items-start justify-between gap-10 md:flex-row md:items-end">
          <div>
            <Eyebrow label="Ako to prebieha" className="mb-4" />
            <h2 className="font-condensed text-[54px] font-bold uppercase leading-none text-navy-900">
              Pošlete doklady.
              <br />
              Ostatné je naša starosť.
            </h2>
          </div>
          <p className="max-w-[340px] text-base leading-[1.6] text-mute text-pretty md:mb-[6px]">
            Doklady preberáme e-mailom alebo osobne, podľa dohody — a preberáme s
            nimi aj celú zodpovednosť za proces.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-[10px] sm:grid-cols-2 md:grid-cols-4">
          {processSteps.map((step, i) => (
            <StepCard key={step.number} step={step} first={i === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}
