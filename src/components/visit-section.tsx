import { Clock, MapPin, MessageCircle, Wifi } from "lucide-react";
import { BUSINESS } from "@/lib/business";
import { ScrollReveal } from "./ui/scroll-reveal";

const MAPS_LINK = "https://maps.google.com/?q=Enso+Cafe+Navsari";
const WHATSAPP = `https://wa.me/${BUSINESS.phone.replace("+", "")}`;

export function VisitSection() {
  return (
    <section id="visit" className="scroll-mt-24 border-t border-stone bg-espresso px-4 py-16 text-cream sm:px-6">
      <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-2">
        <ScrollReveal>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-terracotta">
            Visit us
          </p>
          <h2 className="font-display mt-3 text-3xl font-semibold sm:text-4xl">
            Find Ensō in Lunsikui
          </h2>
          <address className="mt-5 not-italic text-sm leading-relaxed text-cream/75 sm:text-base">
            <MapPin className="mb-1 inline h-4 w-4 text-terracotta" />{" "}
            {BUSINESS.address.line1}
            <br />
            {BUSINESS.address.area}
          </address>

          <div className="mt-5 flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-cream/15 px-3 py-1 text-xs font-medium">
              <Clock className="h-3.5 w-3.5" />
              {BUSINESS.hours.label}: {BUSINESS.hours.open} – {BUSINESS.hours.close}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-cream/15 px-3 py-1 text-xs font-medium">
              <Wifi className="h-3.5 w-3.5" />
              Guest Wi-Fi
            </span>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={MAPS_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center rounded-full bg-terracotta px-5 text-sm font-semibold text-cream hover:bg-terracotta/90"
            >
              Open in Google Maps
            </a>
            <a
              href={WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-cream/25 px-5 text-sm font-semibold hover:bg-cream/10"
            >
              <MessageCircle className="h-4 w-4" />
              Chat on WhatsApp
            </a>
          </div>
        </ScrollReveal>

        <ScrollReveal delayMs={100}>
          <div className="overflow-hidden rounded-3xl border border-cream/15 shadow-2xl">
            <iframe
              title="Ensō Cafe on Google Maps"
              src={`https://maps.google.com/maps?q=${BUSINESS.mapsEmbedQuery}&t=&z=16&ie=UTF8&iwloc=&output=embed`}
              className="h-72 w-full border-0 sm:h-96"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}