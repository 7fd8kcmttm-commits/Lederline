"use client";

import * as React from "react";
import { Plus } from "lucide-react";
import { Reveal } from "./Reveal";

const FAQS = [
  {
    q: "Is this available yet?",
    a: "Not yet — we're opening a founding-user group now. Sign up and you'll get early access when we launch, your first 30-day reconciliation free, and the data checklist so your exports are ready on day one. We'll never pretend otherwise: you're joining early, and founding users shape what gets built.",
  },
  {
    q: "Is $2,499 worth it for one report?",
    a: "The worked example above found $9,840 in refund exposure and $1,630 in uncounted labor in one month at a mid-size brand. If your AI bill is $5,000+ a month and renewal is coming, one reconciliation usually pays for itself in the renegotiation alone — and your first one is free as a founding user.",
  },
  {
    q: "How is this different from my AI vendor's dashboard?",
    a: "Your vendor's dashboard counts what the AI did. It can't see your Shopify refund log or your agents' rework, and it has no reason to look. We reconcile their claims against your order outcomes and your costs — the dashboard grades its own homework; we grade it against the P&L.",
  },
  {
    q: "How much work is it on my side?",
    a: "Three exports: helpdesk tickets, Shopify refunds, and your AI invoice. Most helpdesks and Shopify produce these in under 15 minutes. There's a guided column-mapping step, and that's it — no developer, no API access, no IT ticket.",
  },
  {
    q: "What happens to my customer and order data?",
    a: "Your exports are used for your reconciliation only. They're never used to train models, never shared, and you can request deletion of every file the moment your report is delivered. The final report is anonymized by design — it's meant to be handed to finance, not to expose customers.",
  },
  {
    q: "Will this make my AI rollout look bad to finance?",
    a: "It makes it look honest. If the AI is working, you'll finally have independent proof — the strongest case for expanding coverage. If part of it isn't, you'll find out from your own report instead of from a CFO who found the refund trend first.",
  },
];

export function FaqSection() {
  const [open, setOpen] = React.useState<number | null>(0);

  return (
    <section className="section band-bg" id="faq">
      <div className="container">
        <Reveal as="h2" className="h2">
          Questions finance will ask.
        </Reveal>
        <div className="faq-list">
          {FAQS.map((f, i) => (
            <Reveal
              as="div"
              key={f.q}
              className="faq-item"
              data-open={open === i ? "true" : "false"}
              delay={i * 40}
            >
              <button
                type="button"
                className="faq-q"
                data-open={open === i ? "true" : "false"}
                aria-expanded={open === i}
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span>{f.q}</span>
                <Plus size={18} strokeWidth={1.6} aria-hidden />
              </button>
              <div className="faq-a">
                <p className="body">{f.a}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
