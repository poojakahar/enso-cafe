const BENEFITS = [
  {
    title: "No counter wait",
    body: "Guests order from their table while you keep the bar flow smooth during rush hour.",
  },
  {
    title: "Full menu, always visible",
    body: "Every signature drink and bite is one tap away — with clear ₹ pricing and veg labels.",
  },
  {
    title: "Kitchen-ready tickets",
    body: "Live routing sends table numbers, customizations, and add-ons straight to your screen.",
  },
];

export function WhyDirectSection() {
  return (
    <section
      id="why-direct"
      className="scroll-mt-36 border-y border-espresso/8 bg-white/40 px-4 py-14 sm:px-6"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Why direct ordering
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold text-espresso sm:text-4xl">
              Built for busy cafe floors in Navsari
            </h2>
            <p className="mt-4 text-espresso/65">
              From Affogato to pink sauce pasta, guests already love what you serve
              beside Parsi Garden — give them the same warmth when they order from
              their table.
            </p>
          </div>
          <ul className="space-y-4">
            {BENEFITS.map((b) => (
              <li
                key={b.title}
                className="rounded-2xl border border-espresso/8 bg-cream/80 p-5 shadow-sm"
              >
                <h3 className="font-display text-lg font-semibold text-espresso">
                  {b.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-espresso/65">
                  {b.body}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}