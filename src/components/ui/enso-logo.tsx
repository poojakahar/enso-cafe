"use client";

import Image from "next/image";
import { BRAND_LOGO_SRC } from "@/lib/brand";

type EnsoLogoProps = {
  className?: string;
  size?: number;
  /** Photo mark from Instagram, or brush-stroke SVG fallback */
  variant?: "photo" | "svg";
};

export function EnsoLogo({
  className = "",
  size = 40,
  variant = "photo",
}: EnsoLogoProps) {
  if (variant === "photo") {
    return (
      <Image
        src={BRAND_LOGO_SRC}
        alt="Ensō Cafe"
        width={size}
        height={size}
        className={`rounded-full object-cover ring-2 ring-stone ${className}`}
        priority
      />
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden
      className={className}
    >
      <circle cx="24" cy="24" r="22" stroke="#2C1E16" strokeOpacity="0.15" />
      <path
        d="M 24 6 A 17 17 0 1 1 11 34"
        stroke="#2C1E16"
        strokeWidth="2.75"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function EnsoWordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`font-display text-lg font-semibold tracking-[0.06em] text-espresso sm:text-xl ${className}`}>
      ENSO{" "}
      <span className="font-sans text-xs font-bold tracking-[0.28em] text-matcha sm:text-sm">
        CAFE
      </span>
    </span>
  );
}