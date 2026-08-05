import Image from "next/image";
import Link from "next/link";

export function Logo({ variant = "navbar" }: { variant?: "navbar" | "footer" }) {
  return (
    <Link
      href="/"
      aria-label="A-SERVIS – domov"
      className={
        variant === "footer"
          ? "inline-flex w-fit rounded-sm bg-white px-3 py-2"
          : "inline-flex shrink-0"
      }
    >
      <Image
        src="/images/logo.png"
        alt="A-SERVIS"
        width={2114}
        height={431}
        priority={variant === "navbar"}
        sizes={variant === "navbar" ? "(max-width: 640px) 150px, 190px" : "180px"}
        className={
          variant === "footer"
            ? "h-auto w-[165px] sm:w-[180px]"
            : "h-auto w-[145px] sm:w-[185px]"
        }
      />
    </Link>
  );
}
