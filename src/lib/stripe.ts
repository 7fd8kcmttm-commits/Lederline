import Stripe from "stripe";

/**
 * Server-side product catalogue. The client never sends an amount — it only
 * sends a product id, which is resolved here to a price.
 */
export type ProductId = "one-time-audit" | "monitoring" | "portfolio";

export const PRODUCTS: Record<
  ProductId,
  {
    name: string;
    amountCents: number;
    currency: string;
    mode: "payment" | "subscription";
    /** Tier label recorded on the lead. */
    tier: string;
  }
> = {
  "one-time-audit": {
    name: "Ledgerline — One-Time Audit",
    amountCents: 249900,
    currency: "usd",
    mode: "payment",
    tier: "One-Time Audit",
  },
  monitoring: {
    name: "Ledgerline — Monitoring",
    amountCents: 49900,
    currency: "usd",
    mode: "subscription",
    tier: "Monitoring",
  },
  portfolio: {
    name: "Ledgerline — Portfolio",
    amountCents: 149900,
    currency: "usd",
    mode: "subscription",
    tier: "Portfolio",
  },
};

export function isProductId(value: unknown): value is ProductId {
  return typeof value === "string" && value in PRODUCTS;
}

const globalForStripe = globalThis as unknown as { stripe?: Stripe };

/** Lazily create the Stripe client so a missing key never breaks the build. */
export function getStripe(): Stripe {
  if (globalForStripe.stripe) return globalForStripe.stripe;
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) {
    throw new Error("STRIPE_SECRET_KEY is not configured.");
  }
  const stripe = new Stripe(key);
  if (process.env.NODE_ENV !== "production") {
    globalForStripe.stripe = stripe;
  }
  return stripe;
}
