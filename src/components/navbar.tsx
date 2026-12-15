"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { EnsoLogo, EnsoWordmark } from "./ui/enso-logo";

const LINKS = [
  { href: "#story", label: "Our Story" },
  { href: "#menu", label: "Menu" },
  { href: "#ambience", label: "Ambience" },
  { href: "#reviews", label: "Reviews" },
  { href: "#visit", label: "Visit Us" },
] as const;

type NavbarProps = {
  onReserveClick: () => void;
};

export function Navbar({ onReserveClick }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div
      className={`border-b transition-colors duration-300 ${
        scrolled
          ? "border-stone/80 bg-cream/75 shadow-sm backdrop-blur-xl"
          : "border-transparent bg-cream/60 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <a href="#" className="flex min-w-0 items-center gap-2.5 text-espresso">
          <EnsoLogo size={40} variant="photo" />
          <EnsoWordmark className="truncate" />
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-espresso/75 transition hover:text-terracotta"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onReserveClick}
            className="hidden min-h-10 rounded-full bg-terracotta px-5 text-sm font-semibold text-cream shadow-md shadow-terracotta/20 transition hover:bg-terracotta/90 sm:inline-flex sm:items-center"
          >
            Reserve a Table
          </button>
          <button
            type="button"
            className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-full border border-stone bg-white/70 text-espresso lg:hidden"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open ? (
        <nav
          className="border-t border-stone bg-cream/95 px-4 py-4 lg:hidden"
          aria-label="Mobile"
        >
          <ul className="space-y-1">
            {LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-3 py-3 text-sm font-medium text-espresso hover:bg-white"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              onReserveClick();
            }}
            className="mt-3 flex min-h-11 w-full items-center justify-center rounded-full bg-terracotta text-sm font-semibold text-cream"
          >
            Reserve a Table
          </button>
        </nav>
      ) : null}
    </div>
  );
}