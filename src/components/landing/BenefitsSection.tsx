"use client";

import {
  ArrowUpFromLine,
  Clock,
  FileCheck,
  RotateCcw,
  Scale,
  Receipt,
} from "lucide-react";
import { Reveal } from "./Reveal";

const BENEFITS = [
  {
    title: "A number finance will sign off on",
    body: "One figure, reconciled from your own data, instead of the vendor's self-graded dashboard.",
    Icon: FileCheck,
  },
  {
    title: "See your false resolution rate",
    body: "Exactly how many “resolved” tickets came back within 7 days, with every ticket listed so you can verify it yourself.",
    Icon: RotateCcw,
  },
  {
    title: "Catch refund leakage",
    body: "Refunds processed right after an AI close, totaled in dollars, tied to the tickets that caused them.",
    Icon: Receipt,
  },
  {
    title: "Count the labor the vendor doesn't",
    body: "Human rework on tickets the AI already billed you for, priced at your actual agent cost.",
    Icon: Clock,
  },
  {
    title: "No integrations, ever",
    body: "Three CSV exports. You can run your first reconciliation the same afternoon you export.",
    Icon: ArrowUpFromLine,
  },
  {
    title: "Leverage at renewal time",
    body: "Walk into the vendor conversation with your number instead of theirs.",
    Icon: Scale,
  },
];

export function BenefitsSection() {
  return (
    <section className="section band-bg" id="benefits">
      <div className="container">
        <Reveal as="h2" className="h2">
          Built for the invoice conversation.
        </Reveal>
        <div className="benefit-grid">
          {BENEFITS.map((b, i) => (
            <Reveal
              as="article"
              className="benefit"
              key={b.title}
              delay={i * 50}
            >
              <b.Icon className="benefit-icon" size={26} strokeWidth={1.4} aria-hidden />
              <h3 className="h3">{b.title}</h3>
              <p className="body">{b.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
