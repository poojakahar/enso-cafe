import Image from "next/image";
import { ArrowRight, MapPin } from "lucide-react";
import { BUSINESS } from "@/lib/business";
import { unsplash } from "@/lib/images";
import { ScrollReveal } from "./ui/scroll-reveal";

const HERO_IMG = unsplash("photo-1495474472287-4d71bcdd2085", 1600);

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 sm:px-6 lg:grid-cols-2 lg:items-center lg:py-16">
        <ScrollReveal>
          <span className="inline-flex items-center gap-2 rounded-full border border-stone bg-white/70 px-3 py-1.5 text-xs font-semibold text-matcha">
            ★ {BUSINESS.rating}+ Rated Specialty Cafe in Navsari
          </span>
          <h1 className="font-display mt-6 text-4xl font-semibold leading-[1.08] tracking-tight text-espresso sm:text-5xl lg:text-6xl">
            Where Every Sip Finds Stillness.
          </h1>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-espresso/70 sm:text-lg">
            Artisanal coffees, ceremonial matcha, and freshly baked comfort
            crafted in the heart of Navsari.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#menu"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-espresso px-7 text-sm font-semibold text-cream transition hover:bg-espresso/90"
            >
              Explore Menu
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={BUSINESS.mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-stone bg-white/60 px-7 text-sm font-semibold text-espresso transition hover:border-terracotta/40 hover:bg-white"
            >
              <MapPin className="h-4 w-4 text-terracotta" />
              Get Directions
            </a>
          </div>
        </ScrollReveal>

        <ScrollReveal delayMs={120} className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-stone shadow-xl shadow-espresso/10 sm:aspect-[5/6] lg:aspect-[4/5]">
            <Image
              src={HERO_IMG}
              alt="Pour-over specialty coffee in a warm minimalist cafe"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-espresso/35 via-transparent to-transparent" />
            <div className="absolute left-4 top-4 rounded-2xl border border-cream/30 bg-cream/90 px-4 py-3 shadow-lg backdrop-blur-md">
              <p className="text-xs font-semibold uppercase tracking-wider text-matcha">
                Open today
              </p>
              <p className="font-display text-lg text-espresso">
                {BUSINESS.hours.open} – {BUSINESS.hours.close}
              </p>
            </div>
            <p className="absolute bottom-5 left-5 right-5 text-sm font-medium text-cream/95">
              Slow pours · Mindful mornings · Lunsikui, Navsari
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}