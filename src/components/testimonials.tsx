import { Star } from "lucide-react";
import { BUSINESS } from "@/lib/business";
import { TESTIMONIALS } from "@/lib/testimonials";
import { ScrollReveal } from "./ui/scroll-reveal";

export function Testimonials() {
  return (
    <section id="reviews" className="scroll-mt-24 px-4 py-16 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal className="text-center">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-terracotta">
            Guest love
          </p>
          <h2 className="font-display mt-3 text-3xl font-semibold text-espresso sm:text-4xl">
            Navsari&apos;s calm corner for specialty coffee
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-espresso/65">
            {BUSINESS.reviewSummary}
          </p>
        </ScrollReveal>

        <div className="mt-10 flex gap-4 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {TESTIMONIALS.map((t, i) => (
            <ScrollReveal
              key={t.id}
              delayMs={i * 80}
              className="w-[min(85vw,320px)] shrink-0"
            >
              <blockquote className="flex h-full flex-col rounded-3xl border border-stone bg-white/75 p-5 shadow-sm">
                <div className="flex gap-0.5 text-terracotta" aria-hidden>
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-espresso/75">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <footer className="mt-4 border-t border-stone pt-3">
                  <cite className="not-italic font-semibold text-espresso">
                    {t.name}
                  </cite>
                  <p className="text-xs text-espresso/50">{t.detail}</p>
                </footer>
              </blockquote>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}