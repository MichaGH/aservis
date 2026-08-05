"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { mainNav } from "@/data/navigation";
import { SkewButton } from "@/components/ui/SkewButton";
import { Logo } from "./Logo";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [isOpen]);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="relative z-50 border-b border-line bg-white">
      <div className="relative z-20 mx-auto flex h-[72px] max-w-[1220px] items-center justify-between bg-white px-5 sm:h-[84px] sm:px-8">
        <Logo />

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Hlavná navigácia">
          <div className="flex items-center gap-8">
            {mainNav.map((link) => (
              <Link
                key={link.href + link.label}
                href={link.href}
                className="text-base font-medium text-ink transition-colors hover:text-navy-700"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <SkewButton
            href="/kontakt"
            variant="navy"
            className="px-[26px] py-[13px]"
            innerClassName="text-sm font-bold tracking-[0.03em] text-white"
          >
            Nezáväzná ponuka
          </SkewButton>
        </nav>

        <button
          type="button"
          className="relative flex h-11 w-11 items-center justify-center text-navy-950 lg:hidden"
          aria-label={isOpen ? "Zavrieť navigáciu" : "Otvoriť navigáciu"}
          aria-controls="mobile-navigation"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((open) => !open)}
        >
          <span className="sr-only">{isOpen ? "Zavrieť menu" : "Otvoriť menu"}</span>
          <span className="relative block h-5 w-7" aria-hidden="true">
            <span
              className={`absolute left-0 top-0 h-0.5 w-7 bg-current transition-transform duration-300 ${
                isOpen ? "translate-y-[9px] rotate-45" : ""
              }`}
            />
            <span
              className={`absolute left-0 top-[9px] h-0.5 w-7 bg-current transition-opacity duration-200 ${
                isOpen ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`absolute bottom-0 left-0 h-0.5 w-7 bg-current transition-transform duration-300 ${
                isOpen ? "-translate-y-[9px] -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </div>

      <button
        type="button"
        aria-label="Zavrieť navigáciu"
        aria-hidden={!isOpen}
        tabIndex={isOpen ? 0 : -1}
        onClick={closeMenu}
        className={`fixed inset-0 top-[72px] z-0 bg-navy-950/45 backdrop-blur-[2px] transition-opacity duration-300 sm:top-[84px] lg:hidden ${
          isOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <nav
        id="mobile-navigation"
        aria-label="Mobilná navigácia"
        aria-hidden={!isOpen}
        className={`fixed bottom-0 left-0 top-[72px] z-10 flex w-[min(88vw,390px)] flex-col overflow-y-auto border-r border-line bg-white px-6 py-8 shadow-2xl transition-transform duration-300 ease-out sm:top-[84px] lg:hidden ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <span className="mb-5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-mute-light">
          Navigácia
        </span>

        <div className="flex flex-col border-t border-line">
          {mainNav.map((link) => (
            <Link
              key={link.href + link.label}
              href={link.href}
              tabIndex={isOpen ? 0 : -1}
              onClick={closeMenu}
              className="group flex items-center justify-between border-b border-line py-5 font-condensed text-2xl font-semibold text-navy-950 transition-colors hover:text-navy-700"
            >
              {link.label}
              <span aria-hidden="true" className="text-accent transition-transform group-hover:translate-x-1">
                →
              </span>
            </Link>
          ))}
        </div>

        <Link
          href="/kontakt"
          tabIndex={isOpen ? 0 : -1}
          onClick={closeMenu}
          className="mt-8 flex min-h-12 items-center justify-center bg-navy-950 px-6 py-3 text-center text-sm font-bold tracking-[0.03em] transition-colors hover:bg-navy-700"
        >
          <span className="text-white">Nezáväzná ponuka</span>
        </Link>
      </nav>
    </header>
  );
}
