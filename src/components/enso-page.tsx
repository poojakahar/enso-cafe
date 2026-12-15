"use client";

import { useState } from "react";
import { About } from "./about";
import { AmbienceGallery } from "./ambience-gallery";
import { Footer } from "./footer";
import { Hero } from "./hero";
import { MenuShowcase } from "./menu-showcase";
import { DemoBanner } from "./demo-banner";
import { Navbar } from "./navbar";
import { Testimonials } from "./testimonials";
import { VisitSection } from "./visit-section";
import { ReserveTableModal } from "./ui/reserve-table-modal";

export function EnsoPage() {
  const [reserveOpen, setReserveOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-50">
        <DemoBanner />
        <Navbar onReserveClick={() => setReserveOpen(true)} />
      </header>
      <main>
        <Hero />
        <About />
        <MenuShowcase />
        <AmbienceGallery />
        <Testimonials />
        <VisitSection />
      </main>
      <Footer />
      <ReserveTableModal open={reserveOpen} onClose={() => setReserveOpen(false)} />
    </>
  );
}