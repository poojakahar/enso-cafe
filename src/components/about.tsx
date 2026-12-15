import { Coffee, Leaf, Sofa } from "lucide-react";
import { ScrollReveal } from "./ui/scroll-reveal";

const HIGHLIGHTS = [
  {
    icon: Coffee,
    title: "Small-Batch Roasted Beans",
    body: "Thoughtfully sourced beans brewed with precision for clarity and warmth in every cup.",
  },
  {
    icon: Leaf,
    title: "Handcrafted Cold Brews & Matcha",
    body: "From Vietnamese-inspired cold brew to ceremonial Uji matcha — slow-crafted, never rushed.",
  },
  {
    icon: Sofa,
    title: "Cozy Work & Chill Spaces",
    body: "Soft lighting, calm playlists, and Wi-Fi friendly corners made for Navsari's creative crowd.",
  },
];

export function About() {
  return (
    <section id="story" className="scroll-mt-24 border-y border-stone bg-white/40 px-4 py-16 sm:px-6">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2 lg:items-start">
        <ScrollReveal>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-terracotta">
            Our philosophy
          </p>
          <h2 className="font-display mt-3 text-3xl font-semibold text-espresso sm:text-4xl">
            The circle of Ensō — imperfect, complete, and present.
          </h2>
          <p className="mt-5 leading-relaxed text-espresso/70">
            Ensō Cafe is named after the Zen brushstroke circle — a symbol of
            mindfulness, acceptance, and the beauty of the moment. In Navsari,
            we invite you to pause: watch the pour, feel the steam, and share a
            table with someone who matters.
          </p>
          <p className="mt-4 leading-relaxed text-espresso/70">
            Our team brews with intention — not hurry — so every visit feels like
            a small ritual of calm in the middle of a busy day.
          </p>
        </ScrollReveal>

        <div className="space-y-4">
          {HIGHLIGHTS.map((item, i) => (
            <ScrollReveal key={item.title} delayMs={i * 80}>
              <article className="rounded-2xl border border-stone bg-cream/80 p-5 transition hover:-translate-y-0.5 hover:shadow-md">
                <item.icon className="h-5 w-5 text-matcha" aria-hidden />
                <h3 className="font-display mt-3 text-xl font-semibold text-espresso">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-espresso/65">
                  {item.body}
                </p>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}