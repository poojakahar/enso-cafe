import { BUSINESS } from "@/lib/business";

const REVIEWS = [
  {
    name: "Jay G.",
    detail: "Local Guide · 5★ · Google Maps",
    quote:
      "Amazing time at Cafe Enso — hummus & pita, double espresso, hot chocolate, and caramel tiramisu were super tasty. Staff was friendly and helpful. Totally worth visiting!",
  },
  {
    name: "Yuvrajsinh",
    detail: "Local Guide · 5★ · Google Maps",
    quote:
      "A lovely experience in Navsari — the nachos were great and Affogato coffee hit the spot. Cozy vibe and solid service overall.",
  },
  {
    name: "CP",
    detail: "Local Guide · 5★ · Google Maps",
    quote:
      "Ambience 10/10. A nice place to chill with friends — relaxed, aesthetic, and worth it when you want a proper cafe hangout.",
  },
];

export function ReviewsSection() {
  return (
    <section id="reviews" className="scroll-mt-36 px-4 py-14 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
            Customer love
          </p>
          <h2 className="font-display mt-2 text-3xl font-semibold text-espresso sm:text-4xl">
            {BUSINESS.rating}★ across {BUSINESS.reviewCount} Google reviews
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-espresso/65">
            {BUSINESS.reviewSummary}
          </p>
        </div>
        <p className="mx-auto mt-6 max-w-2xl rounded-2xl border border-espresso/8 bg-white/60 px-4 py-3 text-center text-sm text-espresso/70">
          Review themes on Maps:{" "}
          <span className="font-medium text-espresso">falafel salad</span>,{" "}
          <span className="font-medium text-espresso">tiramisu</span>,{" "}
          <span className="font-medium text-espresso">cozy cafe</span>,{" "}
          <span className="font-medium text-espresso">hot chocolate</span>,{" "}
          <span className="font-medium text-espresso">iced coffee</span>
        </p>
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {REVIEWS.map((r) => (
            <blockquote
              key={r.name}
              className="flex flex-col rounded-2xl border border-espresso/8 bg-white/70 p-5 shadow-sm"
            >
              <div className="flex gap-0.5 text-gold" aria-hidden>
                {"★★★★★"}
              </div>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-espresso/75">
                &ldquo;{r.quote}&rdquo;
              </p>
              <footer className="mt-4 border-t border-espresso/8 pt-3">
                <cite className="not-italic font-semibold text-espresso">
                  {r.name}
                </cite>
                <p className="text-xs text-espresso/50">{r.detail}</p>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}