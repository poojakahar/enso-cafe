"use client";

import Image from "next/image";
import { BUSINESS } from "@/lib/business";
import { BRAND_LOGO_SRC } from "@/lib/brand";

type BrandLogoProps = {
  /** Navbar: icon + wordmark. Icon: profile mark only. */
  variant?: "full" | "icon";
  className?: string;
};

export function BrandLogo({ variant = "full", className = "" }: BrandLogoProps) {
  if (variant === "icon") {
    return (
      <Image
        src={BRAND_LOGO_SRC}
        alt={`${BUSINESS.name} logo`}
        width={40}
        height={40}
        className={`h-10 w-10 rounded-full object-cover ring-2 ring-stone ${className}`}
        priority
      />
    );
  }

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <Image
        src={BRAND_LOGO_SRC}
        alt=""
        aria-hidden
        width={44}
        height={44}
        className="h-11 w-11 shrink-0 rounded-full object-cover ring-2 ring-stone"
        priority
      />
      <span className="flex flex-col leading-none">
        <span className="font-display text-lg font-semibold tracking-tight text-espresso sm:text-xl">
          ENSŌ{" "}
          <span className="font-medium tracking-[0.12em] text-matcha text-sm sm:text-base">
            CAFE
          </span>
        </span>
        <span className="mt-1 hidden text-[10px] font-medium uppercase tracking-[0.18em] text-espresso/45 sm:block">
          Navsari
        </span>
      </span>
    </span>
  );
}