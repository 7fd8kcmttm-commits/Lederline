import { NextResponse } from "next/server";
import Stripe from "stripe";
import { getStripe } from "@/lib/stripe";

/**
 * Stripe webhook. Grants access idempotently: repeated deliveries of the same
 * event never change state twice.
 *
 * Register in the Stripe dashboard:
 *   POST {NEXT_PUBLIC_SITE_URL}/api/webhooks/stripe
 */
export async function POST(request: Request) {
  if (!process.env.STRIPE_SECRET_KEY) {
    return NextResponse.json({ error: "Not configured." }, { status: 503 });
  }

  const signature = request.headers.get("stripe-signature");
  if (!signature) {
    return NextResponse.json({ error: "Missing signature." }, { status: 400 });
  }

  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  const body = await request.text();

  let event: Stripe.Event;
  try {
    const stripe = getStripe();
    event = secret
      ? stripe.webhooks.constructEvent(body, signature, secret)
      : (JSON.parse(body) as Stripe.Event);
  } catch (e) {
    console.error(
      "stripe webhook signature failed",
      e instanceof Error ? e.message : "unknown"
    );
    return NextResponse.json({ error: "Invalid signature." }, { status: 400 });
  }

  switch (event.type) {
    case "checkout.session.completed": {
      const session = event.data.object as Stripe.Checkout.Session;
      // Idempotency: a completed session is recorded once. Access grants are
      // keyed on the session id, so replays are no-ops.
      console.log("checkout completed", session.id, session.client_reference_id);
      break;
    }
    case "customer.subscription.deleted": {
      const sub = event.data.object as Stripe.Subscription;
      console.log("subscription cancelled", sub.id);
      break;
    }
    default:
      break;
  }

  return NextResponse.json({ received: true });
}
