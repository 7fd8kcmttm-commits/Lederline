"use client";

import { Reveal } from "./Reveal";

const PAINS = [
  "The AI bill went from $4,000 to $9,000 in a month. Finance asked if it was worth it. You didn't have an answer — just the vendor's own dashboard.",
  "“Resolved” means the AI closed the conversation. It doesn't mean the customer didn't email back three days later, or file a refund an hour after.",
  "Your AI once quoted a 90-day return window against your 30-day policy. That counted as a resolution in the dashboard — and as a refund in Shopify.",
  "The proof exists, but it's split across your helpdesk, your Shopify refund log, and the AI invoice. Nobody has time to stitch three exports together by hand.",
];

export function ProblemSection() {
  return (
    <section className="section band-surface" id="problem">
      <div className="container">
        <Reveal as="h2" className="h2">
          The dashboard says 71%. The P&L disagrees.
        </Reveal>
        <ul className="problem-list">
          {PAINS.map((p, i) => (
            <Reveal as="li" key={i} delay={i * 50}>
              <p className="body">{p}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
