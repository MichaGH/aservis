import Link from "next/link";
import { services, type Service } from "@/data/services";
import { Eyebrow } from "@/components/ui/Eyebrow";

const CARD_CLIP =
  "[clip-path:polygon(0_0,calc(100%_-_34px)_0,100%_34px,100%_100%,0_100%)]";

function ServiceCard({ service }: { service: Service }) {
  const isDark = service.variant === "dark";

  const cardBase = `group relative flex flex-col overflow-hidden rounded-md px-8 pt-[34px] pb-[30px] transition-colors ${CARD_CLIP}`;
  const cardTheme = isDark
    ? "bg-navy-700 hover:bg-navy-900"
    : "bg-sky-50 hover:bg-sky-100 hover:shadow-[0_14px_34px_rgba(22,48,90,0.14)]";

  return (
    <Link href={service.href} className={`${cardBase} ${cardTheme}`}>
      {/* Corner accent square */}
      <span className="absolute right-0 top-0 h-[34px] w-[34px] bg-accent" />

      {/* Diagonal texture (dark card only) */}
      {isDark && (
        <span className="absolute inset-0 bg-[repeating-linear-gradient(135deg,rgba(255,255,255,0.03)_0_2px,transparent_2px_60px)]" />
      )}

      <div
        className={`relative mb-[22px] font-condensed text-[70px] font-bold leading-none text-transparent ${
          isDark
            ? "[-webkit-text-stroke:1.5px_rgba(255,255,255,0.45)]"
            : "[-webkit-text-stroke:1.5px_#9db2d4]"
        }`}
      >
        {service.number}
      </div>

      <h3
        className={`relative mb-3 font-condensed text-3xl font-bold uppercase tracking-[0.01em] ${
          isDark ? "text-white" : "text-navy-900"
        }`}
      >
        {service.title}
      </h3>

      <p
        className={`relative mb-[22px] text-base leading-[1.6] ${
          isDark ? "text-[#c3d2ea]" : "text-mute"
        }`}
      >
        {service.description}
      </p>

      {isDark ? (
        <div className="relative mt-auto flex items-center justify-between border-t border-dashed border-white/25 pt-[18px]">
          <span className="rounded-[3px] bg-accent px-[9px] py-1 font-mono text-xs font-semibold text-navy-950">
            {service.badge}
          </span>
          <span className="font-mono text-base text-white">→</span>
        </div>
      ) : (
        <div className="relative mt-auto flex flex-wrap gap-2 border-t border-dashed border-[#c3d0e4] pt-[18px]">
          {service.tags?.map((tag) => (
            <span
              key={tag}
              className="rounded-[3px] bg-white px-[9px] py-1 font-mono text-xs font-semibold text-navy-700"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </Link>
  );
}

export function ServicesSection() {
  return (
    <section className="bg-white pt-[100px] pb-[90px]">
      <div className="mx-auto max-w-[1220px] px-8">
        <div className="mb-[54px] flex flex-col items-start justify-between gap-10 md:flex-row md:items-end">
          <div>
            <Eyebrow label="Naše služby" className="mb-4" />
            <h2 className="font-condensed text-[54px] font-bold uppercase leading-none tracking-[0.005em] text-navy-900">
              Od prvého dokladu
              <br />
              po prepustenie tovaru
            </h2>
          </div>
          <p className="max-w-[360px] text-base leading-[1.6] text-mute text-pretty md:mb-[6px]">
            Tri oblasti, v ktorých preberáme celú administratívu aj komunikáciu s
            colnými úradmi.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-[22px] md:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.number} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}
