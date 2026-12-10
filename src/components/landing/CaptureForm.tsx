"use client";

import * as React from "react";

type CaptureFormProps = {
  source: string;
  tier?: string;
  className?: string;
  showOffer?: boolean;
  id?: string;
  /** Stripe product id; when set, the success state offers a checkout button. */
  productId?: string;
};

const SUCCESS_TITLE = "You're in as a founding user.";
const SUCCESS_BODY =
  "Within 2 days you'll get the export checklist (helpdesk, Shopify refunds, AI invoice) so you're ready to run your free reconciliation the day we launch.";
const OFFER =
  "Founding-user early access plus your first 30-day reconciliation free when Ledgerline launches, with the export checklist sent now so your data is ready on day one.";
const NOTE = "No spam, no sharing your email. One launch note and your checklist — that's it.";

export function CaptureForm({
  source,
  tier,
  className = "",
  showOffer = true,
  id,
  productId,
}: CaptureFormProps) {
  const [email, setEmail] = React.useState("");
  const [hp, setHp] = React.useState("");
  const [status, setStatus] = React.useState<"idle" | "busy" | "done" | "error">(
    "idle"
  );
  const [error, setError] = React.useState("");
  const [checkout, setCheckout] = React.useState<
    { state: "idle" } | { state: "busy" } | { state: "error"; message: string }
  >({ state: "idle" });
  const [checkoutEnabled, setCheckoutEnabled] = React.useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "busy") return;
    setStatus("busy");
    setError("");
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: email.trim(), source, tier: tier ?? null, hp }),
      });
      if (!res.ok) throw new Error("request failed");
      const data = (await res.json()) as { checkoutEnabled?: boolean };
      setCheckoutEnabled(Boolean(data.checkoutEnabled));
      setStatus("done");
    } catch {
      setStatus("error");
      setError(
        "Something went wrong sending that. Try again, or email us at hello@ledgerline.co."
      );
    }
  }

  async function startCheckout() {
    if (!productId || checkout.state === "busy") return;
    setCheckout({ state: "busy" });
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId, email: email.trim() }),
      });
      const data = (await res.json()) as { url?: string; error?: string };
      if (!res.ok || !data.url) {
        throw new Error(data.error ?? "Could not start checkout.");
      }
      window.location.href = data.url;
    } catch (e) {
      setCheckout({
        state: "error",
        message:
          e instanceof Error
            ? e.message
            : "Could not start checkout. Please try again.",
      });
    }
  }

  if (status === "done") {
    return (
      <div className={`capture-success ${className}`} id={id} role="status">
        <div className="success-title">{SUCCESS_TITLE}</div>
        <p className="body muted">{SUCCESS_BODY}</p>
        {productId && checkoutEnabled && (
          <div className="capture-checkout">
            <button
              type="button"
              className="btn btn-primary"
              onClick={startCheckout}
              disabled={checkout.state === "busy"}
            >
              {checkout.state === "busy" ? "Opening checkout…" : "Continue to payment"}
            </button>
            {checkout.state === "error" && (
              <p className="capture-error">{checkout.message}</p>
            )}
          </div>
        )}
      </div>
    );
  }

  return (
    <form
      className={`capture ${className}`}
      id={id}
      onSubmit={onSubmit}
      noValidate
    >
      {showOffer && (
        <p className="small muted capture-offer">{OFFER}</p>
      )}
      <div className="capture-row">
        <label className="hp" htmlFor={`email-${source}-${tier ?? "none"}`}>
          Leave this field empty
        </label>
        <input
          id={`email-${source}-${tier ?? "none"}`}
          type="email"
          name="email"
          required
          autoComplete="email"
          placeholder="you@yourbrand.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <label className="hp" htmlFor={`hp-${source}-${tier ?? "none"}`}>
          Company website
        </label>
        <input
          className="hp"
          id={`hp-${source}-${tier ?? "none"}`}
          type="text"
          name="company_website"
          tabIndex={-1}
          autoComplete="off"
          value={hp}
          onChange={(e) => setHp(e.target.value)}
        />
        <button className="btn btn-primary" type="submit" disabled={status === "busy"}>
          {status === "busy" ? "Sending…" : "Get my free reconciliation"}
        </button>
      </div>
      {status === "error" && <p className="capture-error">{error}</p>}
      <p className="small muted capture-note">{NOTE}</p>
    </form>
  );
}
