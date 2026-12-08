"use client";

import { CaptureForm } from "./CaptureForm";
import { Reveal } from "./Reveal";

export function FinalCtaSection() {
  return (
    <section className="section band-surface final" id="reserve">
      <div className="container">
        <Reveal as="p" className="body lede">
          One page that reconciles what your AI claimed against what it actually
          cost — from your own exports, in days not quarters.
        </Reveal>
        <Reveal as="p" className="small muted" delay={60}>
          Founding users get early access and their first 30-day reconciliation
          free at launch. No card, no commitment — just your email.
        </Reveal>
        <Reveal as="div" delay={120}>
          <CaptureForm source="final-cta" showOffer={false} />
        </Reveal>
      </div>
    </section>
  );
}
