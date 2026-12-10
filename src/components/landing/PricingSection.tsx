"use client";

import * as React from "react";
import { Check, X } from "lucide-react";
import { CaptureForm } from "./CaptureForm";
import { Reveal } from "./Reveal";

const TIERS = [
  {
    name: "One-Time Audit",
    productId: "one-time-audit",
    price: "$2,499",
    period: "one-time",
    featured: false,
    features: [
      "One 30-day reconciliation across one helpdesk and one Shopify store",
      "One-page executive report, downloadable PDF",
      "Full flagged-ticket drill-down table",
      "Email support during your audit",
    ],
    bestFor: "proving (or disproving) the AI bill once, before a renewal.",
    cta: "Reserve my audit spot",
  },
  {
    name: "Monitoring",
    productId: "monitoring",
    price: "$499",
    period: "/month",
    featured: true,
    features: [
      "Everything in the Audit, refreshed every month via re-upload",
      "Month-over-month baseline: watch false resolutions and refund leakage trend",
      "Up to 15,000 tickets reconciled per month",
      "Priority email support",
    ],
    bestFor:
      "brands on outcome-based AI pricing whose bill moves every month.",
    cta: "Reserve my monitoring spot",
  },
  {
    name: "Portfolio",
    productId: "portfolio",
    price: "$1,499",
    period: "/month",
    featured: false,
    features: [
      "Monthly monitoring across up to 10 brands",
      "A separate finance-ready report per brand, same methodology on all of them",
      "Up to 100,000 tickets reconciled per month across brands",
      "Dedicated support contact",
    ],
    bestFor: "operators and PE teams who need the same number across every brand.",
    cta: "Reserve my portfolio spot",
  },
];

export function PricingSection() {
  const [tier, setTier] = React.useState<
    (typeof TIERS)[number] | null
  >(null);

  React.useEffect(() => {
    if (!tier) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setTier(null);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [tier]);

  return (
    <section className="section band-surface" id="pricing">
      <div className="container">
        <Reveal as="h2" className="h2">
          Pay for the audit. Keep the receipts.
        </Reveal>

        <div className="pricing-grid">
          {TIERS.map((t, i) => (
            <Reveal
              as="article"
              key={t.name}
              className={`tier ${t.featured ? "tier-featured" : ""}`}
              delay={i * 60}
            >
              {t.featured && <span className="badge">Recommended</span>}
              <div className="tier-name">{t.name}</div>
              <div className="tier-price">
                {t.price}
                <span className="tier-period"> {t.period}</span>
              </div>
              <ul>
                {t.features.map((f) => (
                  <li key={f}>
                    <Check size={16} strokeWidth={1.6} aria-hidden />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <p className="tier-best">
                <strong style={{ color: "var(--text)" }}>Best for: </strong>
                {t.bestFor}
              </p>
              <button
                type="button"
                className={`btn ${
                  t.featured ? "btn-primary" : "btn-secondary"
                } btn-block`}
                style={{ marginTop: "var(--s4)" }}
                onClick={() => setTier(t)}
              >
                {t.cta}
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {tier && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`Reserve ${tier.name}`}
          onClick={(e) => {
            if (e.target === e.currentTarget) setTier(null);
          }}
        >
          <div className="modal">
            <div className="modal-head">
              <h3 className="h3">
                Reserve — {tier.name}
              </h3>
              <button
                type="button"
                className="modal-close"
                onClick={() => setTier(null)}
                aria-label="Close"
              >
                <X size={18} strokeWidth={1.6} />
              </button>
            </div>
            <CaptureForm
              source="pricing"
              tier={tier.name}
              productId={tier.productId}
              showOffer={false}
            />
          </div>
        </div>
      )}
    </section>
  );
}
