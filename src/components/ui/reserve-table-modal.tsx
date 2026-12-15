"use client";

import { MessageCircle, X } from "lucide-react";
import { useEffect, useId, useState } from "react";
import { BUSINESS } from "@/lib/business";

type ReserveTableModalProps = {
  open: boolean;
  onClose: () => void;
};

const TIMES = [
  "11:00 AM",
  "12:30 PM",
  "2:00 PM",
  "4:00 PM",
  "6:30 PM",
  "8:00 PM",
  "9:30 PM",
];

export function ReserveTableModal({ open, onClose }: ReserveTableModalProps) {
  const titleId = useId();
  const [date, setDate] = useState("");
  const [time, setTime] = useState(TIMES[4]);
  const [guests, setGuests] = useState(2);
  const [name, setName] = useState("");

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  const preview = `Hi ${BUSINESS.name}! I'd like to reserve a table.
Name: ${name || "Guest"}
Date: ${date || "—"}
Time: ${time}
Guests: ${guests}`;

  const waUrl = `https://wa.me/${BUSINESS.phone.replace("+", "")}?text=${encodeURIComponent(preview)}`;

  return (
    <div className="fixed inset-0 z-[100] flex items-end justify-center p-4 sm:items-center">
      <button
        type="button"
        className="absolute inset-0 bg-espresso/50 backdrop-blur-sm"
        aria-label="Close reservation modal"
        onClick={onClose}
      />
      <div
        role="dialog"
        aria-labelledby={titleId}
        className="relative w-full max-w-lg animate-fade-up rounded-3xl border border-stone bg-cream p-6 shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id={titleId} className="font-display text-2xl font-semibold text-espresso">
              Reserve a Table
            </h2>
            <p className="mt-1 text-sm text-espresso/65">
              Pick a slot — we&apos;ll confirm on WhatsApp.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-stone text-espresso/70 hover:bg-white"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form className="mt-6 space-y-4" onSubmit={(e) => e.preventDefault()}>
          <div>
            <label htmlFor="reserve-name" className="text-xs font-semibold uppercase tracking-wider text-matcha">
              Name
            </label>
            <input
              id="reserve-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-stone bg-white px-3 py-2.5 text-sm outline-none ring-terracotta/30 focus:ring-2"
              placeholder="Your name"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="reserve-date" className="text-xs font-semibold uppercase tracking-wider text-matcha">
                Date
              </label>
              <input
                id="reserve-date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-stone bg-white px-3 py-2.5 text-sm outline-none ring-terracotta/30 focus:ring-2"
              />
            </div>
            <div>
              <label htmlFor="reserve-guests" className="text-xs font-semibold uppercase tracking-wider text-matcha">
                Guests
              </label>
              <input
                id="reserve-guests"
                type="number"
                min={1}
                max={12}
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                className="mt-1.5 w-full rounded-xl border border-stone bg-white px-3 py-2.5 text-sm outline-none ring-terracotta/30 focus:ring-2"
              />
            </div>
          </div>
          <div>
            <label htmlFor="reserve-time" className="text-xs font-semibold uppercase tracking-wider text-matcha">
              Time
            </label>
            <select
              id="reserve-time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="mt-1.5 w-full rounded-xl border border-stone bg-white px-3 py-2.5 text-sm outline-none ring-terracotta/30 focus:ring-2"
            >
              {TIMES.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
        </form>

        <div className="mt-5 rounded-2xl border border-stone bg-white/70 p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-matcha">
            WhatsApp preview
          </p>
          <pre className="mt-2 whitespace-pre-wrap font-sans text-xs leading-relaxed text-espresso/75">
            {preview}
          </pre>
        </div>

        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-matcha text-sm font-semibold text-cream transition hover:bg-matcha/90"
        >
          <MessageCircle className="h-4 w-4" />
          Send on WhatsApp
        </a>
      </div>
    </div>
  );
}