import { BUSINESS } from "@/lib/business";
import { EnsoLogo, EnsoWordmark } from "./ui/enso-logo";

const LINKS = [
  { href: "#story", label: "Our Story" },
  { href: "#menu", label: "Menu" },
  { href: "#ambience", label: "Ambience" },
  { href: "#reviews", label: "Reviews" },
  { href: "#visit", label: "Visit Us" },
];

export function Footer() {
  return (
    <footer className="border-t border-stone bg-cream px-4 py-12 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex items-center gap-2 text-espresso">
            <EnsoLogo size={36} variant="photo" />
            <EnsoWordmark />
          </div>
          <p className="mt-3 max-w-xs text-sm text-espresso/60">
            Specialty coffee & mindful hospitality in Navsari, Gujarat.
          </p>
          <a
            href={BUSINESS.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-matcha hover:text-terracotta"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden>
              <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.75" />
              <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.75" />
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
            </svg>
            @enso_nvs
          </a>
        </div>

        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-8 gap-y-2 sm:grid-cols-1">
            {LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm font-medium text-espresso/70 hover:text-terracotta"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <p className="mx-auto mt-10 max-w-6xl border-t border-stone pt-6 text-center text-xs text-espresso/45">
        © 2026 {BUSINESS.name}. All rights reserved.
      </p>
    </footer>
  );
}