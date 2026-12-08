"use client";

import { CaptureForm } from "./CaptureForm";
import { Reveal } from "./Reveal";

function Row({
  label,
  value,
  danger,
  stack,
}: {
  label: string;
  value: string;
  danger?: boolean;
  stack?: boolean;
}) {
  return (
    <div className={`report-row ${stack ? "report-row-stack" : ""}`}>
      <span className="report-label">{label}</span>
      <span className={`report-value ${danger ? "danger" : ""}`}>{value}</span>
    </div>
  );
}

export function DemoSection() {
  return (
    <section className="section band-surface" id="example">
      <div className="container">
        <Reveal as="p" className="body">
          Here's what one page of reconciliation looks like — this is the exact
          format your report arrives in.
        </Reveal>
        <Reveal as="p" className="small muted demo-caption" delay={40}>
          A real 30-day reconciliation, anonymized. Apparel brand, 6,200 monthly
          tickets, Gorgias AI.
        </Reveal>

        <div className="demo-grid">
          <Reveal as="div" className="report" delay={80}>
            <div className="report-header">
              What the vendor dashboard reported
            </div>
            <Row label="Tickets handled by AI" value="6,200" />
            <Row label="Marked resolved by AI" value="4,400 (71%)" />
            <Row label="AI software invoice" value="$4,620" />
            <Row label="Implied cost per resolution" value="$1.05" />
          </Reveal>

          <Reveal as="div" className="report" delay={140}>
            <div className="report-header">
              What the reconciliation found
            </div>
            <Row
              label="Customers who contacted again within 7 days of an “AI-resolved” close"
              value="912 (20.7% false resolution rate)"
              danger
              stack
            />
            <Row
              label="Refunds processed on “AI-resolved” tickets within 7 days"
              value="167 refunds · $9,840"
              danger
              stack
            />
            <Row
              label="Tickets reopened and finished by a human agent"
              value="388 (≈9 min each · $28/hr) = $1,630 in uncounted labor"
              stack
            />
            <Row label="Genuinely completed issues" value="3,488" />
            <div className="report-total">
              <div
                className="report-row report-row-stack"
                style={{ borderBottom: 0, paddingBottom: 0 }}
              >
                <span className="report-label">
                  True cost per genuinely completed issue
                </span>
                <span className="report-value">$1.79</span>
              </div>
            </div>
            <p className="report-footer">
              That's 70% above the dashboard number — before counting the $9,840
              in refund exposure.
            </p>
          </Reveal>
        </div>

        <Reveal as="div" className="capture" delay={200}>
          <CaptureForm source="demo" />
        </Reveal>
      </div>
    </section>
  );
}
