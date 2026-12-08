"use client";

import { Reveal } from "./Reveal";

const STEPS = [
  {
    title: "Export three files",
    body: "Pull your helpdesk ticket export, your Shopify refund log, and your AI vendor invoice. No integrations, no API keys, no onboarding calls.",
  },
  {
    title: "We reconcile the dollars",
    body: "The engine matches tickets to orders, then flags repeat contacts within 7 days, refunds issued after an AI close, and tickets a human had to finish.",
  },
  {
    title: "Walk the number into finance",
    body: "You get a one-page report with your true cost per genuinely completed issue — a number a CFO can sign a renewal (or a renegotiation) on.",
  },
];

function Numeral({ n }: { n: number }) {
  return (
    <svg
      className="step-numeral"
      width="56"
      height="52"
      viewBox="0 0 56 52"
      aria-hidden
    >
      <text
        x="0"
        y="42"
        fontFamily="var(--font-heading)"
        fontSize="46"
        fontWeight="600"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="1.4"
      >
        {String(n).padStart(2, "0")}
      </text>
    </svg>
  );
}

export function HowItWorksSection() {
  return (
    <section className="section band-bg" id="how-it-works">
      <div className="container">
        <Reveal as="h2" className="h2">
          Three exports in. One page out.
        </Reveal>
        <div className="steps">
          {STEPS.map((s, i) => (
            <Reveal as="div" className="step" key={s.title} delay={i * 70}>
              <Numeral n={i + 1} />
              <h3 className="h3">{s.title}</h3>
              <p className="body">{s.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
