import { BUSINESS } from "@/lib/business";
import { BrandLogo } from "./brand-logo";

export function VisitFooter() {
  return (
    <footer
      id="visit"
      className="scroll-mt-36 bg-espresso px-4 pb-24 pt-14 text-cream sm:px-6 sm:pb-14"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <div className="flex items-center gap-3">
              <BrandLogo variant="icon" className="ring-peach/50" />
              <h2 className="font-display text-3xl font-semibold">
                Visit {BUSINESS.name}
              </h2>
            </div>
            <address className="mt-4 not-italic text-sm leading-relaxed text-cream/75 sm:text-base">
              {BUSINESS.address.line1}
              <br />
              {BUSINESS.address.area}
              <br />
              <span className="text-cream/50">{BUSINESS.address.plusCode}</span>
            </address>
            <p className="mt-4 text-sm text-cream/60">
              <span className="font-semibold text-cream/90">Hours</span>
              <br />
              {BUSINESS.hours.label} · {BUSINESS.hours.open} –{" "}
              {BUSINESS.hours.close}
            </p>
            <p className="mt-2 text-sm text-cream/55">
              Typical spend: {BUSINESS.priceRange} {BUSINESS.priceRangeNote}
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {[...BUSINESS.services, ...BUSINESS.tags].map((item) => (
                <li
                  key={item}
                  className="rounded-full border border-cream/20 px-2.5 py-1 text-[11px] font-medium text-cream/80"
                >
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={`tel:${BUSINESS.phone}`}
                className="inline-flex min-h-11 items-center rounded-full bg-peach px-5 text-sm font-semibold text-espresso transition hover:bg-peach/90"
              >
                {BUSINESS.phoneDisplay}
              </a>
              <a
                href={BUSINESS.mapsDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center rounded-full border border-cream/25 px-5 text-sm font-semibold text-cream transition hover:bg-cream/10"
              >
                Directions
              </a>
              <a
                href={BUSINESS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center rounded-full border border-cream/25 px-5 text-sm font-semibold text-cream transition hover:bg-cream/10"
              >
                @enso_nvs
              </a>
            </div>
          </div>
          <div className="overflow-hidden rounded-2xl border border-cream/15 shadow-lg">
            <iframe
              title="Ensō Cafe on Google Maps"
              src={`https://maps.google.com/maps?q=${BUSINESS.mapsEmbedQuery}&t=&z=16&ie=UTF8&iwloc=&output=embed`}
              className="h-64 w-full border-0 sm:h-80"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
        <p className="mt-10 border-t border-cream/15 pt-6 text-center text-xs text-cream/45">
          © 2026 {BUSINESS.name} · Interactive ordering preview
        </p>
      </div>
    </footer>
  );
}