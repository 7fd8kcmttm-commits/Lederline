"use client";

import { CaptureForm } from "./CaptureForm";
import { HeroVisual } from "./HeroVisual";
import { Reveal } from "./Reveal";

export function HeroSection() {
  return (
    <section className="hero" id="top">
      <div className="container">
        <div className="hero-grid">
          <div>
            <Reveal as="h1" className="h1">
              Your AI says resolved. Your refund log says otherwise.
            </Reveal>
            <Reveal as="p" className="body lede" delay={60}>
              A 30-day financial reconciliation for Shopify brands on Fin, Gorgias,
              or Zendesk AI — the real cost per completed issue.
            </Reveal>
            <Reveal as="div" delay={120} className="capture" id="capture-hero">
              <CaptureForm source="hero" />
            </Reveal>
            <Reveal as="p" className="small hero-cred" delay={180}>
              68% of CFOs now say no ROI proof, no AI renewal. Only 7% of leaders
              say they have that proof.
            </Reveal>
          </div>
          <Reveal as="div" delay={120}>
            <HeroVisual />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
