import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BackButton } from "@/components/ui/BackButton";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <Navbar />

      <main className="relative flex flex-1 items-center overflow-hidden bg-sky-50 px-6 py-20 sm:px-8">
        <div
          aria-hidden="true"
          className="absolute -right-8 top-1/2 -translate-y-1/2 font-condensed text-[clamp(13rem,34vw,32rem)] font-bold leading-none text-navy-900/[0.045]"
        >
          404
        </div>

        <div className="relative mx-auto w-full max-w-[820px]">
          <div className="mb-6 flex items-center gap-3 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-navy-700">
            <span className="h-0.5 w-10 bg-accent" />
            404 · Podstránka neexistuje
          </div>

          <h1 className="max-w-[760px] font-condensed text-[clamp(2.7rem,7vw,5.4rem)] font-bold leading-[0.95] text-navy-950">
            Táto stránka je zatiaľ len dizajnový návrh.
          </h1>

          <p className="mt-7 max-w-[650px] text-lg leading-8 text-mute">
            Táto podstránka ešte nebola vytvorená. V prípade záujmu o
            rozvinutie tohto návrhu nás kontaktujte na{" "}
            <a
              href="mailto:info@thegrandpoints.com"
              className="font-semibold text-navy-700 underline decoration-accent decoration-2 underline-offset-4"
            >
              info@thegrandpoints.com
            </a>
            .
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <BackButton />
            <Link
              href="/"
              className="inline-flex min-h-12 items-center justify-center bg-navy-950 px-7 py-3 text-sm font-bold transition-colors hover:bg-navy-700"
            >
              <span className="text-white">Domov</span>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
