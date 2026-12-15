import { BUSINESS } from "@/lib/business";

export function DemoBanner() {
  return (
    <div
      role="status"
      className="border-b border-stone/60 bg-espresso px-3 py-2 text-center"
    >
      <p className="text-[10px] font-medium leading-snug tracking-wide text-cream/90 sm:text-xs">
        <span className="font-bold uppercase tracking-wider text-terracotta">
          Demo purpose only
        </span>
        <span className="hidden sm:inline"> — </span>
        <span className="block sm:inline">
          Sales preview built for {BUSINESS.name} · Your custom domain, real menu,
          reservations & WhatsApp go live when you&apos;re ready
        </span>
      </p>
    </div>
  );
}