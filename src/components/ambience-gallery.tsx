import Image from "next/image";
import { GALLERY_IMAGES } from "@/lib/gallery";
import { ScrollReveal } from "./ui/scroll-reveal";

export function AmbienceGallery() {
  return (
    <section id="ambience" className="scroll-mt-24 border-y border-stone bg-white/35 px-4 py-16 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-terracotta">
            Ambience
          </p>
          <h2 className="font-display mt-3 text-3xl font-semibold text-espresso sm:text-4xl">
            A space made for slow afternoons
          </h2>
          <p className="mt-3 text-espresso/65">
            Warm wood tones, soft light, and the quiet hum of espresso — designed
            for conversation, reading, and reset.
          </p>
        </ScrollReveal>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {GALLERY_IMAGES.map((img, i) => (
            <ScrollReveal
              key={img.id}
              delayMs={i * 70}
              className={`relative overflow-hidden rounded-2xl border border-stone ${img.className}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover transition duration-700 hover:scale-105"
                sizes="(max-width: 640px) 50vw, 25vw"
              />
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}