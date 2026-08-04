import Link from "next/link";
import { mainNav } from "@/data/navigation";
import { SkewButton } from "@/components/ui/SkewButton";
import { Logo } from "./Logo";

export function Navbar() {
  return (
    <header className="relative z-[5] border-b border-line bg-white">
      <div className="mx-auto flex h-[84px] max-w-[1220px] items-center justify-between px-8">
        <Logo />

        <nav className="flex items-center gap-8">
          <div className="hidden items-center gap-8 lg:flex">
            {mainNav.map((link, i) => (
              <Link
                key={link.href + link.label}
                href={link.href}
                className={
                  i === 0
                    ? "text-base font-bold text-navy-900"
                    : "text-base font-medium text-ink hover:text-navy-700"
                }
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
      </div>
    </header>
  );
}
